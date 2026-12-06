import axios from "axios";

export const makeRequest = axios.create({
    baseURL: process.env.REACT_APP_BASE_URL || "http://localhost:8800/api/",
    withCredentials: true,
})