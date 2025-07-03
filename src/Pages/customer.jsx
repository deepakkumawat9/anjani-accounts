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
import CreateCustometr from "./createCustomer";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdAutoDelete } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { FaStreetView, FaUserEdit, FaRegCheckCircle } from "react-icons/fa";

const CustomerPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", email: "", description: "" });
  const [deleteCustomer, setDeleteCustomer] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=customer"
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
      const name = user.name ? user.name.toLowerCase() : "";
      const email = user.email ? user.email.toLowerCase() : "";
      const description = user.description
        ? user.description.toLowerCase()
        : "";

      return (
        name.includes(searchData.toLowerCase()) ||
        email.includes(searchData.toLowerCase()) ||
        description.includes(searchData.toLowerCase())
      );
    });

    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Customer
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
                  <th>Email</th>
                  <th>Description</th>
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
                    <td>{value.email}</td>
                    <td>{value.description}</td>
                    <td>{value.createdAt}</td>
                    <td>{value.updatedAt}</td>
                    <td className="icon-buttons">
                      <button
                        className="edit-icon"
                        onClick={() => {
                          setEditCustomer(value);
                          setEditFormData({
                            name: value.name,
                            email: value.email,
                            description: value.description,
                          });
                        }}
                      >
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewCustomer(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteCustomer(value)}>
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
            {viewCustomer && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setViewCustomer(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", background: "transparent", border: "none", fontSize: "24px", color: "red" }}>
                    <IoIosCloseCircleOutline />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Customer Details <FaStreetView /></h3>
                  <p><MdDriveFileRenameOutline /> <strong>Name:</strong> {viewCustomer.name}</p>
                  <p><MdEmail /> <strong>Email:</strong> {viewCustomer.email}</p>
                  <p><TbFileDescription /> <strong>Description:</strong> {viewCustomer.description}</p>
                </div>
              </div>
            )}
            {editCustomer && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setEditCustomer(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", background: "transparent", border: "none", fontSize: "24px", color: "red" }}>
                    <IoIosCloseCircleOutline />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Customer <FaUserEdit /></h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(`http://localhost:3008/account/API/V1/common?table=customer&id=${editCustomer.id}`, editFormData);
                      await getAlluser();
                      setEditCustomer(null);
                    } catch (err) {
                      alert("Failed to update.");
                    }
                  }}>
                    <label>Name</label>
                    <input
                      type="text"
                      value={editFormData.name}
                      onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                      required
                      style={{
                        padding: "10px 10px 10px 10px",
                        width: "100%",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginBottom: "10px",
                      }}
                    />

                    <label>Email</label>
                    <input
                      type="email"
                      value={editFormData.name}
                      onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                      required
                      style={{
                        padding: "10px 10px 10px 10px",
                        width: "100%",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginBottom: "10px",
                      }}
                    />

                    <label>Description</label>
                    <input
                      type="discription"
                      value={editFormData.name}
                      onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                      required
                      style={{
                        padding: "10px 10px 10px 10px",
                        width: "100%",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginBottom: "10px",
                      }}
                    />

                    <button
                      type="submit"
                      style={{
                        marginTop: "15px",
                        width: "100%",
                        padding: "10px",
                        background: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "bold",
                      }}
                    >
                      Save Changes
                    </button>

                  </form>
                </div>
              </div>
            )}
            {deleteCustomer && (
              <div className="popup-overlay-create">
                <div
                  className="popup-content-create"
                  style={{
                    maxWidth: "500px",
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "8px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  <button
                    onClick={() => setDeleteCustomer(null)}
                    className="popup-close-create"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red",
                      cursor: "pointer",
                    }}
                  >
                    ✖
                  </button>

                  <h3 style={{ marginBottom: "10px" }}>
                    Confirm Delete <MdAutoDelete />
                  </h3>
                  <p>
                    Are you sure you want to delete{" "}
                    <strong>{deleteCustomer.name}</strong>? This action cannot be undone.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "10px",
                      marginTop: "20px",
                    }}
                  >
                    <button
                      onClick={() => setDeleteCustomer(null)}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#6c757d",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                      onClick={async () => {
                        try {
                          await axios.delete(
                            `http://localhost:3008/account/API/V1/common?table=customer&id=${deleteCustomer.id}`
                          );
                          await getAlluser();
                          setDeleteCustomer(null);
                          setShowDeletePopup(true);
                        } catch {
                          alert("Failed to delete.");
                        }
                      }}
                    >
                      Yes, Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div
                  className="popup-content-create"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    background: "#fff",
                    borderRadius: "8px",
                    maxWidth: "400px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  <FaRegCheckCircle
                    style={{ color: "green", fontSize: "40px", marginBottom: "10px" }}
                  />
                  <h3>Successfully Deleted</h3>
                  <p>Customer has been deleted.</p>
                  <button
                    onClick={() => setShowDeletePopup(false)}
                    style={{
                      marginTop: "15px",
                      padding: "8px 16px",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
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

export default CustomerPage;
