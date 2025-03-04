import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const SalesView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=sale&id=${id}`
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
        <Link to="/sales" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Product Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="productName"
            value={formData?.data.productName}
            disabled
          />
        </div>
        <label className="input-lable">Quantity</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="quantity"
            value={formData?.data.quantity}
            disabled
          />
        </div>
        <label className="input-lable">Price</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="price"
            value={formData?.data.price}
            disabled
          />
        </div>
        <label className="input-lable">Total Amount</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="totalAmount"
            value={formData?.data.totalAmount}
            disabled
          />
        </div>
        <label className="input-lable">Sale date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="saledate"
            value={formData?.data.saledate}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default SalesView;
