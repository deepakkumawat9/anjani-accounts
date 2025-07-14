import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBalanceScale, FaStreetView } from "react-icons/fa";
import { FiType } from "react-icons/fi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const AuditTrailView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=auditTrail&id=${id}`
      );
      console.log(response.data, "Fetched User by ID");
      setFormData(response.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    if (id) {
      getById(id);
    }
  }, [id]);

  return (
    <div className="View-container-create">
      <div className="View-cancle-btn ">
        <Link to="/auditTrail" className="cancle-btn">
          <IoIosCloseCircleOutline />
        </Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Action</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input type="text" name="action" value={formData?.data.action} disabled />
        </div>
        <label className="input-lable">Resource_Type</label>
        <div className="input-groups">
          <FiType className="input-icon" />
          <input type="text" name="type" value={formData?.data.resource_type} disabled />
        </div>
        <label className="input-lable">User_Id</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="user_id"
            value={formData?.data.user_id}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default AuditTrailView;
