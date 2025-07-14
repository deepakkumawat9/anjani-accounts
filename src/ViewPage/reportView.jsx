import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDataExploration, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { Link, useParams } from "react-router-dom";

const ReportView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=report&id=${id}`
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
        <Link to="/report" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form" >
        <label className="input-lable">Type</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="type"
            value={formData?.data.type}
            disabled
          />
        </div>
        <label className="input-lable">Start_Date</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="date"
            name="start_date"
            value={formData?.data.start_date}
            disabled

          />
        </div>
        <label className="input-lable">End_Date</label>
        <div className="input-groups">
        <MdDataExploration className="input-icon" />
          <input
            type="date"
            name="end_date"
            value={formData?.data.end_date}
            disabled

          />
        </div>
        <label className="input-lable">Generated_At</label>
        <div className="input-groups">
        <TbFileDescription className="input-icon" />
          <input
            type="date"
            name="generated_at"
            value={formData?.data.generated_at}
            disabled

          />
        </div>
        <label className="input-lable">Data</label>
        <div className="input-groups">
        <TbFileDescription className="input-icon" />
          <input
            type="text"
            name="data"
            value={formData?.data.data}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default ReportView;
