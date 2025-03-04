import axios from 'axios'
import { TypeIcon } from 'lucide-react'
import React, { useState } from 'react'
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from 'react-icons/fa'
import { MdDateRange, MdDriveFileRenameOutline, MdEmail, MdOutlineDescription } from 'react-icons/md'
import { TbPasswordUser } from 'react-icons/tb'

const CreateLiability = ({ onUserCreated }) => {
    const InisitalState = {
        name: "",
        type: "",
        amount: "",
        due_date: "",
        description: ""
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
                "http://localhost:3008/account/API/V1/common?table=liability",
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
        <div className="sale-container-create">
            <h2 className="Main-title">
                Add New Liability <FaUser className="input-icon" />
            </h2>
            <form className="Main-form" onSubmit={handelSubmit}>
                <label className="input-lable">Name</label>
                <div className="input-groups">
                    <MdDriveFileRenameOutline className="input-icon" />
                    <input
                        type="text"
                        name="name"
                        value={data.name}
                        placeholder="Enter your name ..."
                        onChange={handelChange}
                        required
                    />
                </div>
                <label className="input-lable">Type</label>
                <div className="input-groups">
                    <TypeIcon className="input-icon" />
                    <input
                        type="text"
                        name="type"
                        value={data.type}
                        placeholder="Enter your type ..."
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
                <label className="input-lable">Due Date</label>
                <div className="input-groups">
                    <MdDateRange className="input-icon" />
                    <input
                        type="date"
                        name="due_date"
                        value={data.due_date}
                        placeholder="Enter your due Date ..."
                        onChange={handelChange}
                        required
                    />
                </div>
                <label className="input-lable">Description</label>
                <div className="input-groups">
                    <MdOutlineDescription className="input-icon" />
                    <input
                        type="text"
                        name="description"
                        value={data.description}
                        placeholder="Enter your description ..."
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
                        <p>User registration is successful.</p>
                        <button onClick={handleCloseAllPopups}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CreateLiability