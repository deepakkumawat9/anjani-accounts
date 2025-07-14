import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { createCompanyProfile } from "../Api/userApi"; // ✅ centralized

const CreateCompanyProfile = ({ onUserCreated }) => {
    const initialState = {
        name: "",
        email: "",
        phone: "",
        address: "",
        website: "",
        establishedYear: "",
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
                establishedYear: parseInt(data.establishedYear),
            };

            await createCompanyProfile(payload);
            setShowPopup(true);
            setData(initialState);
            onUserCreated?.();
        } catch (error) {
            console.error("Error creating company profile:", error.message);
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
                            Add Company Profile
                        </h3>
                        <button
                            onClick={() => onUserCreated?.()}
                            className="popup-close-icon"
                        >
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
                                { label: "Email", name: "email", type: "email" },
                                { label: "Phone", name: "phone", type: "text" },
                                { label: "Address", name: "address", type: "text" },
                                { label: "Website", name: "website", type: "text" },
                                { label: "Established Year", name: "establishedYear", type: "number" },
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
                        <h3>Company Created</h3>
                        <p>Company profile has been added successfully.</p>
                        <button
                            className="popup-submit-btn"
                            onClick={() => setShowPopup(false)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default CreateCompanyProfile;
