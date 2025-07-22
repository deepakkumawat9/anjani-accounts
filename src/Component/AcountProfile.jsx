import React, { useEffect, useState } from "react";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import "../Pages/login.css";
import "../Pages/style.css";
import {
    FaUser, FaBuilding, FaEnvelope, FaMapMarkerAlt,
    FaPhone, FaGlobe, FaLocationArrow, FaFileInvoice
} from "react-icons/fa";
import { getCompanyProfile } from "../Api/userApi";

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getCompanyProfile();
                if (data?.full_name) {
                    setProfile(data);
                } else {
                    alert("Failed to fetch profile");
                }
            } catch (err) {
                console.error("Profile fetch error:", err);
                alert("Failed to fetch profile");
            }
        };
        fetchProfile();
    }, []);

    return (
        <>
            <Navbar />
            <Sidebar />
            <div className="main-container">
                <div className="profile-card">
                    <h2 className="profile-heading">Company Profile</h2>
                    {profile ? (
                        <div className="profile-grid">
                            <div><label><FaUser /> Full Name</label><p>{profile.full_name}</p></div>
                            <div><label><FaBuilding /> Company</label><p>{profile.company_name}</p></div>
                            <div><label><FaEnvelope /> Email</label><p>{profile.email}</p></div>
                            <div><label><FaPhone /> Phone</label><p>{profile.mobile_number}</p></div>
                            <div><label><FaMapMarkerAlt /> Address</label><p>{profile.address}</p></div>
                            <div><label><FaLocationArrow /> City</label><p>{profile.city}</p></div>
                            <div><label><FaGlobe /> Country</label><p>{profile.country}</p></div>
                            <div><label>State</label><p>{profile.state}</p></div>
                            <div><label>Pin Code</label><p>{profile.pin_code}</p></div>
                            <div><label><FaFileInvoice /> GST Number</label><p>{profile.gst_number}</p></div>
                        </div>
                    ) : (
                        <p className="loading">Loading profile...</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default ProfilePage;
