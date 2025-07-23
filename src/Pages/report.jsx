import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import {
  FaSearch, FaEye,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getSalesReport,
  getPurchaseReport
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const ReportPage = () => {
  const [reportType, setReportType] = useState("purchase");
  const [startDate, setStartDate] = useState("2025-07-01");
  const [endDate, setEndDate] = useState("2025-07-31");

  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);
  const [viewReport, setViewReport] = useState(null);

  const fetchReports = async () => {
    try {
      const res = reportType === "purchase"
        ? await getPurchaseReport(startDate, endDate)
        : await getSalesReport(startDate, endDate);

      if (res.status) {
        setReports(res.data || []);
        setFilteredReports(res.data || []);
      } else {
        setReports([]);
        setFilteredReports([]);
      }
    } catch (err) {
      console.error("Failed to fetch reports:", err);
      setReports([]);
      setFilteredReports([]);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (!search.trim()) return setFilteredReports(reports);
    setFilteredReports(
      reports.filter(r =>
        Object.values(r).some(val =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
      )
    );
    setCurrentPage(1);
  }, [search, reports]);

  const total = filteredReports.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedReports = filteredReports.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Report Management</h2>
        </div>

        {/* Filter Row */}
        <div className="report-filter-row">
          <select
            value={reportType}
            onChange={e => setReportType(e.target.value)}
          >
            <option value="purchase">Purchase</option>
            <option value="sales">Sales</option>
          </select>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
          <input
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
          />
          <button onClick={fetchReports} className="add-user-btn">
            Fetch
          </button>
        </div>

        {/* Search + Limit Row */}
        <div className="report-search-row">
          <div className="report-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search report"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="report-limit-select"
            value={limit}
            onChange={e => {
              setLimit(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            {LIMIT_OPTIONS.map(l => (
              <option key={l} value={l}>Show {l}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date</th>
                <th>Company</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedReports.length > 0 ? (
                paginatedReports.map((r, i) => (
                  <tr key={r.id}>
                    <td>{(currentPage - 1) * limit + i + 1}</td>
                    <td>{r.productName}</td>
                    <td>{r.quantity}</td>
                    <td>{r.price}</td>
                    <td>{r.totalAmount}</td>
                    <td>{reportType === "sales" ? r.saleDate?.slice(0, 10) : r.createdAt?.slice(0, 10)}</td>
                    <td>{r.company?.name}</td>
                    <td className="actions">
                      <FaEye onClick={() => setViewReport(r)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", color: "red" }}>No reports found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>
            Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(p => p + 1)}>
            Next
          </button>
        </div>
      </div>

      {/* View Modal */}
      {viewReport && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewReport(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Report Details</h3>
            <p><strong>Product:</strong> {viewReport.productName}</p>
            <p><strong>Quantity:</strong> {viewReport.quantity}</p>
            <p><strong>Price:</strong> {viewReport.price}</p>
            <p><strong>Total:</strong> {viewReport.totalAmount}</p>
            <p><strong>Date:</strong> {reportType === "sales" ? viewReport.saleDate?.slice(0, 10) : viewReport.createdAt?.slice(0, 10)}</p>
            <p><strong>Company:</strong> {viewReport.company?.name}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ReportPage;
