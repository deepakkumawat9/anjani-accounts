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
import { FaRegCheckCircle } from "react-icons/fa";

const AccountPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewAccount, setViewAccount] = useState(null);
  const [editAccount, setEditAccount] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", type: "", balence: "" });
  const [deleteAccount, setDeleteAccount] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=account"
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
        user.name.toLowerCase().includes(searchData.toLowerCase()) ||
        user.type.toLowerCase().includes(searchData.toLowerCase()) ||
        user.balence.toString().includes(searchData.toLowerCase())
    );
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Account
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
                  <th>Name</th>
                  <th>Type</th>
                  <th>Balence</th>
                  <th>CreateAt</th>
                  <th>UpDatedAt</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.name}</td>
                    <td>{value.type}</td>
                    <td>{value.balence}</td>
                    <td>{value.createdAt}</td>
                    <td>{value.updatedAt}</td>
                    <td className="icon-buttons">
                      <button
                        className="edit-icon"
                        onClick={() => {
                          setEditAccount(value);
                          setEditFormData({ name: value.name, type: value.type, balence: value.balence });
                        }}
                      >
                        <i className="fa-solid fa-edit"></i>
                      </button>

                      <button className="view-icon" onClick={() => setViewAccount(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>

                      <button className="delete-icon" onClick={() => setDeleteAccount(value)}>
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
            {/* View Modal */}
            {viewAccount && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setViewAccount(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", fontSize: "24px", background: "transparent", border: "none", color: "red" }}>✖</button>
                  <h3 style={{ textAlign: "center" }}>Account Details</h3>
                  <p><strong>Name:</strong> {viewAccount.name}</p>
                  <p><strong>Type:</strong> {viewAccount.type}</p>
                  <p><strong>Balance:</strong> {viewAccount.balence}</p>
                </div>
              </div>
            )}

            {/* Edit Modal */}
            {editAccount && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "600px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setEditAccount(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", fontSize: "24px", background: "transparent", border: "none", color: "red" }}>✖</button>
                  <h3 style={{ textAlign: "center", marginBottom: "20px" }}>Edit Account</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=account&id=${editAccount.id}`, editFormData);
                      setEditAccount(null);
                      await getAlluser();
                    } catch {
                      alert("Update failed.");
                    }
                  }}>
                    {["name", "type", "balence"].map((key) => (
                      <div key={key} style={{ marginBottom: "15px" }}>
                        <label>{key.toUpperCase()}</label>
                        <input
                          type="text"
                          value={editFormData[key]}
                          onChange={(e) => setEditFormData({ ...editFormData, [key]: e.target.value })}
                          style={{ padding: "10px", width: "100%", borderRadius: "6px", border: "1px solid #ccc" }}
                          required
                        />
                      </div>
                    ))}
                    <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "6px" }}>Save Changes</button>
                  </form>
                </div>
              </div>
            )}

            {/* Delete Modal */}
            {deleteAccount && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setDeleteAccount(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", fontSize: "24px", background: "transparent", border: "none", color: "red" }}>✖</button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete <strong>{deleteAccount.name}</strong>?</p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={() => setDeleteAccount(null)} style={{ padding: "8px 16px", backgroundColor: "#ccc", border: "none", borderRadius: "4px" }}>Cancel</button>
                    <button
                      onClick={async () => {
                        try {
                          await axios.delete(`http://localhost:3008/account/API/V1/common?table=account&id=${deleteAccount.id}`);
                          setDeleteAccount(null);
                          setShowDeletePopup(true);
                          await getAlluser();
                        } catch {
                          alert("Delete failed.");
                        }
                      }}
                      style={{ padding: "8px 16px", backgroundColor: "#dc3545", color: "#fff", border: "none", borderRadius: "4px" }}
                    >
                      Yes, Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Delete Success Toast */}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center", padding: "30px", background: "#fff", borderRadius: "8px", maxWidth: "400px" }}>
                  <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
                  <h3>Successfully Deleted</h3>
                  <p>Account has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)} style={{ marginTop: "15px", padding: "8px 16px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }}>Close</button>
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
                    zIndex: 1000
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

                  <CreateAccount
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser(); // refresh list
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

export default AccountPage;
