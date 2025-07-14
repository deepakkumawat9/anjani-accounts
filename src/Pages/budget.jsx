import React, { useEffect, useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import Sidebar from "../Component/sidebar";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import axios from "axios";
import { Link } from "react-router-dom";
import { CiCircleRemove } from "react-icons/ci";
import CreateBudget from "./createBudget";
import { FaRegCheckCircle } from "react-icons/fa";

const BudgetPage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [viewBudget, setViewBudget] = useState(null);
  const [editBudget, setEditBudget] = useState(null);
  const [editFormData, setEditFormData] = useState({
    category: "",
    amount: "",
    year: ""
  });
  const [deleteBudget, setDeleteBudget] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const services = [
    {
      title: "Total Payment",
      icon: <IoCellularSharp className="text-success" size={30} />,
    },
    {
      title: "Weekly Payment",
      icon: <FaCalendarWeek className="text-success" size={30} />,
    },
    {
      title: "Total Visitors",
      icon: <FaUserGroup className="text-success" size={30} />,
    },
  ];

  const getAllBudget = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3008/account/API/V1/common/details?table=budget"
      );
      console.log(response, "response1");
      if (response.status === 200) {
        setAlldata(response.data);
        setFindData(response.data.data);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleSearch = () => {
    const filtered = findData.filter(
      (user) =>
        user.category.toLowerCase().includes(searchData.toLowerCase()) ||
        user.amount.toUpperCase().includes(searchData.toUpperCase()) ||
        user.year.toString().includes(searchData)
    );
    setFindData(filtered);
  };

  useEffect(() => {
    getAllBudget();
    if (searchData === "") {
      setFindData(alldata);
    }
  }, [searchData]);

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New Budget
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
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Year</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.category}</td>
                    <td>{value.amount}</td>
                    <td>{value.year}</td>
                    <td className="icon-buttons">
                      <button className="edit-icon" onClick={() => {
                        setEditBudget(value);
                        setEditFormData({ ...value });
                      }}>
                        <i className="fa-solid fa-edit"></i>
                      </button>
                      <button className="view-icon" onClick={() => setViewBudget(value)}>
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button className="delete-icon" onClick={() => setDeleteBudget(value)}>
                        <i className="fa-solid fa-trash"></i>
                      </button>

                    </td>
                  </tr>
                ))}
                {findData.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      style={{ textAlign: "center", color: "red" }}
                    >
                      No results found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {editBudget && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setEditBudget(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Edit Budget</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await axios.put(
                        `http://localhost:3008/account/API/V1/common?table=budget&id=${editBudget.id}`,
                        editFormData
                      );
                      await getAllBudget();
                      setEditBudget(null);
                    } catch {
                      alert("Failed to update budget");
                    }
                  }}>
                    {["category", "amount", "year"].map((field) => (
                      <div key={field}>
                        <label>{field.toUpperCase()}</label>
                        <input
                          type={field === "amount" ? "number" : "text"}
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
            {viewBudget && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setViewBudget(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3 style={{ textAlign: "center" }}>Budget Details</h3>
                  <p><strong>Category:</strong> {viewBudget.category}</p>
                  <p><strong>Amount:</strong> {viewBudget.amount}</p>
                  <p><strong>Year:</strong> {viewBudget.year}</p>
                </div>
              </div>
            )}
            {deleteBudget && (
              <div className="popup-overlay-create">
                <div className="popup-content-create">
                  <button className="popup-close-create" onClick={() => setDeleteBudget(null)}>
                    <CiCircleRemove />
                  </button>
                  <h3>Confirm Delete</h3>
                  <p>Are you sure you want to delete the budget for <strong>{deleteBudget.category}</strong>?</p>
                  <button onClick={() => setDeleteBudget(null)}>Cancel</button>
                  <button onClick={async () => {
                    try {
                      await axios.delete(`http://localhost:3008/account/API/V1/common?table=budget&id=${deleteBudget.id}`);
                      await getAllBudget();
                      setDeleteBudget(null);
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
                  <p>Budget record has been deleted.</p>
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
                  <CreateBudget
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAllBudget();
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

export default BudgetPage;
