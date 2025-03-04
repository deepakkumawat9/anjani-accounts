import axios from 'axios';
import React, { useState } from 'react'
import { BiCategory } from 'react-icons/bi';
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from 'react-icons/fa';
import { GiCalendarHalfYear } from 'react-icons/gi';
import { MdDriveFileRenameOutline, MdEmail } from 'react-icons/md';
import { TbPasswordUser } from 'react-icons/tb';

const CreateBudget = ({ onUserCreated }) => {
    const InisitalState = {
        category: "",
        amount: "",
        year: "",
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
                "http://localhost:3008/account/API/V1/common?table=budget",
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
    const handleCloseAllPopups = () => {
        setShowPopup(false);
        onUserCreated();
    };

    return (
        <>
            <div className="sale-container-create">
                <h2 className="Main-title">
                    Add New Budget <FaUser className="input-icon" />
                </h2>
                <form className="Main-form" onSubmit={handelSubmit}>
                    <label className="input-lable">Category</label>
                    <div className="input-groups">
                        <BiCategory className="input-icon" />
                        <input
                            type="text"
                            name="category"
                            value={data.category}
                            placeholder="Enter your category ..."
                            onChange={handelChange}
                            required
                        />
                    </div>
                    <label className="input-lable">Amount</label>
                    <div className="input-groups">
                        <FaSortAmountDown className="input-icon" />
                        <input
                            type="number"
                            name="amount"
                            value={data.amount}
                            placeholder="Enter your amount ..."
                            onChange={handelChange}
                            required
                        />
                    </div>
                    <label className="input-lable">Year</label>
                    <div className="input-groups">
                        <GiCalendarHalfYear className="input-icon" />
                        <input
                            type="number"
                            name="year"
                            value={data.year}
                            placeholder="Enter your year ..."
                            onChange={handelChange}
                            required
                        />
                    </div>

                    <div>
                        <button className="submit-btn">Submit</button>
                    </div>
                </form>
                {showPopup && (
                    <div className="popup-overlay">
                        <div className="popup-content">
                            <FaRegCheckCircle className="popup-icon" />
                            <h3>Success</h3>
                            <p>New Budget registration is successful.</p>
                            <button onClick={handleCloseAllPopups}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default CreateBudget