import axios from "axios";
import React, { useState } from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";
import { Link, useParams, useNavigate } from "react-router-dom";

const JournalEntryDelete = ({}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  console.log(formData, "formData");

  const handleDelete = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`
      );

      console.log(response, "response");

      if (response.status === 200) {
        console.log("Your data has been successfully deleted.");
        setFormData(response.data);
        setShowPopup(true);
      }
    } catch (error) {
      console.log("Error deleting data:", error.message);
    }
  };
  const handleClosePopup = () => {
    setShowPopup(false);

    setTimeout(() => {
      navigate("/journalEntry");
    }, 200);
  };

  return (
    <div className="delete-container">
      <div className="delete-box">
        <h4 className="delete-title">
          Confirm Delete <MdAutoDelete className="input-icon" />
        </h4>
        <p className="delete-text">
          Are you sure you want to delete this item? This action cannot be
          undone.
        </p>
        <div className="delete-buttons">
          <Link to="/journalEntry" className="btn cancel-btn">
            Cancel
          </Link>
          <button
            type="submit"
            onClick={handleDelete}
            className="delete-btn"
          >
            Yes, Delete
          </button>
        </div>
      </div>
      {showPopup && (
        <div className="delete-popup-overlay">
          <div className="delete-popup-content">
            <FaRegCheckCircle className="delete-popup-icon" />
             <h3>Successfully Deleted</h3>
            <p>User deletion was successful.</p>
            <button onClick={handleClosePopup}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalEntryDelete;
