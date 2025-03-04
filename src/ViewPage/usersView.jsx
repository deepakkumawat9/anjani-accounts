import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiUser } from "react-icons/bi";
import {  FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import {  MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const UsersView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=user&id=${id}`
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
        <Link to="/users" className="cancle-btn">
          <IoIosCloseCircleOutline />
        </Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input type="email" name="email" value={formData?.data.email} disabled />
        </div>
        <label className="input-lable">User Name</label>
        <div className="input-groups">
          <BiUser className="input-icon" />
          <input type="text" name="username" value={formData?.data.username} disabled />
        </div>
      </form>
    </div>
  );
};

export default UsersView;
