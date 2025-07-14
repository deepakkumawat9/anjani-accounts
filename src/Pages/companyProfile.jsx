import React, { useEffect, useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { FaCalendarWeek, FaPlusCircle, FaSearch } from "react-icons/fa";
import Sidebar from "../Component/sidebar";
import { Link } from "react-router-dom";
import axios from "axios";
import { IoCellularSharp } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { CiCircleRemove } from "react-icons/ci";
import CreateCompanyProfile from "./createComProfile";

const CompanyProfilePage = () => {
  const [alldata, setAlldata] = useState([]);
  const [findData, setFindData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [showPopup, setShowPopup] = useState(false);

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

  const handleSearch = () => {
    const filtered = findData.filter(
      (user) =>
        user.name.toLowerCase().includes(searchData.toLowerCase()) ||
        user.email.toUpperCase().includes(searchData.toUpperCase()) ||
        user.phone.toUpperCase().includes(searchData.toUpperCase()) ||
        user.address.toUpperCase().includes(searchData.toUpperCase()) ||
        user.website.toUpperCase().includes(searchData.toUpperCase()) ||
        user.establishedYear.toString().includes(searchData)
    );
    setFindData(filtered);
  };

  const getAllCompanyProfile = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3008/account/API/V1/common/details?table=companyProfile"
      );
      console.log(response, "response1");
      if (response.status === 200) {
        setAlldata(response.data.data);
        setFindData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllCompanyProfile();
    if (searchData === "") {
      setFindData(alldata);
    }
  }, [searchData]);

  return (
    <>
      <div className="sales-create">
        <FaPlusCircle className="icon-sales" />
        <button className="create-user-btn" onClick={() => setShowPopup(true)}>
          Add New CompanyProfile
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
                  <th>Phone Number</th>
                  <th>Address</th>
                  <th>Website</th>
                  <th>Established Year</th>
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
                    <td>{value.website}</td>
                    <td>{value.establishedYear}</td>
                    <td className="icon-buttons">
                      <Link
                        to={`/companyProfileEdit/${value.id}`}
                        className="edit-icon"
                      >
                        <i className="fa-solid fa-edit"></i>
                      </Link>
                      <Link
                        to={`/companyProfileView/${value.id}`}
                        className="view-icon"
                      >
                        <i className="fa-solid fa-eye"></i>
                      </Link>
                      <Link
                        to={`/companyProfileDelete/${value.id}`}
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
                      colSpan="8"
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
                  <CreateCompanyProfile
                    onUserCreated={() => {
                      setShowPopup(false);
                      getAllCompanyProfile();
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

export default CompanyProfilePage;
