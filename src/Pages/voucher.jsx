import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import { Link } from "react-router-dom";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import Sidebar from "../Component/sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import CreateVoucher from "./createVoucher";

const VoucherPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewVoucher, setViewVoucher] = useState(null);
  const [editVoucher, setEditVoucher] = useState(null);
  const [editFormData, setEditFormData] = useState({
    code: "",
    discount: "",
    expiryDate: ""
  });
  const [deleteVoucher, setDeleteVoucher] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=voucher"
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
    const filtered = alldata.filter(
      (user) =>
        user.code.toLowerCase().includes(searchData.toLowerCase()) ||
        user.discount.toLowerCase().includes(searchData.toLowerCase()) ||
        user.expiryDate.toLowerCase().includes(searchData.toLowerCase())
    );
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Voucher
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
        style={{ marginLeft: "1.5%", marginTop: "6%" }}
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
                  <th>Code</th>
                  <th>Discount</th>
                  <th>Expiry Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.code}</td>
                    <td>{value.discount}</td>
                    <td>{value.expiryDate}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditVoucher(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewVoucher(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteVoucher(value)}>
                        <i className="fa-solid fa-trash"></i>
                      </button>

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
            </table>{editVoucher && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditVoucher(null)}>✖</button>
                  <h3 style={{ textAlign: "center" }}>Edit Voucher</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(
                        `http://localhost:3008/account/API/V1/common?table=voucher&id=${editVoucher.id}`,
                        editFormData
                      );
                      await getAlluser();
                      setEditVoucher(null);
                    } catch {
                      alert("Failed to update voucher");
                    }
                  }}>
                    {["code", "discount", "expiryDate"].map((field) => (
                      <div key={field}>
                        <label>{field.toUpperCase()}</label>
                        <input
                          type={field === "expiryDate" ? "date" : "text"}
                          value={editFormData[field]}
                          onChange={(e) => setEditFormData({ ...editFormData, [field]: e.target.value })}
                          required
                        />
                      </div>
                    ))}
                    <button type="submit">Save Changes</button>
                  </form>
                </div>
              </div>
            )}
            {viewVoucher && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewVoucher(null)}>✖</button>
                  <h3 style={{ textAlign: "center" }}>Voucher Details</h3>
                  <p><strong>Code:</strong> {viewVoucher.code}</p>
                  <p><strong>Discount:</strong> {viewVoucher.discount}</p>
                  <p><strong>Expiry Date:</strong> {viewVoucher.expiryDate}</p>
                </div>
              </div>
            )}
            {deleteVoucher && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteVoucher(null)}>✖</button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete voucher <strong>{deleteVoucher.code}</strong>?</p>
                  <button onClick={() => setDeleteVoucher(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=voucher&id=${deleteVoucher.id}`);
                      await getAlluser();
                      setDeleteVoucher(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Failed to delete voucher");
                    }
                  }}>Yes, Delete</button>
                </div>
              </div>
            )}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center" }}>
                  <h3 style={{ color: "green" }}>Successfully Deleted</h3>
                  <p>Voucher has been removed.</p>
                  <button onClick={() => setShowDeletePopup(false)}>Close</button>
                </div>
              </div>
            )}
            {showPopup && (
              <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
                <div className="popup-content-create" onClick={(e) => e.stopPropagation()}>
                  <button className="popup-close-create" onClick={() => setShowPopup(false)}>✖</button>
                  <CreateVoucher
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser();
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

export default VoucherPage;
