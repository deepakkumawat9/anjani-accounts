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
import CreateAuditTrail from "./createAuditTrail";

const AuditTrailPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewAudit, setViewAudit] = useState(null);
  const [editAudit, setEditAudit] = useState(null);
  const [editFormData, setEditFormData] = useState({
    action: "",
    resource_type: "",
    user_id: ""
  });
  const [deleteAudit, setDeleteAudit] = useState(null);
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
        "http://localhost:3008/account/API/V1/auditTrail/details"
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
      const actionMatch = user.action
        ?.toLowerCase()
        .includes(searchData.toLowerCase());
      const resourceTypeMatch = user.resource_type
        ?.toLowerCase()
        .includes(searchData.toLowerCase());
      const userIdMatch =
        typeof user.user_id === "string" &&
        user.user_id.toLowerCase().includes(searchData.toLowerCase());
      const userMatch = user.user
        ?.toString()
        .includes(searchData.toLowerCase());

      return actionMatch || resourceTypeMatch || userIdMatch || userMatch;
    });
    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New AuditTrail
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
                  <th>Action</th>
                  <th>Resource_Type</th>
                  <th>User_Id</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.action}</td>
                    <td>{value.resource_type}</td>
                    <td>{value.user_id}</td>
                    <td className="icon-buttons"><button className="edit-icon" onClick={() => {
                      setEditAudit(value);
                      setEditFormData({ ...value });
                    }}>
                      <i className="fa-solid fa-edit"></i>
                    </button>
                      <button className="view-icon" onClick={() => setViewAudit(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteAudit(value)}>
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
            {editAudit && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditAudit(null)}>✖</button>
                  <h3 style={{ textAlign: "center" }}>Edit Audit Trail</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(
                        `http://localhost:3008/account/API/V1/auditTrail?id=${editAudit.id}`,
                        editFormData
                      );
                      await getAlluser();
                      setEditAudit(null);
                    } catch {
                      alert("Update failed.");
                    }
                  }}>
                    {["action", "resource_type", "user_id"].map((field) => (
                      <div key={field}>
                        <label>{field.toUpperCase()}</label>
                        <input
                          type="text"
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
            {viewAudit && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewAudit(null)}>✖</button>
                  <h3 style={{ textAlign: "center" }}>Audit Trail Details</h3>
                  <p><strong>Action:</strong> {viewAudit.action}</p>
                  <p><strong>Resource Type:</strong> {viewAudit.resource_type}</p>
                  <p><strong>User ID:</strong> {viewAudit.user_id}</p>
                </div>
              </div>
            )}
            {deleteAudit && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteAudit(null)}>✖</button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete action <strong>{deleteAudit.action}</strong>?</p>
                  <button onClick={() => setDeleteAudit(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/auditTrail?id=${deleteAudit.id}`);
                      await getAlluser();
                      setDeleteAudit(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Delete failed.");
                    }
                  }}>Yes, Delete</button>
                </div>
              </div>
            )}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center" }}>
                  <h3 style={{ color: "green" }}>Successfully Deleted</h3>
                  <p>Audit Trail entry has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)}>Close</button>
                </div>
              </div>
            )}
            {showPopup && (
              <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
                <div
                  className="popup-content-create"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button className="popup-close-create" onClick={() => setShowPopup(false)}>
                    <CiCircleRemove />
                  </button>
                  <CreateAuditTrail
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

export default AuditTrailPage;
