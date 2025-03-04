import axios from "axios";
import { KeyIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaScaleBalanced } from "react-icons/fa6";
import { FiType } from "react-icons/fi";
import { MdDescription, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { RxValue } from "react-icons/rx";

const CreateSetting = () => {
  const InisitalState = {
    key: "",
    value: "",
    description:"",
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
        "http://localhost:3008/account/API/V1/common?table=setting",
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
        Add New Setting <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Key</label>
        <div className="input-groups">
          <KeyIcon className="input-icon" />
          <input
            type="text"
            name="key"
            value={data.key}
            placeholder="Enter your key ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Value</label>
        <div className="input-groups">
        <RxValue className="input-icon" />
          <input
            type="text"
            name="value"
            value={data.value}
            placeholder="Enter your value ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
        <MdDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={data.description}
            placeholder="Enter your description ..."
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
            <p>User Setting created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSetting;
