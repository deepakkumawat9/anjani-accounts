import axios from "axios";
import { User2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaScaleBalanced } from "react-icons/fa6";
import { FiType } from "react-icons/fi";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { SlActionRedo } from "react-icons/sl";

const CreateAuditTrail = () => {
  const InisitalState = {
    action: "",
    resource_type: "",
    user_id: "",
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
        "http://localhost:3008/account/API/V1/common?table=auditTrail",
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
        Add New AuditTrail <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Action</label>
        <div className="input-groups">
          <SlActionRedo className="input-icon" />
          <input
            type="text"
            name="action"
            value={data.action}
            placeholder="Enter your action ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Resource_Type</label>
        <div className="input-groups">
        <FiType className="input-icon" />
          <input
            type="text"
            name="resource_type"
            value={data.resource_type}
            placeholder="Enter your resource_type ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">User_Id</label>
        <div className="input-groups">
        <User2 className="input-icon" />
          <input
            type="text"
            name="user_id"
            value={data.user_id}
            placeholder="Enter your user_id ..."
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
            <p>User AuditTrail created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateAuditTrail;
