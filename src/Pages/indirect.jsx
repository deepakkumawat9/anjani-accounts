import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import Sidebar from "../Component/sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import CreateSale from "../Pages/createSales";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { CiCircleRemove } from "react-icons/ci";
import { Link } from "react-router-dom";
import CreateIndirect from "../Pages/createIndirect";
import { FaRegCheckCircle } from "react-icons/fa";

const IndirectPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewIndirect, setViewIndirect] = useState(null);
  const [editIndirect, setEditIndirect] = useState(null);
  const [editFormData, setEditFormData] = useState({
    amount: "",
    transaction_date: ""
  });
  const [deleteIndirect, setDeleteIndirect] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=Indirect"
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
      const amountStr = user.amount.toString();
      const transactionDateStr = user.transaction_date.toString();

      return (
        amountStr.toLowerCase().includes(searchData.toLowerCase()) ||
        transactionDateStr.toLowerCase().includes(searchData.toLowerCase())
      );
    });

    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Product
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
                  <th>amount</th>
                  <th>transaction_date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.amount}</td>
                    <td>{value.transaction_date}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditIndirect(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewIndirect(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteIndirect(value)}>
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
            {editIndirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditIndirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Indirect Entry</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(
                        `http://localhost:3008/account/API/V1/common?table=Indirect&id=${editIndirect.id}`,
                        editFormData
                      );
                      await getAlluser();
                      setEditIndirect(null);
                    } catch {
                      alert("Failed to update");
                    }
                  }}>
                    <label>Amount</label>
                    <input
                      type="number"
                      value={editFormData.amount}
                      onChange={(e) => setEditFormData({ ...editFormData, amount: e.target.value })}
                      required
                    />
                    <label>Date</label>
                    <input
                      type="date"
                      value={editFormData.transaction_date}
                      onChange={(e) => setEditFormData({ ...editFormData, transaction_date: e.target.value })}
                      required
                    />
                    <button type="submit">Save Changes</button>
                  </form>
                </div>
              </div>
            )}
            {viewIndirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewIndirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Indirect Entry Details</h3>
                  <p><strong>Amount:</strong> {viewIndirect.amount}</p>
                  <p><strong>Date:</strong> {viewIndirect.transaction_date}</p>
                </div>
              </div>
            )}
            {deleteIndirect && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteIndirect(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete this indirect entry?</p>
                  <button onClick={() => setDeleteIndirect(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(
                        `http://localhost:3008/account/API/V1/common?table=Indirect&id=${deleteIndirect.id}`
                      );
                      await getAlluser();
                      setDeleteIndirect(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Failed to delete");
                    }
                  }}>
                    Yes, Delete
                  </button>
                </div>
              </div>
            )}
            {showDeletePopup && (
              <div className="popup-overlay-create">
                <div className="popup-content-create" style={{ textAlign: "center" }}>
                  <FaRegCheckCircle style={{ fontSize: "40px", color: "green" }} />
                  <h3>Successfully Deleted</h3>
                  <p>Indirect entry has been deleted.</p>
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
                  <button
                    className="popup-close-create"
                    onClick={() => setShowPopup(false)}
                  >
                    <CiCircleRemove />
                  </button>
                  <CreateIndirect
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

export default IndirectPage;
