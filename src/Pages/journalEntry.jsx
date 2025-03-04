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
import CreateInvoice from "./createInvoices";
import CreateJournalEntry from "./createJournalEntry";

const JournalEntryPage = () => {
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

  const getAlluser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3008/account/API/V1/common/details?table=journalEntry"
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
      const entryDateMatch = user.entry_date 
        ? user.entry_date.toString().toLowerCase().includes(searchTerm) 
        : false;
  
      const descriptionMatch = user.description 
        ? user.description.toLowerCase().includes(searchTerm) 
        : false;
  
      const debitAccountMatch = user.debit_account_id 
        ? user.debit_account_id.toString().toLowerCase().includes(searchTerm) 
        : false;
  
      const creditAccountMatch = user.credit_account_id 
        ? user.credit_account_id.toString().toLowerCase().includes(searchTerm) 
        : false;
  
      const amountMatch = user.amount !== undefined && user.amount !== null
        ? String(user.amount).includes(searchTerm) 
        : false;
  
      return entryDateMatch || descriptionMatch || debitAccountMatch || creditAccountMatch || amountMatch;
    });
  
    setFindData(filtered);
  };
  

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New journal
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
                  <th>Entry_Date</th>
                  <th>Description</th>
                  <th>Debit_Account_Id</th>
                  <th>Credit_Account_Id</th>
                  <th>Amount</th>
                  <th>CreateAt</th>
                  <th>UpDatedAt</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {findData?.map((value, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{value.entry_date}</td>
                    <td>{value.description}</td>
                    <td>{value.debit_account_id}</td>
                    <td>{value.credit_account_id}</td>
                    <td>{value.amount}</td>
                    <td>{value.createdAt}</td>
                    <td>{value.updatedAt}</td>
                    <td className="icon-buttons">
                      <Link
                        to={`/journalEntryEdit/${value.id}`}
                        className="edit-icon"
                      >
                        <i className="fa-solid fa-edit"></i>
                      </Link>
                      <Link
                        to={`/jounalEntryView/${value.id}`}
                        className="view-icon"
                      >
                        <i className="fa-solid fa-eye"></i>
                      </Link>
                      <Link
                        to={`/journalEntryDelete/${value.id}`}
                        className="delete-icon"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </Link>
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
            {showPopup && (
              <div
                className="popup-overlay-create"
                onClick={() => setShowPopup(false)}
              >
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
                  <CreateJournalEntry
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

export default JournalEntryPage;
