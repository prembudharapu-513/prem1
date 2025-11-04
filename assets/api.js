// change API_BASE later after backend is live
const API_BASE = "http://localhost:8080/api";

function authHeader() {
  const t = localStorage.getItem("token");
  return t ? { Authorization: "Bearer " + t } : {};
}