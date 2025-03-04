import axios from 'axios'
import React, { useState } from 'react'
import { CgWebsite } from 'react-icons/cg'
import { FaAddressBook, FaRegCheckCircle, FaUser } from 'react-icons/fa'
import { GiCalendarHalfYear } from 'react-icons/gi'
import { GoNumber } from 'react-icons/go'
import { MdDriveFileRenameOutline, MdEmail } from 'react-icons/md'
import { TbPasswordUser } from 'react-icons/tb'

const CreateCompanyProfile = ({onUserCreated}) => {
    const InitialState = {
        name: "",
        email:"",
        phone:"",
        address:"",
        website:"",
        establishedYear:"",
    }

    const [data, setData] = useState(InitialState)
    console.log(data, "data1")
    const [showPopup, setShowPopup] = useState(false)

    const handelChange = (event) => {
        const { name, value } = event.target
        setData({
            ...data , [name]:value
        })
    }

    const handelSubmit = async() => {
        try {
            const response = await axios.post("http://localhost:3008/account/API/V1/common?table=companyProfile", data)
            console.log(response, "response1")
            if(response.status === 201){
                setData(response.data)
            }
        } catch (error) {
            console.log(error.message)
        }
        }

    const handleCloseAllPopups = () => {
        setShowPopup(false)
        onUserCreated()
    }




  return (
    <>
     <div className="sale-container-create">
                    <h2 className="Main-title">
                        Add New Company Profile <FaUser className="input-icon" />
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
                        <label className="input-lable">Email</label>
                        <div className="input-groups">
                            <MdEmail className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                placeholder="Enter your email ..."
                                onChange={handelChange}
                                required
                            />
                        </div>
                        <label className="input-lable">Phone Number</label>
                        <div className="input-groups">
                            <GoNumber className="input-icon" />
                            <input
                                type="number"
                                name="phone"
                                value={data.phone}
                                placeholder="Enter your phone number ..."
                                onChange={handelChange}
                                required
                            />
                        </div>
                        <label className="input-lable">Address</label>
                        <div className="input-groups">
                            <FaAddressBook className="input-icon" />
                            <input
                                type="text"
                                name="address"
                                value={data.address}
                                placeholder="Enter your address ..."
                                onChange={handelChange}
                                required
                            />
                        </div>
                        <label className="input-lable">Website</label>
                        <div className="input-groups">
                            <CgWebsite className="input-icon" />
                            <input
                                type="text"
                                name="website"
                                value={data.website}
                                placeholder="Enter your website ..."
                                onChange={handelChange}
                                required
                            />
                        </div>
                        <label className="input-lable">Established Year</label>
                        <div className="input-groups">
                            <GiCalendarHalfYear className="input-icon" />
                            <input
                                type="text"
                                name="establishedYear"
                                value={data.establishedYear}
                                placeholder="Enter your established year..."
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
                                <p>New Company Profile registration is successful.</p>
                                <button onClick={handleCloseAllPopups}>Close</button>
                            </div>
                        </div>
                    )}
                </div>
    </>
  )
}

export default CreateCompanyProfile