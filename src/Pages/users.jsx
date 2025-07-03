import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCalendarWeek, FaSearch } from "react-icons/fa";
import Sidebar from "../Component/sidebar";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaUserEdit, FaStreetView } from "react-icons/fa";
import { BiUser } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { FiType } from "react-icons/fi";
import { MdAutoDelete } from "react-icons/md";
import { FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import CreateCustometr from "./createCustomer";

const UserPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [editFormData, setEditFormData] = useState({ email: "", username: "" });
  const [deleteUser, setDeleteUser] = useState(null);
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
        "http://localhost:3008/account/API/V1/user/details"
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
        user.username.toLowerCase().includes(searchData.toLowerCase()) ||
        user.email.toLowerCase().includes(searchData.toLowerCase())
    );
    setFindData(filtered);
  };

  return (
    <>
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
                  <th>UserName</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.username}</td>
                    <td>{value.email}</td>
                    <td className="icon-buttons">
                      <button
                        className="edit-icon"
                        onClick={() => {
                          setEditUser(value);
                          setEditFormData({ email: value.email, username: value.username });
                        }}
                      >
                        <i className="fa-solid fa-edit"></i>
                      </button>

                      <button
                        className="view-icon"
                        onClick={() => setViewUser(value)}
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>

                      <button
                        className="delete-icon"
                        onClick={() => setDeleteUser(value)}
                      >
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
            {viewUser && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ position: "relative", maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px" }}>
                  <button
                    onClick={() => setViewUser(null)}
                    className="popup-close-create"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red"
                    }}
                  >
                    <IoIosCloseCircleOutline />
                  </button>
                  <h3 style={{ textAlign: "center" }}>
                    User Details <FaStreetView />
                  </h3>
                  <p><MdEmail /> <strong>Email:</strong> {viewUser.email}</p>
                  <p><BiUser /> <strong>Username:</strong> {viewUser.username}</p>
                </div>
              </div>
            )}
            {editUser && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ position: "relative", maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px" }}>
                  <button
                    onClick={() => setEditUser(null)}
                    className="popup-close-create"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red"
                    }}
                  >
                    <IoIosCloseCircleOutline />
                  </button>
                  <h3 style={{ textAlign: "center" }}>
                    Edit User <FaUserEdit />
                  </h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=user&id=${editUser.id}`, editFormData);
                      await getAlluser();
                      setEditUser(null);
                    } catch (err) {
                      alert("Update failed.");
                    }
                  }}>
                    <label>Email</label>
                    <div style={{ position: "relative", marginBottom: "15px" }}>
                      <MdEmail style={{ position: "absolute", top: "10px", left: "10px", color: "#555" }} />
                      <input
                        type="email"
                        value={editFormData.email}
                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                        style={{ padding: "10px 10px 10px 35px", width: "100%", borderRadius: "6px", border: "1px solid #ccc" }}
                      />
                    </div>

                    <label>Username</label>
                    <div style={{ position: "relative" }}>
                      <FiType style={{ position: "absolute", top: "10px", left: "10px", color: "#555" }} />
                      <input
                        type="text"
                        value={editFormData.username}
                        onChange={(e) => setEditFormData({ ...editFormData, username: e.target.value })}
                        style={{ padding: "10px 10px 10px 35px", width: "100%", borderRadius: "6px", border: "1px solid #ccc" }}
                      />
                    </div>

                    <button type="submit" style={{ marginTop: "20px", width: "100%", padding: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "6px" }}>
                      Save Changes
                    </button>
                  </form>
                </div>
              </div>
            )}
            {deleteUser && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ position: "relative", maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px" }}>
                  <button
                    onClick={() => setDeleteUser(null)}
                    className="popup-close-create"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red"
                    }}
                  >
                    ✖
                  </button>

                  <h3 style={{ marginBottom: "10px" }}>
                    Confirm Delete <MdAutoDelete />
                  </h3>
                  <p>
                    Are you sure you want to delete <strong>{deleteUser.username}</strong>?
                    This action cannot be undone.
                  </p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
                    <button onClick={() => setDeleteUser(null)} style={{ padding: "8px 16px", backgroundColor: "#ccc", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await axios.delete(`http://localhost:3008/account/API/V1/common?table=user&id=${deleteUser.id}`);
                          setShowDeletePopup(true);
                          setDeleteUser(null);
                          await getAlluser(); // Refresh data
                        } catch (error) {
                          alert("Failed to delete user.");
                        }
                      }}
                      style={{ padding: "8px 16px", backgroundColor: "#dc3545", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                    >
                      Yes, Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center", padding: "30px", background: "#fff", borderRadius: "8px", maxWidth: "400px" }}>
                  <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
                  <h3>Successfully Deleted</h3>
                  <p>User has been deleted.</p>
                  <button
                    onClick={() => setShowDeletePopup(false)}
                    style={{ marginTop: "15px", padding: "8px 16px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                  >
                    Close
                  </button>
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
                    width: "500px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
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
                  <CreateCustometr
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

export default UserPage;
