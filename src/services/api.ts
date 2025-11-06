import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // ⚡ tanpa /api di belakang
});

export default api;
