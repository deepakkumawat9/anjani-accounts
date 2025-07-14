import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const PaymentView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=payment&id=${id}`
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
        <Link to="/payment" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Payment_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="payment_date"
            value={formData?.data.payment_date}
            disabled
          />
        </div>
        <label className="input-lable">Payment_Amount</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="payment_amount"
            value={formData?.data.payment_amount}
            disabled
          />
        </div>
        <label className="input-lable">Payment_Method</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="payment_method"
            value={formData?.data.payment_method}
            disabled
          />
        </div>
        <label className="input-lable">Invoice_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="invoice_id"
            value={formData?.data.invoice_id}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default PaymentView;
