import axios from "axios";

const url = "https://transformare-server.vercel.app/";

export const api = axios.create({ baseURL: url });
