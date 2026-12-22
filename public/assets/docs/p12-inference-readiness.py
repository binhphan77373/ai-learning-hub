"""P12. Exercise readiness and rollback over HTTP on a local loopback server."""

from contextlib import closing
from dataclasses import dataclass
from http import HTTPStatus
from http.client import HTTPConnection
import json
from threading import Thread
from wsgiref.simple_server import WSGIRequestHandler, make_server


def unique_fields(pairs):
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("Repeated field")
    return fields


@dataclass(frozen=True)
class Model:
    version: str
    threshold: int

    def predict(self, score):
        return {"version": self.version, "positive": score >= self.threshold}


class InferenceApp:
    def __init__(self):
        self.model = None

    def __call__(self, environ, start_response):
        status, payload = self.respond(environ)
        body = json.dumps(payload).encode()
        start_response(f"{status.value} {status.phrase}", [
            ("Content-Type", "application/json"),
            ("Content-Length", str(len(body))),
        ])
        return [body]

    def respond(self, environ):
        route = (environ["REQUEST_METHOD"], environ["PATH_INFO"])
        model = self.model
        if route == ("GET", "/live"):
            return HTTPStatus.OK, {"live": True}
        if route == ("GET", "/ready"):
            if model is None:
                return HTTPStatus.SERVICE_UNAVAILABLE, {"ready": False}
            return HTTPStatus.OK, {"ready": True, "version": model.version}
        if route != ("POST", "/predict"):
            return HTTPStatus.NOT_FOUND, {"error": "unknown endpoint"}
        if model is None:
            return HTTPStatus.SERVICE_UNAVAILABLE, {"error": "model not ready"}

        try:
            size = int(environ.get("CONTENT_LENGTH") or "0")
            if not 0 < size <= 4096:
                raise ValueError("Unexpected payload size")
            payload = json.loads(environ["wsgi.input"].read(size), object_pairs_hook=unique_fields)
        except ValueError:
            return HTTPStatus.BAD_REQUEST, {"error": "invalid request body"}

        if isinstance(payload, dict) and set(payload) == {"score"}:
            score = payload["score"]
            if type(score) is int and 0 <= score <= 100:
                return HTTPStatus.OK, model.predict(score)
        return HTTPStatus.UNPROCESSABLE_ENTITY, {"error": "expected one integer score from 0 to 100"}


class QuietHandler(WSGIRequestHandler):
    def log_message(self, format, *args):
        pass


def call(port, path, payload=None):
    data = json.dumps(payload) if payload is not None else None
    method = "GET" if data is None else "POST"
    with closing(HTTPConnection("127.0.0.1", port, timeout=3)) as connection:
        connection.request(method, path, body=data, headers={"Content-Type": "application/json"})
        with connection.getresponse() as response:
            return response.status, json.load(response)


def main():
    stable = Model("v1", threshold=60)
    candidate = Model("v2", threshold=80)
    example = {"score": 75}
    app = InferenceApp()
    with make_server("127.0.0.1", 0, app, handler_class=QuietHandler) as server:
        thread = Thread(target=server.serve_forever, kwargs={"poll_interval": 0.05})
        thread.start()
        try:
            for stage, model in (("Loading", None), ("Stable", stable), ("Candidate", candidate), ("Rollback", stable)):
                app.model = model
                live, _ = call(server.server_port, "/live")
                ready, readiness = call(server.server_port, "/ready")
                status, prediction = call(server.server_port, "/predict", example)
                print(f"{stage:9s} live={live} ready={ready} predict={status} {prediction}")
                if model is None:
                    assert (live, ready, status) == (200, 503, 503)
                else:
                    assert (live, ready, status) == (200, 200, 200)
                    assert readiness["version"] == model.version
                    assert prediction == model.predict(example["score"])
            status, result = call(server.server_port, "/predict", {})
            print(f"Missing score after rollback: {status} {result}")
            assert status == 422
        finally:
            server.shutdown()
            thread.join()


if __name__ == "__main__":
    main()
