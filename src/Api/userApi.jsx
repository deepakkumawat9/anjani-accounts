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
export const createPayment = (data) =>
    request(`${API_BASE_URL}/payment/`, {
        method: "POST",
        data,
    });
export const createJournalEntry = (data) =>
    request(`${API_BASE_URL}/journalEntry/`, {
        method: "POST",
        data,
    });

export const createSale = (data) =>
    request(`${API_BASE_URL}/sales/`, {
        method: "POST",
        data,
    });
export const createPurchase = (data) =>
    request(`${API_BASE_URL}/purchase/`, {
        method: "POST",
        data,
    });
export const createDirect = (data) =>
    request(`${API_BASE_URL}/common?table=direct`, {
        method: "POST",
        data,
    });
export const createIndirect = (data) =>
    request(`${API_BASE_URL}/common?table=indirect`, {
        method: "POST",
        data,
    });

export const createExpense = (data) =>
    request(`${API_BASE_URL}/expense/`, {
        method: "POST",
        data,
    });

export const createLedger = (data) =>
    request(`${API_BASE_URL}/ledger/`, {
        method: "POST",
        data,
    });
export const createReport = (data) =>
    request(`${API_BASE_URL}/report/`, {
        method: "POST",
        data,
    });

export const createLiability = (data) =>
    request(`${API_BASE_URL}/liability/`, {
        method: "POST",
        data,
    });

export const createAsset = (data) =>
    request(`${API_BASE_URL}/asset/`, {
        method: "POST",
        data,
    });
export const createBudget = (data) =>
    request(`${API_BASE_URL}/budget/`, {
        method: "POST",
        data,
    });

export const createVendor = (data) =>
    request(`${API_BASE_URL}/vendor/`, {
        method: "POST",
        data,
    });
export const createVoucher = (data) =>
    request(`${API_BASE_URL}/voucher/`, {
        method: "POST",
        data,
    });
export const createCompanyProfile = (data) =>
    request(`${API_BASE_URL}/companyProfile/`, {
        method: "POST",
        data,
    });
export const createAuditTrail = (data) =>
    request(`${API_BASE_URL}/auditTrail/`, {
        method: "POST",
        data,
    });
// Update a user by id
export const updateUserById = (id, data) =>
    request(`${API_BASE_URL}/common?table=user&id=${id}`, {
        method: "PUT",
        data,
    });

// Delete a user by id
export const deleteUserById = (id) =>
    request(`${API_BASE_URL}/common?table=user&id=${id}`, {
        method: "DELETE",
    });
export const getAllUsers = (page = 1, limit = 25) =>
    request(`${API_BASE_URL}/user/details?page=${page}&limit=${limit}`);
