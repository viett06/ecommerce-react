// Phiên đăng nhập, lưu trong localStorage để còn sau khi tải lại trang
const STORAGE_KEY = "aodai.session";
const listeners = new Set();
let session = read();

function read() {
  try {
    return withUser(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return null;
  }
}

function withUser(tokens) {
  return tokens?.accessToken
    ? { ...tokens, user: readUser(tokens.accessToken) }
    : null;
}

// Backend ghi sẵn userId, username, email, role trong access token
function readUser(accessToken) {
  const payload = accessToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(payload), (char) => char.charCodeAt(0));
  const { userId, username, email, role } = JSON.parse(
    new TextDecoder().decode(bytes)
  );
  return { userId, username, email, role };
}

function notify() {
  listeners.forEach((listener) => listener());
}

const getSession = () => session;

const setSession = ({ accessToken, refreshToken }) => {
  session = withUser({ accessToken, refreshToken });
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ accessToken, refreshToken })
  );
  notify();
};

const clearSession = () => {
  session = null;
  localStorage.removeItem(STORAGE_KEY);
  notify();
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Đăng nhập hoặc đăng xuất ở tab khác
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) {
    session = read();
    notify();
  }
});

export { getSession, setSession, clearSession, subscribe };
