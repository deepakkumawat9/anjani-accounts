import axios from "axios";
import { PhoneIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaAddressBook, FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaScaleBalanced } from "react-icons/fa6";
import { FcPaid } from "react-icons/fc";
import { FiType } from "react-icons/fi";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";

const CreateVendor = () => {
  const InisitalState = {
    name: "",
    email: "",
    phone:"",
    address: "",
    total_paid:""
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
        "http://localhost:3008/account/API/V1/common?table=vendor",
        data
      );
      console.log(response, "response");
      if (response.status === 201) {
        setShowPopup(true);
      }
    } catch (error) {
      console.log(error.message);
    }
  };


  return (
    <div className="sale-container-create">
      <h2 className="Main-title">
        Add New Vendor <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter your name ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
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
        <label className="input-lable">Phone</label>
        <div className="input-groups">
        <PhoneIcon className="input-icon" />
          <input
            type="number"
            name="phone"
            value={data.phone}
            placeholder="Enter your phone ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Address</label>
        <div className="input-groups">
        <FaAddressBook className="input-icon" />
          <input
            type="text"
            name="address"
            value={data.address}
            placeholder="Enter your address ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Total_Paid</label>
        <div className="input-groups">
        <FcPaid className="input-icon" />
          <input
            type="text"
            name="total_paid"
            value={data.total_paid}
            placeholder="Enter your total_paid ..."
            onChange={handelChange}
            required
          />
        </div>
        <button className="create-submit-btn">Submit</button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon"/>
            <h3>Success</h3>
            <p>User Vendor created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateVendor;
