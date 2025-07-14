import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { createLiability } from "../Api/userApi"; // ✅ centralized API

const CreateLiability = ({ onUserCreated }) => {
    const initialState = {
        name: "",
        type: "",
        amount: "",
        due_date: "",
        description: "",
    };

    const [data, setData] = useState(initialState);
    const [showPopup, setShowPopup] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData({ ...data, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...data,
                amount: parseFloat(data.amount),
            };

            await createLiability(payload);
            setShowPopup(true);
            setData(initialState);
            onUserCreated?.();
        } catch (error) {
            console.error("Error creating liability:", error.message);
        }
    };

    return (
        <>
            <div className="popup-overlay-create" onClick={() => onUserCreated?.()}>
                <div
                    className="popup-content-box"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        backgroundColor: "#f3f3f3",
                        padding: "0",
                        maxWidth: "900px",
                        width: "100%",
                        borderRadius: "10px",
                        overflow: "hidden",
                        position: "relative",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            background: "#fff",
                            padding: "15px 20px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <h3 style={{ margin: 0 }}>
                            <FaPlus style={{ marginRight: "8px" }} />
                            Add New Liability
                        </h3>
                        <button onClick={() => onUserCreated?.()} className="popup-close-icon">
                            <CiCircleRemove />
                        </button>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="popup-form"
                        style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
                    >
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: "20px",
                            }}
                        >
                            {[
                                { label: "Name", name: "name", type: "text" },
                                { label: "Type", name: "type", type: "text" },
                                { label: "Amount", name: "amount", type: "number" },
                                { label: "Due Date", name: "due_date", type: "date" },
                                { label: "Description", name: "description", type: "text" },
                            ].map(({ label, name, type }) => (
                                <div key={name}>
                                    <label>{label}</label>
                                    <input
                                        type={type}
                                        name={name}
                                        value={data[name]}
                                        onChange={handleChange}
                                        placeholder={`Enter ${label}`}
                                        required
                                        style={{
                                            padding: "10px",
                                            width: "100%",
                                            borderRadius: "6px",
                                            border: "1px solid #ccc",
                                            marginTop: "5px",
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                        <button className="popup-submit-btn" style={{ marginTop: "30px" }}>
                            Submit
                        </button>
                    </form>
                </div>
            </div>

            {showPopup && (
                <div className="popup-overlay-create">
                    <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
                        <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
                        <h3>Liability Created</h3>
                        <p>Liability has been added successfully.</p>
                        <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default CreateLiability;
