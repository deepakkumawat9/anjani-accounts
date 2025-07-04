import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import { Link } from "react-router-dom";
import Sidebar from "../Component/sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { CiCircleRemove } from "react-icons/ci";
import CreatePurchase from "./createPurchase";
import { FaRegCheckCircle } from "react-icons/fa";

const PurchasePage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewPurchase, setViewPurchase] = useState(null);
  const [editPurchase, setEditPurchase] = useState(null);
  const [editFormData, setEditFormData] = useState({
    productName: "",
    quantity: "",
    price: ""
  });
  const [deletePurchase, setDeletePurchase] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=purchase"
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
        user.productName.toLowerCase().includes(searchData.toLowerCase()) ||
        String(user.quantity)
          .toLowerCase()
          .includes(searchData.toLowerCase()) ||
        String(user.price).toLowerCase().includes(searchData.toLowerCase())
      );
    });
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Purchase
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
                  <th>ProductName</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.productName}</td>
                    <td>{value.quantity}</td>
                    <td>{value.price}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditPurchase(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewPurchase(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeletePurchase(value)}>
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
            </table>
            {viewPurchase && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewPurchase(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Purchase Details</h3>
                  <p><strong>Product Name:</strong> {viewPurchase.productName}</p>
                  <p><strong>Quantity:</strong> {viewPurchase.quantity}</p>
                  <p><strong>Price:</strong> {viewPurchase.price}</p>
                </div>
              </div>
            )}
            {editPurchase && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditPurchase(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Purchase</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=purchase&id=${editPurchase.id}`, editFormData);
                      await getAlluser();
                      setEditPurchase(null);
                    } catch {
                      alert("Failed to update");
                    }
                  }}>
                    {["productName", "quantity", "price"].map((field) => (
                      <div key={field}>
                        <label>{field.toUpperCase()}</label>
                        <input
                          type={field === "quantity" || field === "price" ? "number" : "text"}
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
            {deletePurchase && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeletePurchase(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete <strong>{deletePurchase.productName}</strong>?</p>
                  <button onClick={() => setDeletePurchase(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=purchase&id=${deletePurchase.id}`);
                      await getAlluser();
                      setDeletePurchase(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Failed to delete");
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
                  <p>Purchase has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)}>Close</button>
                </div>
              </div>
            )}
            {showPopup && (
              <div
                className="popup-overlay-create"
                onClick={() => setShowPopup(false)}
              >
                <div
                  className="popup-content-create"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    width: "600px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    margin: "auto",
                    zIndex: 10000,
                  }}
                >
                  <button
                    className="popup-close-create"
                    onClick={() => setShowPopup(false)}
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red",
                      cursor: "pointer"
                    }}
                  >
                    <CiCircleRemove />
                  </button>
                  <CreatePurchase
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser(); // Refresh the table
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

export default PurchasePage;
