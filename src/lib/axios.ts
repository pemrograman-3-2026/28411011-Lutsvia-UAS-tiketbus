import axios from "axios";

const baseURL = "http://localhost:3100";

export const api = axios.create({
  baseURL,
});

export default baseURL;
