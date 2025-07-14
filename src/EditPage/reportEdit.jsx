import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { MdDataExploration, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { useParams } from "react-router-dom";

const ReportEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    type: "",
    start_date: "",
    end_date: "",
    generated_at: "",
    data: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common/details?table=report`
      );

      if (response.data && response.data.data) {
        setFormData({
          name: response.data.data.name || "",
          email: response.data.data.email || "",
          description: response.data.data.description || "",
        });
        setOriginalData({
          name: response.data.data.name || "",
          email: response.data.data.email || "",
          description: response.data.data.description || "",
        });
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (JSON.stringify(formData) === JSON.stringify(originalData)) {
      setPopupMessage(
        "No changes were made. Please update at least one field."
      );
      setShowPopup(true);
      return;
    }
    try {
      await axios.put(
        `http://localhost:3008/account/API/V1/common?table=report&id=${id}`,
        formData
      );
      getUserDetails();
      setPopupMessage("User updation is successful.");
      setShowPopup(true);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  useEffect(() => {
    if (id) {
      getUserDetails();
    }
  }, [id]);

  return (
    <div className="View-container-create">
      <h2 className="Main-title">
        Edit Page
        <FaUserEdit className="input-icon-edit " />
      </h2>
      <form className="Main-form" onSubmit={handleSubmit}>
        <label className="input-lable">Type</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Start_Date</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">End_Date</label>
        <div className="input-groups">
        <MdDataExploration className="input-icon" />
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Generated_At</label>
        <div className="input-groups">
        <TbFileDescription className="input-icon" />
          <input
            type="date"
            name="generated_at"
            value={formData.generated_at}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Data</label>
        <div className="input-groups">
        <TbFileDescription className="input-icon" />
          <input
            type="text"
            name="data"
            value={formData.data}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="Submit-btn">
          Update
        </button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            {popupMessage.includes("successful") ? (
              <FaRegCheckCircle className="popup-icon success-icon" />
            ) : (
              <FaTimesCircle className="popup-icon error-icon" />
            )}
            <h3>
              {popupMessage.includes("successful") ? "Success" : "Notice"}
            </h3>
            <p>{popupMessage}</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportEdit;
