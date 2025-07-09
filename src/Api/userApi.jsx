// src/Api/customerApi.jsx
import request from "./request";
import { API_BASE_URL } from "./const";

export const getAllCustomers = () =>
    request(`${API_BASE_URL}/customer/details?page=1&limit=100`);

export const updateCustomerById = (id, data) =>
    request(`${API_BASE_URL}/common?table=customer&id=${id}`, {
        method: "PUT",
        data,
    });

export const deleteCustomerById = (id) =>
    request(`${API_BASE_URL}/customer/${id}`, {
        method: "DELETE",
    });

export const createCustomer = (data) =>
    request(`${API_BASE_URL}/customer`, {
        method: "POST",
        data,
    });
export const createClient = (data) =>
    request(`${API_BASE_URL}/client/`, {
        method: "POST",
        data,
    });
export const createAccount = (data) =>
    request(`${API_BASE_URL}/accounts/`, {
        method: "POST",
        data,
    });
export const createTransaction = (data) =>
    request(`${API_BASE_URL}/transaction/`, {
        method: "POST",
        data,
    });
export const createInvoice = (data) =>
    request(`${API_BASE_URL}/invoice/`, {
        method: "POST",
        data,
    });
export const createInvoiceItem = (data) =>
    request(`${API_BASE_URL}/invoiceItem/`, {
        method: "POST",
        data,
    });