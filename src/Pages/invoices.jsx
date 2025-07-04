import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import Sidebar from "../Component/sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { CiCircleRemove } from "react-icons/ci";
import CreateAccount from "./createAccount";
import CreateInvoice from "./createInvoices";
import { FaRegCheckCircle } from "react-icons/fa";

const InvoicePage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [editInvoice, setEditInvoice] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [deleteInvoice, setDeleteInvoice] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const services = [
    {
      title: "Net Revenue",
      icon: <IoCellularSharp className="text-success" size={30} />,
    },
    {
      title: "Weekly sales",
      icon: <FaCalendarWeek className="text-success" size={30} />,
    },
    {
      title: "Total Visitors",
      icon: <FaUserGroup className="text-success" size={30} />,
    },
  ];

  const getAlluser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3008/account/API/V1/common/details?table=invoice"
      );
      if (response.status === 200) {
        setAlldata(response?.data?.data);
        setFindData(response.data.data);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getAlluser();
  }, []);

  const handleSearch = () => {
    const filtered = alldata.filter((user) => {
      return (
        user.date_issued.toLowerCase().includes(searchData.toLowerCase()) ||
        user.due_date.toLowerCase().includes(searchData.toLowerCase()) ||
        String(user.amount).toLowerCase().includes(searchData.toLowerCase()) ||
        user.status.toLowerCase().includes(searchData.toLowerCase()) ||
        String(user.customer_id)
          .toLowerCase()
          .includes(searchData.toLowerCase())
      );
    });
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New invoice
        </button>
      </div>
      <Sidebar />
      <div className="sales-card-cont">
        <Container>
          <Row className="mt-4">
            {services.map((service, index) => (
              <Col md={4} className="mb-4" key={index}>
                <Card className="p-3 shadow-sm">
                  <Card.Body>
                    <h1>{service.icon}</h1>
                    <Card.Title
                      style={{ marginLeft: "29%", marginTop: "-24%" }}
                    >
                      {service.title}
                    </Card.Title>
                    <h2 className="card-h2">$ 30400</h2>
                    <p style={{ textDecoration: "lighter", marginLeft: "6%" }}>
                      Increase 12% vs last mounth
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
      <div
        style={{ marginLeft: "0.5%", marginTop: "6%" }}
        className="dashboard-table-container"
      >
        {/* Search Bar Section */}
        <div className="search-container">
          <div className="search-div">
            <FaSearch className="search-icon" />
            <input
              className="search-input"
              type="text"
              placeholder="Search..."
              value={searchData}
              onChange={(e) => setSearchData(e.target.value)}
            />
          </div>
          <button onClick={handleSearch} className="search-btn">
            Search
          </button>
        </div>

        <div className="user-table-container">
          <h1 className="header"></h1>
          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Invoice_Number</th>
                  <th>Date_Issued</th>
                  <th>Due_Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Customer_Id</th>
                  <th>CreateAt</th>
                  <th>UpDatedAt</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.invoice_number}</td>
                    <td>{value.date_issued}</td>
                    <td>{value.due_date}</td>
                    <td>{value.amount}</td>
                    <td>{value.status}</td>
                    <td>{value.customer_id}</td>
                    <td>{value.createdAt}</td>
                    <td>{value.updatedAt}</td>
                    <td className="icon-buttons">
                      <td className="icon-buttons">
                        <button className="edit-icon" onClick={() => {
                          setEditInvoice(value);
                          setEditFormData({ ...value });
                        }}>
                          <i className="fa-solid fa-edit"></i>
                        </button>
                        <button className="view-icon" onClick={() => setViewInvoice(value)}>
                          <i className="fa-solid fa-eye"></i>
                        </button>
                        <button className="delete-icon" onClick={() => setDeleteInvoice(value)}>
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>

                    </td>
                  </tr>
                ))}
                {findData.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      style={{ textAlign: "center", color: "red" }}
                    >
                      No results found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {viewInvoice && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewInvoice(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Invoice Details</h3>
                  <p><strong>Invoice Number:</strong> {viewInvoice.invoice_number}</p>
                  <p><strong>Date Issued:</strong> {viewInvoice.date_issued}</p>
                  <p><strong>Due Date:</strong> {viewInvoice.due_date}</p>
                  <p><strong>Amount:</strong> {viewInvoice.amount}</p>
                  <p><strong>Status:</strong> {viewInvoice.status}</p>
                  <p><strong>Customer ID:</strong> {viewInvoice.customer_id}</p>
                </div>
              </div>
            )}
            {editInvoice && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditInvoice(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Invoice</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=invoice&id=${editInvoice.id}`, editFormData);
                      await getAlluser();
                      setEditInvoice(null);
                    } catch {
                      alert("Update failed");
                    }
                  }}>
                    {["invoice_number", "date_issued", "due_date", "amount", "status", "customer_id"].map((field) => (
                      <div key={field}>
                        <label>{field.replace(/_/g, " ").toUpperCase()}</label>
                        <input
                          type="text"
                          value={editFormData[field]}
                          onChange={(e) => setEditFormData({ ...editFormData, [field]: e.target.value })}
                        />
                      </div>
                    ))}
                    <button type="submit">Save Changes</button>
                  </form>
                </div>
              </div>
            )}
            {deleteInvoice && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteInvoice(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete invoice <strong>{deleteInvoice.invoice_number}</strong>?</p>
                  <button onClick={() => setDeleteInvoice(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=invoice&id=${deleteInvoice.id}`);
                      await getAlluser();
                      setDeleteInvoice(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Failed to delete invoice");
                    }
                  }}>Yes, Delete</button>
                </div>
              </div>
            )}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center" }}>
                  <FaRegCheckCircle style={{ fontSize: "40px", color: "green" }} />
                  <h3>Successfully Deleted</h3>
                  <p>Invoice has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)}>Close</button>
                </div>
              </div>
            )}
            {showPopup && (
              <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
                <div
                  className="popup-content-create"
                  onClick={(e) => e.stopPropagation()} // Prevent outer click from closing
                >
                  <button
                    className="popup-close-create"
                    onClick={() => setShowPopup(false)}
                  >
                    <CiCircleRemove />
                  </button>
                  <CreateInvoice
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser(); // Refresh
                    }}
                  />
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default InvoicePage;
