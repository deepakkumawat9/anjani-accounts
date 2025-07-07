// // ✅ All imports at the top
// import axios from "axios";

// // ✅ Then constants/exports
// export const API_BASE_URL_ACCOUNT = "http://localhost:3008/account/API/V1";

// // Your custom request handler
// const request = async (url, options = {}) => {
//     const { method = "GET", data, params, headers = {} } = options;

//     try {
//         const response = await axios({
//             url,
//             method,
//             data,
//             params,
//             headers: {
//                 "Content-Type": "application/json",
//                 ...headers,
//             },
//         });
//         return response.data;
//     } catch (error) {
//         console.error(`[API ERROR] ${method} ${url}:`, error);
//         throw error;
//     }
// };

// export default request;
