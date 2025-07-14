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
import CreateLedger from "../Pages/createLedger";
import { FaRegCheckCircle } from "react-icons/fa";

const LedgerPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewLedger, setViewLedger] = useState(null);
  const [editLedger, setEditLedger] = useState(null);
  const [editFormData, setEditFormData] = useState({
    account_id: "",
    amount: "",
    balance: ""
  });
  const [deleteLedger, setDeleteLedger] = useState(null);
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
        "http://localhost:3008/account/API/V1/common/details?table=ledger"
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
    if (!searchData) {
      setFindData(alldata);
      return;
    }

    const searchTerm = searchData.toLowerCase();

    const filtered = alldata.filter((user) => {
      const accountIdMatch = user.account_id
        ?.toString()
        .toLowerCase()
        .includes(searchTerm);
      const amountMatch =
        user.amount !== undefined && user.amount !== null
          ? String(user.amount).includes(searchTerm)
          : false;
      const balanceMatch =
        user.balance !== undefined && user.balance !== null
          ? String(user.balance).includes(searchTerm)
          : false;

      return accountIdMatch || amountMatch || balanceMatch;
    });

    setFindData(filtered);
  };

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Ledger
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
                  <th>Account_Id</th>
                  <th>Amount</th>
                  <th>Balance</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.account_id}</td>
                    <td>{value.amount}</td>
                    <td>{value.balance}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditLedger(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewLedger(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteLedger(value)}>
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
            {editLedger && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditLedger(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Ledger</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(
                        `http://localhost:3008/account/API/V1/common?table=ledger&id=${editLedger.id}`,
                        editFormData
                      );
                      await getAlluser();
                      setEditLedger(null);
                    } catch {
                      alert("Failed to update ledger");
                    }
                  }}>
                    {["account_id", "amount", "balance"].map((field) => (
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
            {viewLedger && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewLedger(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Ledger Details</h3>
                  <p><strong>Account ID:</strong> {viewLedger.account_id}</p>
                  <p><strong>Amount:</strong> {viewLedger.amount}</p>
                  <p><strong>Balance:</strong> {viewLedger.balance}</p>
                </div>
              </div>
            )}
            {deleteLedger && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteLedger(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete Ledger for <strong>{deleteLedger.account_id}</strong>?</p>
                  <button onClick={() => setDeleteLedger(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=ledger&id=${deleteLedger.id}`);
                      await getAlluser();
                      setDeleteLedger(null);
                      setShowDeletePopup(true);
                    } catch {
                      alert("Failed to delete ledger");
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
                  <p>Ledger entry has been deleted.</p>
                  <button onClick={() => setShowDeletePopup(false)}>Close</button>
                </div>
              </div>
            )}
            {showPopup && (
              <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
                <div className="popup-content-create" onClick={(e) => e.stopPropagation()}>
                  <button className="popup-close-create" onClick={() => setShowPopup(false)}>
                    <CiCircleRemove />
                  </button>
                  <CreateLedger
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

export default LedgerPage;
