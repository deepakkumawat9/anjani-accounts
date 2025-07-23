import "./App.css";
import ProtectedRoute from "./protectedRrouts/protectedRoute";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegistrationPage from "./Pages/registrationPage";
import Login from "./Pages/loginPage";
import Dashboard from "./Pages/dashboard";
import AccountPage from "./Pages/accounts";
import SalesPage from "./Pages/sales";
import CreateSale from "./Pages/createSales";
import PurchasePage from "./Pages/purchase";
import TransactionPage from "./Pages/transaction";
import InvoicePage from "./Pages/invoices";
import CreateInvoice from "./Pages/createInvoices";
import PaymentPage from "./Pages/payment";
import CreatePayment from "./Pages/createPayment";
import JournalEntryPage from "./Pages/journalEntry";
import CreateJournalEntry from "./Pages/createJournalEntry";
import CustomerPage from "./Pages/customer";
import CreateCustometr from "./Pages/createCustomer";
import DirectPage from "./Pages/direct";
import CreateDirect from "./Pages/createDirect";
import IndirectPage from "./Pages/indirect";
import CreateIndirect from "./Pages/createIndirect";
import ExpensePage from "./Pages/expense";
import CreateExpense from "./Pages/createExpense";
import LedgerPage from "./Pages/ledger";
import CreateLedger from "./Pages/createLedger";
import AccountView from "./ViewPage/accountView";
import TransactionView from "./ViewPage/transactionView";
import SalesView from "./ViewPage/salesView";
import PurchaseView from "./ViewPage/purchaseView";
import PaymentView from "./ViewPage/paymentView";
import LedgerView from "./ViewPage/ledgerView";
import JounalEntryView from "./ViewPage/jonnalEntryView";
import InvioceView from "./ViewPage/invoiceView";
import ExpenseView from "./ViewPage/expenseView";
import DirectView from "./ViewPage/directView";
import CustomerView from "./ViewPage/customerView";
import IndirectView from "./ViewPage/indirectView";
import AccountDelete from "./DeletePage/accountDelete";
import CustomerDelete from "./DeletePage/customerDelete";
import DirectDelete from "./DeletePage/directDelete";
import ExpenseDelete from "./DeletePage/expenseDelete";
import IndirectDelete from "./DeletePage/indirectDelete";
import InvoiceDelete from "./DeletePage/invoiceDelete";
import JournalEntryDelete from "./DeletePage/journalEntryDelete";
import LedgerDelete from "./DeletePage/ledgerDelete";
import PaymentDelete from "./DeletePage/paymentDelete";
import PurchaseDelete from "./DeletePage/purchaseDelete";
import SalesDelete from "./DeletePage/salesDelete";
import TransactionDelete from "./DeletePage/transactionDelete";
import AccountingSoftware from "./Pages/accountingSoftware";
import AccountEdit from "./EditPage/accountEdit";
import CustomerEdit from "./EditPage/customerEdit";
import DirectEdit from "./EditPage/directEdit";
import ExpenseEdit from "./EditPage/expenseEdit";
import IndirectEdit from "./EditPage/indirectEdit";
import InvoiceEdit from "./EditPage/invoiceEdit";
import JournalEntryEdit from "./EditPage/journalEntryEdit";
import LedgerEdit from "./EditPage/ledgerEdit";
import PaymentEdit from "./EditPage/paymentEdit";
import PurchaseEdit from "./EditPage/purchaseEdit";
import SalesEdit from "./EditPage/salesEdit";
import TransactionEdit from "./EditPage/transactionEdit";
import UserPage from "./Pages/users";
import UsersEdit from "./EditPage/usersEdit";
import UsersDelete from "./DeletePage/usersDelete";
import UsersView from "./ViewPage/usersView";
import ReportPage from "./Pages/report";
import ReportEdit from "./EditPage/reportEdit";
import CreateReport from "./Pages/createReport";
import ReportView from "./ViewPage/reportView";
import ReportDelete from "./DeletePage/reportDelete";
import VoucherPage from "./Pages/voucher";
import VoucherView from "./ViewPage/voucherView";
import VoucherDelete from "./DeletePage/voucherDelete";
import VoucherEdit from "./EditPage/voucherEdit";
import CreateVoucher from "./Pages/createVoucher";
import AssetPage from "./Pages/asset";
import AssetView from "./ViewPage/assetView";
import AssetDelete from "./DeletePage/assetDelete";
import AssetEdit from "./EditPage/assetEdit";
import CreateAsset from "./Pages/createAsset";
import AuditTrailPage from "./Pages/auditTrail";
import CreateAuditTrail from "./Pages/createAuditTrail";
import AuditTrailView from "./ViewPage/auditTrailView";
import AuditTrailDelete from "./DeletePage/auditTrailDelete";
import AuditTrailEdit from "./EditPage/auditTrailEdit";
import ClientEdit from "./EditPage/clientEdit";
import ClienttDelete from "./DeletePage/clientDelete";
import ClientView from "./ViewPage/clientView";
import CreateClient from "./Pages/createClient";
import ClientPage from "./Pages/client";
import VendorPage from "./Pages/vendor";
import VendorView from "./ViewPage/vendorView";
import VendorDelete from "./DeletePage/vendorDelete";
import VendorEdit from "./EditPage/vendorEdit";
import CreateVendor from "./Pages/createVendor";
import CompanyProfileEdit from "./EditPage/companyProfileEdit";
import LiabilityEdit from "./EditPage/liabilityEdit";
import BudgetEdit from "./EditPage/budgetEdit";
import CompanyProfileDelete from "./DeletePage/companyProfileDelete";
import LiabilityDelete from "./DeletePage/liabilityDelete";
import BudgetDelete from "./DeletePage/budgetDelete";
import LiabilityView from "./ViewPage/liabilityView";
import BudgetView from "./ViewPage/budgetView";
import CompanyProfileView from "./ViewPage/companyProfileView";
import CompanyProfilePage from "./Pages/companyProfile";
import BudgetPage from "./Pages/budget";
import LiabilityPage from "./Pages/liability";
import CreateLiability from "./Pages/createLiability";
import CreateBudget from "./Pages/createBudget";
import CreateCompanyProfile from "./Pages/createComProfile";
import SettingPage from "./Pages/setting";
import CreateSetting from "./Pages/createSetting";
import SettingView from "./ViewPage/settingView";
import SettingDelete from "./DeletePage/settingDelete";
import SettingEdit from "./EditPage/settingEdit";
import ForgotPasswordPage from "./Pages/ForgetPasswordPage";
import ProfilePage from "./Component/AcountProfile";
import ProductPage from "./Pages/products"; // import at the top

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AccountingSoftware />} />
          <Route path="/registrationPage" element={<RegistrationPage />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users" element={<UserPage />} />
          <Route path="/asset" element={<AssetPage />} />
          <Route path="/auditTrail" element={<AuditTrailPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/voucher" element={<VoucherPage />} />
          <Route path="/vendor" element={<VendorPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/setting" element={<SettingPage />} />
          <Route path="/purchase" element={<PurchasePage />} />
          <Route path="/createSales" element={<CreateSale />} />
          <Route path="/createSetting" element={<CreateSetting />} />
          <Route path="/invoices" element={<InvoicePage />} />
          <Route path="/createInvoice" element={<CreateInvoice />} />
          <Route path="/createAuditTrail" element={<CreateAuditTrail />} />
          <Route path="/createVoucher" element={<CreateVoucher />} />
          <Route path="/accounts" element={<AccountPage />} />
          <Route path="/journalEntry" element={<JournalEntryPage />} />
          <Route path="/createJournalEntry" element={<CreateJournalEntry />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/createPayment" element={<CreatePayment />} />
          <Route path="/transaction" element={<TransactionPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/customer" element={<CustomerPage />} />
          <Route path="/createCustomer" element={<CreateCustometr />} />
          <Route path="/createAsset" element={<CreateAsset />} />
          <Route path="/direct" element={<DirectPage />} />
          <Route path="/createDirect" element={<CreateDirect />} />
          <Route path="/indirect" element={<IndirectPage />} />
          <Route path="/client" element={<ClientPage />} />
          <Route path="/createIndirect" element={<CreateIndirect />} />
          <Route path="/createClient" element={<CreateClient />} />
          <Route path="/expense" element={<ExpensePage />} />
          <Route path="/createExpense" element={<CreateExpense />} />
          <Route path="/createReport" element={<CreateReport />} />
          <Route path="/createVendor" element={<CreateVendor />} />
          <Route path="/createLiability" element={<CreateLiability />} />
          <Route path="/createBudget" element={<CreateBudget />} />
          <Route path="/createComProfile" element={<CreateCompanyProfile />} />
          <Route path="/ledger" element={<LedgerPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/liability" element={<LiabilityPage />} />
          <Route path="/companyProfile" element={<CompanyProfilePage />} />
          <Route path="/createLedger" element={<CreateLedger />} />
          <Route path="/accountView/:id" element={<AccountView />} />
          <Route path="/settingView/:id" element={<SettingView />} />
          <Route path="/auditTrailView/:id" element={<AuditTrailView />} />
          <Route path="/assetView/:id" element={<AssetView />} />
          <Route path="/voucherView/:id" element={<VoucherView />} />
          <Route path="/vendorView/:id" element={<VendorView />} />
          <Route path="/reportView/:id" element={<ReportView />} />
          <Route path="/transactionView/:id" element={<TransactionView />} />
          <Route path="/salesView/:id" element={<SalesView />} />
          <Route path="/usersView/:id" element={<UsersView />} />
          <Route path="/purchaseView/:id" element={<PurchaseView />} />
          <Route path="/paymentView/:id" element={<PaymentView />} />
          <Route path="/ledgerView/:id" element={<LedgerView />} />
          <Route path="/jounalEntryView/:id" element={<JounalEntryView />} />
          <Route path="/invioceView/:id" element={<InvioceView />} />
          <Route path="/indirectView/:id" element={<IndirectView />} />
          <Route path="/expenseView/:id" element={<ExpenseView />} />
          <Route path="/companyProfileView/:id" element={<CompanyProfileView />} />
          <Route path="/budgetView/:id" element={<BudgetView />} />
          <Route path="/liabilityView/:id" element={<LiabilityView />} />
          <Route path="/directView/:id" element={<DirectView />} />
          <Route path="/customerView/:id" element={<CustomerView />} />
          <Route path="/clientView/:id" element={<ClientView />} />
          <Route path="/accountDelete/:id" element={<AccountDelete />} />
          <Route path="/auditTrailDelete/:id" element={<AuditTrailDelete />} />
          <Route path="/assetDelete/:id" element={<AssetDelete />} />
          <Route path="/customerDelete/:id" element={<CustomerDelete />} />
          <Route path="/settingDelete/:id" element={<SettingDelete />} />
          <Route path="/directDelete/:id" element={<DirectDelete />} />
          <Route path="/voucherDelete/:id" element={<VoucherDelete />} />
          <Route path="/vendorDelete/:id" element={<VendorDelete />} />
          <Route path="/reportDelete/:id" element={<ReportDelete />} />
          <Route path="/expenseDelete/:id" element={<ExpenseDelete />} />
          <Route path="/indirectDelete/:id" element={<IndirectDelete />} />
          <Route path="/invoiceDelete/:id" element={<InvoiceDelete />} />
          <Route path="/journalEntryDelete/:id" element={<JournalEntryDelete />} />
          <Route path="/ledgerDelete/:id" element={<LedgerDelete />} />
          <Route path="/paymentDelete/:id" element={<PaymentDelete />} />
          <Route path="/purchaseDelete/:id" element={<PurchaseDelete />} />
          <Route path="/salesDelete/:id" element={<SalesDelete />} />
          <Route path="/clientDelete/:id" element={<ClienttDelete />} />
          <Route path="/usersDelete/:id" element={<UsersDelete />} />
          <Route path="/budgetDelete/:id" element={<BudgetDelete />} />
          <Route path="/liabilityDelete/:id" element={<LiabilityDelete />} />
          <Route path="/companyprofileDelete/:id" element={<CompanyProfileDelete />} />
          <Route path="/transactionDelete/:id" element={<TransactionDelete />} />
          <Route path="/accountEdit/:id" element={<AccountEdit />} />
          <Route path="/auditTrailEdit/:id" element={<AuditTrailEdit />} />
          <Route path="/assetEdit/:id" element={<AssetEdit />} />
          <Route path="/customerEdit/:id" element={<CustomerEdit />} />
          <Route path="/directEdit/:id" element={<DirectEdit />} />
          <Route path="/settingEdit/:id" element={<SettingEdit />} />
          <Route path="/voucherEdit/:id" element={<VoucherEdit />} />
          <Route path="/vendorEdit/:id" element={<VendorEdit />} />
          <Route path="/expenseEdit/:id" element={<ExpenseEdit />} />
          <Route path="/IndirectEdit/:id" element={<IndirectEdit />} />
          <Route path="/invoiceEdit/:id" element={<InvoiceEdit />} />
          <Route path="/journalEntryEdit/:id" element={<JournalEntryEdit />} />
          <Route path="/ledgerEdit/:id" element={<LedgerEdit />} />
          <Route path="/paymentEdit/:id" element={<PaymentEdit />} />
          <Route path="/clientEdit/:id" element={<ClientEdit />} />
          <Route path="/purchaseEdit/:id" element={<PurchaseEdit />} />
          <Route path="/salesEdit/:id" element={<SalesEdit />} />
          <Route path="/usersEdit/:id" element={<UsersEdit />} />
          <Route path="/reportEdit/:id" element={<ReportEdit />} />
          <Route path="/transactionEdit/:id" element={<TransactionEdit />} />
          <Route path="/companyProfileEdit/:id" element={<CompanyProfileEdit />} />
          <Route path="/liabilityEdit/:id" element={<LiabilityEdit />} />
          <Route path="/budgetEdit/:id" element={<BudgetEdit />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
