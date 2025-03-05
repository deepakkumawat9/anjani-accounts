import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../Component/sidebar";

const CustomerView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`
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
    <>
    <Sidebar />
    <div className="View-container-create">
      <div className="View-cancle-btn ">
        <Link to="/customer" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="name"
            value={formData?.data.name}
            disabled
          />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="email"
            name="email"
            value={formData?.data.email}
            disabled
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <TbFileDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={formData?.data.description}
            disabled
          />
        </div>
      </form>
    </div>
    </>
  );
};

export default CustomerView;
