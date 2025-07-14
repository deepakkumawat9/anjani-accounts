import axios from "axios";
import React, { useState } from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import {
  MdDriveFileRenameOutline,
  MdEmail,
  MdOutlineAppRegistration,
} from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const RegistrationPage = () => {
  const navigate = useNavigate();

  const InisitalState = {
    username: "",
    email: "",
    password: "",
  };
  const [data, setData] = useState(InisitalState);
  console.log(data, "data");
  const [showPopup, setShowPopup] = useState(false);

  const handelChange = (event) => {
    const { name, value } = event.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handelSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3008/account/API/V1/user",
        data
      );
      console.log(response, "response");

      if (response.status === 201 || response.status === 200) {
        setShowPopup({
          type: "success",
          message: "User registration is successful.",
        });
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000); 
      }
    } catch (error) {
      setShowPopup({
        type: "error",
        message: "Registration failed. Email may already exist.",
      });
    }
  };

  return (
    <>
      <div className="first-cont">
        <h1 className="first-h1">Welcome to Accounting Software</h1>
        <div>
          <img
            className="img-first"
            src="/man-touching-online-accounting-concept-touch-screen-his-finger-90038725.webp"
            alt="Registration"
          />
        </div>
        <p className="first-p">
          Our platform offers a seamless accounting experience, making financial
          management easier for businesses of all sizes.
        </p>
      </div>
      <div className="Register-Main-container-create">
        <div>
          <img
            style={{ width: "40%" }}
            src="/download.png"
            alt="Registration"
          />
        </div>
        <h2 className="Main-title">
          Register Page <MdOutlineAppRegistration className="input-icon" />
        </h2>
        <form className="Main-form" onSubmit={handelSubmit}>
          <label className="Register-input-lable">UserName</label>
          <div className="Register-input-groups">
            <MdDriveFileRenameOutline className="input-icon" />
            <input
              type="text"
              name="username"
              value={data.username}
              placeholder="Enter your name ..."
              onChange={handelChange}
              required
            />
          </div>
          <label className="Register-input-lable">Email</label>
          <div className="Register-input-groups">
            <MdEmail className="input-icon" />
            <input
              type="email"
              name="email"
              value={data.email}
              placeholder="Enter your email ..."
              onChange={handelChange}
              required
            />
          </div>
          <label className="Register-input-lable">Password</label>
          <div className="Register-input-groups">
            <TbPasswordUser className="input-icon" />
            <input
              type="password"
              name="password"
              value={data.password}
              placeholder="Enter your password ..."
              onChange={handelChange}
              required
            />
          </div>
          <div>
            <button className="submit-btn">Submit</button>
            <button
              className="submit-btn-1"
              onClick={() => navigate("/loginPage")}
              type="button"
            >
              Login
            </button>
          </div>
        </form>
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-content">
              <FaRegCheckCircle className="popup-icon" />
              <h3>{showPopup.type === "success" ? "Success" : "Error"}</h3>
              <p>{showPopup.message}</p>
              <button onClick={() => setShowPopup(false)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default RegistrationPage;
