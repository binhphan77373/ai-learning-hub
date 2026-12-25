import { createAuthClient } from "@neon/auth";
import { createRealtimeClient } from "@neon/realtime/client";

const config = import.meta.neon;
const auth = createAuthClient(config.auth);

async function request(path, options = {}) {
  const { data } = await auth.token();
  if (!data?.token) throw new Error("401");
  const result = await fetch(config.api + path, {
    ...options,
    headers: { ...options.headers, Authorization: "Bearer " + data.token },
    cache: "no-store",
  });
  if (!result.ok) throw new Error(String(result.status));
  return result;
}

export function openStudyFiles(english) {
  const t = (vi, en) => (english ? en : vi);
  const dialog = document.createElement("dialog");
  dialog.id = "study-dialog";
  dialog.setAttribute("aria-labelledby", "study-title");
  // Only fixed interface strings go into this template. User data is rendered with textContent.
  dialog.innerHTML = `
    <div class="dialog-bar">
      <h2 id="study-title">${t("Tài liệu của tôi", "My files")}</h2>
      <button type="button" class="icon-button" data-close aria-label="${t("Đóng", "Close")}">×</button>
    </div>
    <div class="dialog-content">
      <p>${t("Chỉ bạn có thể xem tài liệu lưu ở đây.", "Only you can see the files you save here.")}</p>
      <form id="study-auth" hidden>
        <label>Email<input name="email" type="email" autocomplete="email" required></label>
        <label>${t("Mật khẩu", "Password")}<input name="password" type="password" minlength="8" maxlength="128" autocomplete="current-password" required></label>
        <div class="upload-actions">
          <button class="button primary" value="login">${t("Đăng nhập", "Sign in")}</button>
          <button class="button secondary" value="signup">${t("Tạo tài khoản", "Sign up")}</button>
        </div>
      </form>
      <section id="study-account" hidden>
        <div class="upload-actions"><strong></strong>
          <button type="button" class="button secondary" data-logout>${t("Đăng xuất", "Sign out")}</button>
        </div>
        <form id="study-upload">
          <label>${t("Tối đa 20 tệp PDF, TXT hoặc MD, mỗi tệp tối đa 4 MB.", "Up to 20 PDF, TXT or MD files, 4 MB each.")}
            <input name="file" type="file" accept=".pdf,.txt,.md" required>
          </label>
          <button class="button primary">${t("Lưu tệp", "Save file")}</button>
        </form>
        <p data-sync role="status"></p>
        <ul></ul>
      </section>
      <p data-error role="alert"></p>
    </div>`;
  const find = (selector) => dialog.querySelector(selector);
  const login = find("#study-auth");
  const account = find("#study-account");
  const upload = find("#study-upload");
  const sync = find("[data-sync]");
  const error = find("[data-error]");
  const list = find("ul");
  let client;
  let timer;
  let busy = false;

  function disconnect() {
    clearTimeout(timer);
    client?.close();
    client = undefined;
    list.replaceChildren();
    sync.textContent = "";
    account.hidden = true;
    upload.reset();
  }

  async function run(action) {
    if (busy) return;
    busy = true;
    const controls = dialog.querySelectorAll("button:not([data-close])");
    controls.forEach((button) => (button.disabled = true));
    error.textContent = "";
    try {
      await action();
    } catch (e) {
      if (e.message === "401") {
        disconnect();
        login.hidden = false;
      }
      const errors = {
        401: t("Vui lòng đăng nhập lại.", "Sign in again."),
        409: t("Hãy xóa bớt tệp hoặc thử lại.", "Remove a file or try again."),
        413: t("Tệp vượt quá 4 MB.", "File exceeds 4 MB."),
        415: t("Hãy chọn tệp PDF, TXT hoặc MD hợp lệ.", "Choose a valid PDF, TXT or MD file."),
        auth: t("Kiểm tra email và mật khẩu rồi thử lại.", "Check your email and password and try again."),
      };
      error.textContent =
        errors[e.message] || t("Không thể kết nối. Vui lòng mở lại.", "Connection failed. Please reopen.");
    } finally {
      busy = false;
      controls.forEach((button) => (button.disabled = false));
    }
  }

  function fileRow({ id, filename, byte_size }) {
    const row = document.createElement("li");
    const download = document.createElement("button");
    download.type = "button";
    download.textContent = filename + " · " + Math.ceil(byte_size / 1024) + " KB";
    download.addEventListener("click", () =>
      run(async () => {
        const response = await request("/files/" + id);
        const link = document.createElement("a");
        link.href = URL.createObjectURL(await response.blob());
        link.download = filename;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      }),
    );
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button secondary";
    remove.textContent = t("Xóa", "Delete");
    remove.addEventListener("click", () => {
      if (confirm(t("Xóa vĩnh viễn tệp ", "Permanently delete ") + filename + "?")) {
        run(() => request("/files/" + id, { method: "DELETE" }));
      }
    });
    row.append(download, remove);
    return row;
  }

  async function showAccount(user) {
    if (!dialog.open) return;
    login.hidden = true;
    login.reset();
    find("strong").textContent = user.email;
    account.hidden = false;
    sync.textContent = t("Đang đồng bộ…", "Syncing…");
    const seal = async () => (await request("/subscription")).json();
    const query = await seal();
    if (!dialog.open) return;
    const connection = createRealtimeClient({ url: config.realtime });
    client = connection;
    const subscription = connection.subscribe(query);
    subscription.onChange(({ status, data }) => {
      sync.dataset.sync = status;
      if (status === "live") {
        list.replaceChildren(...data.map(fileRow));
        sync.textContent = data.length ? t("Đã đồng bộ", "Up to date") : t("Chưa có tài liệu.", "No files yet.");
      } else if (status === "error") {
        clearTimeout(timer);
        sync.textContent = t("Mất kết nối. Vui lòng mở lại.", "Disconnected. Please reopen.");
      } else {
        sync.textContent = t("Đang đồng bộ…", "Syncing…");
      }
    });
    // Renew ten seconds early. A late response must never affect a different session.
    function schedule(expiresAt) {
      timer = setTimeout(renew, Math.max(1000, expiresAt - Date.now() - 10000));
    }
    async function renew() {
      try {
        const next = await seal();
        if (client !== connection) return;
        await subscription.renew(next);
        if (client === connection) schedule(next.expiresAt);
      } catch (e) {
        if (client !== connection) return;
        if (e.message === "401") {
          disconnect();
          login.hidden = false;
        } else if (subscription.getSnapshot().status !== "error") {
          timer = setTimeout(renew, 5000);
        }
      }
    }
    schedule(query.expiresAt);
  }

  login.addEventListener("submit", (event) => {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(login));
    const signup = event.submitter?.value === "signup";
    run(async () => {
      const result = signup
        ? await auth.signUp.email({ email, password, name: email.split("@")[0] })
        : await auth.signIn.email({ email, password });
      if (result.error || !result.data?.user) throw new Error("auth");
      await showAccount(result.data.user);
    });
  });
  upload.addEventListener("submit", (event) => {
    event.preventDefault();
    const file = new FormData(upload).get("file");
    run(async () => {
      if (file.size > 4 * 1024 ** 2) throw new Error("413");
      const response = await request("/files", {
        method: "POST",
        headers: { "X-File-Name": encodeURIComponent(file.name) },
        body: file,
      });
      await response.json();
      upload.reset();
    });
  });
  find("[data-logout]").addEventListener("click", () =>
    run(async () => {
      const result = await auth.signOut();
      if (result.error) throw new Error("logout");
      disconnect();
      login.hidden = false;
    }),
  );
  find("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    disconnect();
    dialog.remove();
  });
  document.body.append(dialog);
  dialog.showModal();
  run(async () => {
    const { data, error } = await auth.getSession();
    if (error) throw new Error("session");
    if (data?.user) await showAccount(data.user);
    else login.hidden = false;
  });
}
