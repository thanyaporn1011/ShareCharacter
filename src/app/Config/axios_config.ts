import axios from "axios";

const api = axios.create({
  baseURL: "https://character-web-dev.ookbee.xyz/api",
  timeout: 1000,
});

export default api;
