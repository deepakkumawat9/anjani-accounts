// src/services/request.js
import axios from "axios";

const request = async (url, options = {}) => {
    const { method = "GET", data, params, headers = {} } = options;

    try {
        const response = await axios({
            url,
            method,
            data,
            params,
            headers: {
                "Content-Type": "application/json",
                ...headers,
            },
        });
        return response.data;
    } catch (error) {
        console.error(`[API ERROR] ${method} ${url}:`, error);
        throw error;
    }
};

export default request;
