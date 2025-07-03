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
import CreateAsset from "./createAsset";
import CreateClient from "./createClient";
// IMPORTS TO ADD AT THE TOP:
import { FaUserEdit, FaStreetView } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone, MdAutoDelete } from "react-icons/md";
import { TbCurrencyDollar } from "react-icons/tb";
import { FaRegCheckCircle } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";

const ClientPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);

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
  const [viewClient, setViewClient] = useState(null);
  const [editClient, setEditClient] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    loan_amount: "",
    loan_status: "",
    last_payment_date: "",
    notes: "",
  });
  const [deleteClient, setDeleteClient] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const getAlluser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3008/account/API/V1/common/details?table=client"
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
        user.email.toLowerCase().includes(searchData.toLowerCase()) ||
        user.phone.toLowerCase().includes(searchData.toLowerCase()) ||
        user.address.toLowerCase().includes(searchData.toLowerCase()) ||
        user.loan_amount.toLowerCase().includes(searchData.toLowerCase()) ||
        user.loan_status.toLowerCase().includes(searchData.toLowerCase()) ||
        user.last_payment_date
          .toLowerCase()
          .includes(searchData.toLowerCase()) ||
        user.notes.toString().includes(searchData.toLowerCase())
    );
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Client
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
        {" "}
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
                  <th>Email</th>
                  <th>Address</th>
                  <th>Loan_Amount</th>
                  <th>Loan_Status</th>
                  <th>Last_Payment_Date</th>
                  <th>Notes</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.name}</td>
                    <td>{value.email}</td>
                    <td>{value.phone}</td>
                    <td>{value.address}</td>
                    <td>{value.loan_amount}</td>
                    <td>{value.loan_status}</td>
                    <td>{value.last_payment_date}</td>
                    <td>{value.notes}</td>
                    <td className="icon-buttons">
                      <td className="icon-buttons">
                        <button className="edit-icon" onClick={() => {
                          setEditClient(value);
                          setEditFormData({ ...value });
                        }}>
                          <i className="fa-solid fa-edit"></i>
                        </button>
                        <button className="view-icon" onClick={() => setViewClient(value)}>
                          <i className="fa-solid fa-eye"></i>
                        </button>
                        <button className="delete-icon" onClick={() => setDeleteClient(value)}>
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
            {editClient && (
              <div className="popup-overlay-create">
                <div
                  className="popup-content-create"
                  style={{
                    width: "90vw",
                    maxWidth: "1000px",
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    overflowX: "auto",
                  }}
                >

                  <button
                    onClick={() => setEditClient(null)}
                    className="popup-close-create"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "24px",
                      background: "transparent",
                      border: "none",
                      color: "red",
                    }}
                  >
                    <IoIosCloseCircleOutline />
                  </button>
                  <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
                    Edit Client <FaUserEdit />
                  </h3>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        await axios.put(
                          `http://localhost:3008/account/API/V1/common?table=client&id=${editClient.id}`,
                          editFormData
                        );
                        await getAlluser();
                        setEditClient(null);
                      } catch {
                        alert("Failed to update client.");
                      }
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "20px",
                        marginBottom: "20px",
                      }}
                    >
                      {Object.keys(editFormData).map((key) => (
                        <div key={key}>
                          <label>{key.replaceAll("_", " ").toUpperCase()}</label>
                          <input
                            type="text"
                            value={editFormData[key]}
                            onChange={(e) =>
                              setEditFormData({ ...editFormData, [key]: e.target.value })
                            }
                            style={{
                              padding: "10px",
                              width: "100%",
                              borderRadius: "6px",
                              border: "1px solid #ccc",
                              marginTop: "5px",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="submit"
                      style={{
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                      }}
                    >
                      Save Changes
                    </button>
                  </form>
                </div>
              </div>
            )}


            {deleteClient && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ maxWidth: "500px", background: "#fff", padding: "30px", borderRadius: "8px", position: "relative" }}>
                  <button onClick={() => setDeleteClient(null)} className="popup-close-create" style={{ position: "absolute", top: "10px", right: "10px", fontSize: "24px", background: "transparent", border: "none", color: "red" }}>
                    ✖
                  </button>
                  <h3>Confirm Delete <MdAutoDelete /></h3>
                  <p>Are you sure you want to delete <strong>{deleteClient.name}</strong>? This action cannot be undone.</p>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                    <button onClick={() => setDeleteClient(null)} style={{ padding: "8px 16px", backgroundColor: "#ccc", border: "none", borderRadius: "4px" }}>
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await axios.delete(`http://localhost:3008/account/API/V1/common?table=client&id=${deleteClient.id}`);
                          await getAlluser();
                          setDeleteClient(null);
                          setShowDeletePopup(true);
                        } catch {
                          alert("Failed to delete.");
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
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center", padding: "30px", background: "#fff", borderRadius: "8px", maxWidth: "400px" }}>
                  <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
                  <h3>Successfully Deleted</h3>
                  <p>Client has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)} style={{ marginTop: "15px", padding: "8px 16px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }}>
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
                    width: "600px",
                    position: "relative",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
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
                      cursor: "pointer",
                    }}
                  >
                    <CiCircleRemove />
                  </button>
                  <CreateClient
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAlluser(); // refresh the list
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

export default ClientPage;
