import axios from "axios";

const AUTH_API = "http://localhost:8080/api/auth";

export const loginApi = (data) => axios.post(`${AUTH_API}/login`, data);