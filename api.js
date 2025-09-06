import axios from "axios";

const BASE = process.env.REACT_APP_API_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: BASE,
  timeout: 10000,
});
