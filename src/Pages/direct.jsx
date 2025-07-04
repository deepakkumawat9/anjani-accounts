import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import Sidebar from "../Component/sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import CreateSale from "./createSales";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { CiCircleRemove } from "react-icons/ci";
import { Link } from "react-router-dom";
import CreateDirect from "./createDirect";
import { FaRegCheckCircle } from "react-icons/fa";

const DirectPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewDirect, setViewDirect] = useState(null);
  const [editDirect, setEditDirect] = useState(null);
  const [editFormData, setEditFormData] = useState({
    amount: "",
    transaction_date: "",
    description: "",
    category: ""
  });
  const [deleteDirect, setDeleteDirect] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=Direct"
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
      const amount = user.amount.toString();
      const transactionDate = user.transaction_date.toLowerCase();
      const description = user.description.toLowerCase();
      const category = user.category.toLowerCase();
      const searchLower = searchData.toLowerCase();

      return (
        amount.includes(searchLower) ||
        transactionDate.includes(searchLower) ||
        description.includes(searchLower) ||
        category.includes(searchLower)
      );
    });
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Direct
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
                  <th>Amount</th>
                  <th>Transaction_Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.amount}</td>
                    <td>{value.transaction_date}</td>
                    <td>{value.description}</td>
                    <td>{value.category}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditDirect(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewDirect(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteDirect(value)}>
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
            {editDirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditDirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Direct Entry</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=Direct&id=${editDirect.id}`, editFormData);
                      await getAlluser();
                      setEditDirect(null);
                    } catch {
                      alert("Update failed");
                    }
                  }}>
                    {["amount", "transaction_date", "description", "category"].map((field) => (
                      <div key={field}>
                        <label>{field.replace("_", " ").toUpperCase()}</label>
                        <input
                          type={field === "transaction_date" ? "date" : "text"}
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
            {viewDirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewDirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Direct Entry Details</h3>
                  <p><strong>Amount:</strong> {viewDirect.amount}</p>
                  <p><strong>Date:</strong> {viewDirect.transaction_date}</p>
                  <p><strong>Description:</strong> {viewDirect.description}</p>
                  <p><strong>Category:</strong> {viewDirect.category}</p>
                </div>
              </div>
            )}
            {deleteDirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteDirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete this entry?</p>
                  <button onClick={() => setDeleteDirect(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=Direct&id=${deleteDirect.id}`);
                      await getAlluser();
                      setDeleteDirect(null);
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
                  <p>Direct entry has been deleted.</p>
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
                  onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside
                  style={{
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    width: "600px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    margin: "auto",
                    zIndex: 10000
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
                  <CreateDirect
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser(); // refresh the direct list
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

export default DirectPage;
