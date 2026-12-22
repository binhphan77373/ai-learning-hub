"""Rebuild the optional offline kit from a local Git checkout of the course."""

from pathlib import Path
import subprocess
import sys
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[2]
assets = root / "public/assets/docs"
revision = "33726353c8f555baa3bc2800ae3e5a920983af5a"
examples = {
    "AE0108": "01-math-foundations/08-optimization/code/optimizers.py",
    "AE0202": "02-ml-fundamentals/02-linear-regression/code/linear_regression.py",
    "AE1001": "10-llms-from-scratch/01-tokenizers/code/main.py",
    "AE1306": "13-tools-and-protocols/06-mcp-fundamentals/code/main.py",
    "AE1401": "14-agent-engineering/01-the-agent-loop/code/main.py",
    "AE1701": "17-infrastructure-and-production/01-managed-llm-platforms/code/main.py",
}


def original(path):
    return subprocess.check_output(["git", "-C", sys.argv[1], "show", f"{revision}:{path}"])


files = {
    "LICENSE": original("LICENSE"),
    "gradient-descent.py": (assets / "gradient-descent.py").read_bytes(),
}
for key, path in examples.items():
    files[f"{key}/{Path(path).name}"] = original("phases/" + path)
    if key in {"AE1306", "AE1401"}:
        test = "tests/test_main.py"
        files[f"{key}/{test}"] = original(f"phases/{Path(path).parent.as_posix()}/{test}")

for suffix in ("", ".en"):
    guide = (root / f"docs/ai-engineering{suffix}.md").read_bytes()
    with ZipFile(assets / f"ai-engineering-labs{suffix}.zip", "w") as archive:
        for name, contents in {"README.md": guide, **files}.items():
            archive.writestr(ZipInfo("ai-engineering-labs/" + name), contents, compress_type=ZIP_DEFLATED)
