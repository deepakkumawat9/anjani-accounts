import axios from "axios";
import { TypeIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";

import { MdDataExploration, MdDateRange, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { RiAiGenerate } from "react-icons/ri";
import { TbFileDescription} from "react-icons/tb";

const CreateReport = () => {
  const InisitalState = {
    type: "",
    start_date: "",
    end_date: "",
    generated_at: "",
    data: "",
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
        "http://localhost:3008/account/API/V1/common?table=report ",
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
        Add New Report <FcCustomerSupport className="input-icon" />
      </h2>
 <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Type</label>
        <div className="input-groups">
          <TypeIcon className="input-icon" />
          <input
            type="text"
            name="type"
            value={data.type}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Start_Date</label>
        <div className="input-groups">
        <MdDateRange className="input-icon" />
          <input
            type="date"
            name="start_date"
            value={data.start_date}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">End_Date</label>
        <div className="input-groups">
        <MdDateRange className="input-icon" />
          <input
            type="date"
            name="end_date"
            value={data.end_date}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Generated_At</label>
        <div className="input-groups">
        <RiAiGenerate className="input-icon" />
          <input
            type="date"
            name="generated_at"
            value={data.generated_at}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Data</label>
        <div className="input-groups">
        <MdDateRange className="input-icon" />
          <input
            type="text"
            name="data"
            value={data.data}
            onChange={handelChange}
            required
          />
        </div>
        <button type="submit" className="Submit-btn">
          Submit
        </button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon" />
            <h3>Success</h3>
            <p>Report Created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateReport;
