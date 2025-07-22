// src/Api/customerApi.jsx
import request from "./request";
import { API_BASE_URL } from "./const";
import DirectDelete from "../DeletePage/directDelete";

export const getAllCustomers = () =>
    request(`${API_BASE_URL}/customer/details?page=1&limit=100`);

export const updateCustomerById = (id, data) =>
    request(`${API_BASE_URL}/customer/${id}`, {
        method: "PATCH",
        data,
    });

export const getCompanyProfile = async () => {
    const response = await request(`${API_BASE_URL}/profile/details`);
    return response?.data?.data || response?.data;
};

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
    request(`${API_BASE_URL}/user/${id}`, {
        method: "PATCH",
        data,
    });

export const deleteUserById = (id) =>
    request(`${API_BASE_URL}/user/${id}`, {
        method: "DELETE",
    });


export const getAllUsers = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/user/details?page=${page}&limit=${limit}`, {
        method: "GET",
    });


// Client
export const getAllClients = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/client/details?page=${page}&limit=${limit}`);

export const updateClientById = (id, data) =>
    request(`${API_BASE_URL}/client/${id}`, {
        method: "PATCH",
        data,
    });

export const deleteClientById = id =>
    request(`${API_BASE_URL}/client/${id}`, {
        method: "DELETE",
    });
export const getAllAccounts = (page = 1, limit = 8) =>
    request(`${API_BASE_URL}/accounts/details?page=${page}&limit=${limit}`);

export const updateAccountById = (id, data) =>
    request(`${API_BASE_URL}/accounts/${id}`, {
        method: "PATCH",
        data,
    });

export const deleteAccountById = id =>
    request(`${API_BASE_URL}/accounts/${id}`, {
        method: "DELETE",
    });


// transaction
export const getAllTransactions = () =>
    request(`${API_BASE_URL}/transaction/details?limit=100`);

export const updateTransactionById = (id, data) =>
    request(`${API_BASE_URL}/transaction/${id}`, { method: "PATCH", data });

export const deleteTransactionById = id =>
    request(`${API_BASE_URL}/transaction/${id}`, { method: "DELETE" });

// Invoice
export const getAllInvoices = () =>
    request(`${API_BASE_URL}/invoice/details?limit=100`);

export const updateInvoiceById = (id, data) =>
    request(`${API_BASE_URL}/invoice/${id}`, { method: "PATCH", data });

export const deleteInvoiceById = id =>
    request(`${API_BASE_URL}/invoice/${id}`, { method: "DELETE" });

// Payment
export const getAllPayments = () =>
    request(`${API_BASE_URL}/payment/details?limit=100`);

export const updatePaymentById = (id, data) =>
    request(`${API_BASE_URL}/payment/${id}`, { method: "PATCH", data });

export const deletePaymentById = id =>
    request(`${API_BASE_URL}/payment/${id}`, { method: "DELETE" });

// journalEntry
export const getAllJournalEntries = () =>
    request(`${API_BASE_URL}/journalEntry/details?limit=100`);

export const updateJournalEntryById = (id, data) =>
    request(`${API_BASE_URL}/journalEntry/${id}`, { method: "PATCH", data });

export const deleteJournalEntryById = id =>
    request(`${API_BASE_URL}/journalEntry/${id}`, { method: "DELETE" });

// sales

export const getAllSales = () =>
    request(`${API_BASE_URL}/sale/details?limit=100`);

export const updateSaleById = (id, data) =>
    request(`${API_BASE_URL}/sale/${id}`, { method: "PATCH", data });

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
    request(`${API_BASE_URL}/user/send-reset-otp`, {
        method: "POST",
        data: { email },
    });

// STEP 2: Verify OTP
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

// purchase

export const getAllPurchases = (page = 1, limit = 10) =>
    request(`${API_BASE_URL}/purchase/details?page=${page}&limit=${limit}`, {
        method: "GET",
    });

export const updatePurchaseById = (id, data) =>
    request(`${API_BASE_URL}/purchase/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
    });

export const deletePurchaseById = (id) =>
    request(`${API_BASE_URL}/purchase/${id}`, {
        method: "DELETE",
    });

// Direct
export const getAllDirects = (page = 1, limit = 10) =>
    request(`${API_BASE_URL}/direct/details?page=${page}&limit=${limit}`, {
        method: "GET",
    });

export const updateDirectById = (id, data) =>
    request(`${API_BASE_URL}/direct/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
    });

export const deleteDirectById = (id) =>
    request(`${API_BASE_URL}/direct/${id}`, {
        method: "DELETE",
    });


export const getAllIndirects = (page = 1, limit = 10) =>
    request(`${API_BASE_URL}/indirect/details?page=${page}&limit=${limit}`, {
        method: "GET",
    });

export const updateIndirectById = (id, data) =>
    request(`${API_BASE_URL}/indirect/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
    });

export const deleteIndirectById = (id) =>
    request(`${API_BASE_URL}/indirect/${id}`, {
        method: "DELETE",
    });

// expence 
export const getAllExpenses = (page = 1, limit = 10) =>
    request(`${API_BASE_URL}/expense/details?page=${page}&limit=${limit}`, {
        method: "GET",
    });
export const updateExpenseById = (id, data) =>
    request(`${API_BASE_URL}/expense/${id}`, {
        method: "PATCH",
        data,
    });

export const deleteExpenseById = (id) =>
    request(`${API_BASE_URL}/expense/${id}`, {
        method: "DELETE",
    });

// ledger
export const getAllLedgers = () =>
    request(`${API_BASE_URL}/details?page=1&limit=100`, {
        method: "GET",
    });

//report

export const getPurchaseReport = (start, end) =>
    request(`${API_BASE_URL}/report/purchase?start_date=${start}&end_date=${end}&save=true`);

export const getSalesReport = (start, end) =>
    request(`${API_BASE_URL}/report/sales?start_date=${start}&end_date=${end}&save=true`);



// liability 
export const getAllLiabilities = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/liability/details?page=${page}&limit=${limit}`);


export const updateLiabilityById = (id, data) =>
    request(`${API_BASE_URL}/liability/${id}`, {
        method: "PATCH",
        data,
    });

export const deleteLiabilityById = (id) =>
    request(`${API_BASE_URL}/liability/${id}`, {
        method: "DELETE",
    });

// asset 
// Get all assets with pagination
export const getAllAssets = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/asset/details?page=${page}&limit=${limit}`);


// Update asset by ID
export const updateAssetById = (id, data) =>
    request(`${API_BASE_URL}/asset/${id}`, {
        method: "PATCH",
        data,
    });

// Delete asset by ID
export const deleteAssetById = (id) =>
    request(`${API_BASE_URL}/asset/${id}`, {
        method: "DELETE",
    });

// budget 
export const getAllBudgets = (page = 1, limit = 100) =>
    request(`${API_BASE_URL}/budget/details?page=${page}&limit=${limit}`);


export const updateBudgetById = (id, data) =>
    request(`${API_BASE_URL}/budget/${id}`, {
        method: "PATCH",
        data
    });

export const deleteBudgetById = (id) =>
    request(`${API_BASE_URL}/budget/${id}`, {
        method: "DELETE"
    });



// GET all products
export const getProducts = async () => {
    const res = await request(`${API_BASE_URL}/product/details`);
    return res?.data;
};

// CREATE product
export const createProduct = async (data) => {
    return await request(`${API_BASE_URL}/product/`, {
        method: "POST",
        data,
    });
};

// UPDATE product
export const updateProduct = async (id, data) => {
    return await request(`${API_BASE_URL}/product/${id}`, {
        method: "PUT",
        data,
    });
};

// DELETE product
export const deleteProduct = async (id) => {
    return await request(`${API_BASE_URL}/product/${id}`, {
        method: "DELETE",
    });
};
