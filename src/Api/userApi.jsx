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

export const deleteUserById = (id) =>
    request(`${API_BASE_URL}/common?table=user&id=${id}`, {
        method: "DELETE",
    });

export const getAllUsers = (page = 1, limit = 25) =>
    request(`${API_BASE_URL}/user/details?page=${page}&limit=${limit}`);


// Client
export const getAllClients = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/client/details?page=${page}&limit=${limit}`);

export const updateClientById = (id, data) =>
    request(`${API_BASE_URL}/client/${id}`, {
        method: "PUT",
        data,
    });

export const deleteClientById = id =>
    request(`${API_BASE_URL}/client/${id}`, {
        method: "DELETE",
    });
export const getAllAccounts = () =>
    request(`${API_BASE_URL}/account/details?limit=100`);

export const updateAccountById = (id, data) =>
    request(`${API_BASE_URL}/account/${id}`, { method: "PUT", data });

export const deleteAccountById = (id) =>
    request(`${API_BASE_URL}/account/${id}`, { method: "DELETE" });


// transaction
export const getAllTransactions = () =>
    request(`${API_BASE_URL}/transaction/details?limit=100`);

export const updateTransactionById = (id, data) =>
    request(`${API_BASE_URL}/transaction/${id}`, { method: "PUT", data });

export const deleteTransactionById = id =>
    request(`${API_BASE_URL}/transaction/${id}`, { method: "DELETE" });

// Invoice
export const getAllInvoices = () =>
    request(`${API_BASE_URL}/invoice/details?limit=100`);

export const updateInvoiceById = (id, data) =>
    request(`${API_BASE_URL}/invoice/${id}`, { method: "PUT", data });

export const deleteInvoiceById = id =>
    request(`${API_BASE_URL}/invoice/${id}`, { method: "DELETE" });

// Payment
export const getAllPayments = () =>
    request(`${API_BASE_URL}/payment/details?limit=100`);

export const updatePaymentById = (id, data) =>
    request(`${API_BASE_URL}/payment/${id}`, { method: "PUT", data });

export const deletePaymentById = id =>
    request(`${API_BASE_URL}/payment/${id}`, { method: "DELETE" });

// journalEntry
export const getAllJournalEntries = () =>
    request(`${API_BASE_URL}/journalEntry/details?limit=100`);

export const updateJournalEntryById = (id, data) =>
    request(`${API_BASE_URL}/journalEntry/${id}`, { method: "PUT", data });

export const deleteJournalEntryById = id =>
    request(`${API_BASE_URL}/journalEntry/${id}`, { method: "DELETE" });

// sales

export const getAllSales = () =>
    request(`${API_BASE_URL}/sale/details?limit=100`);

export const updateSaleById = (id, data) =>
    request(`${API_BASE_URL}/sale/${id}`, { method: "PUT", data });

export const deleteSaleById = (id) =>
    request(`${API_BASE_URL}/sale/${id}`, { method: "DELETE" });

// login
export const loginUser = ({ username, password }) =>
    request(`${API_BASE_URL}/user/login`, {
        method: "POST",
        data: { username, password }
    });

export const registerUser = (data) =>
    request(`${API_BASE_URL}/user`, {
        method: "POST",
        data,
    });
// Forgot Password: Send OTP
export const sendOtpToEmail = (email) =>
    request(`${API_BASE_URL}/user/forgot-password`, {
        method: "POST",
        data: { email },
    });


// Forgot Password: Verify OTP
export const verifyOtp = ({ email, otp }) =>
    request(`${API_BASE_URL}/user/verify-otp`, {
        method: "POST",
        data: { email, otp },
    });

// Forgot Password: Reset Password
export const resetPassword = ({ email, newPassword }) =>
    request(`${API_BASE_URL}/user/reset-password/${email}`, {
        method: "POST",
        data: { newPassword },
    });
