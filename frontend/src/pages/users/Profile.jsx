import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {getCookie, server_url} from "../../utils/script.jsx";
import Style from "../../utils/Card.module.css";
const Profile = () => {
    const [user, setUser] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile: '',
        city: '',
        address: '',
        gender: '',
        id: '',
        photo: '',
    });

    const [editable, setEditable] = useState(false);
    const [photoFile, setPhotoFile] = useState(null);
    const [_id,setid]=useState("");
    useEffect(() => {
        fillData();
    }, []);

    const fillData = async () => {
        try {
            const token = getCookie('userToken');
            let url=`${server_url}/user/showProfile`
            const res = await axios.get(url,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const record = res.data.records[0];
            setid(res.data.records[0].id);
            setUser(record);
        } catch (err) {
            toast.error('Failed to fetch profile data.');
        }
    };

    const handleEdit = () => {
        toast.success('Fields changed to Editable');
        setEditable(true);
    };

    const handleChange = (e) => {
        setUser(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFileChange = (e) => {
        setPhotoFile(e.target.files[0]);
    };

    const updateProfile = async () => {
        try {
            const token = getCookie('userToken');
            if (photoFile) {
                const formData = new FormData();
                formData.append('first_name', user.first_name);
                formData.append('last_name', user.last_name);
                formData.append('mobile', user.mobile);
                formData.append('address', user.address);
                formData.append('city', user.city);
                formData.append('gender', user.gender);
                formData.append('photo', photoFile);

                const res = await axios.put(`${server_url}/user/updateProfile/${_id}`, formData,{
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                toast.success(res.data.message);
                setEditable(false);
                setPhotoFile(null);
                fillData();
            } else {
                const { first_name, last_name, mobile, city, address, gender } = user;
                const res = await axios.put(`${server_url}/user/update_profile/${_id}`, {
                    first_name,
                        last_name,
                        mobile,
                        city,
                        address,
                        gender,
                }
            ,{
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                toast.success(res.data.message);
                setEditable(false);
                fillData();
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Update failed.');
        }
    };

    return (

        <>
            <section
                className="page-title"
                style={{backgroundImage: "url(/images2/background/7.jpg)", height: "400px"}}
            >
                <div className="auto-container">
                    <h1 className={"mb-4"}></h1>
                    <ul className="bread-crumb clearfix">

                    </ul>
                </div>
            </section>


            <div className="page-inner container">
                <div className={`profile-container card ${Style.card}`}
                     style={{
                         backgroundColor: '#ffffff',
                         padding: '30px',
                         margin: '50px auto',
                         maxWidth: '900px',
                         borderRadius: '12px',
                         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                         marginBottom: '200px'
                     }}
                >
                    <h2 className="text-center " style={{color: 'green'}}>User Profile Page</h2>
                    <hr/>
                    <div className="profile-photo text-center">
                        <img src={server_url + user.photo} crossOrigin="anonymous" alt="Profile" id="profileImage"
                             style={{width: 150, height: 150, borderRadius: '50%'}}/>
                    </div>
                    <form

                    >
                        <div className="row g-3">
                            {editable && (
                                <div className="mt-3 col-md-12 border border-dark">
                                    <input type="file" className="form-control" onChange={handleFileChange}/>
                                </div>
                            )}
                            <div className="col-md-6 mt-3">
                                <label className="form-label">First Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="first_name"
                                    value={user.first_name}
                                    onChange={handleChange}
                                    readOnly={!editable}
                                />
                            </div>
                            <div className="col-md-6 mt-3">
                                <label className="form-label">Last Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="last_name"
                                    value={user.last_name}
                                    onChange={handleChange}
                                    readOnly={!editable}
                                />
                            </div>
                            <div className="col-md-6 mt-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={user.email}
                                    readOnly
                                />
                            </div>
                            <div className="col-md-6 mt-3">
                                <label className="form-label">Gender</label>
                                <select
                                    className="w-100"
                                    name="gender"
                                    value={user.gender}
                                    onChange={handleChange}
                                    disabled={!editable}
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            <div className="col-md-6 mt-3">
                                <label className="form-label">Mobile</label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    name="mobile"
                                    value={user.mobile}
                                    onChange={handleChange}
                                    readOnly={!editable}
                                />
                            </div>
                            <div className="col-md-6 mt-3">
                                <label className="form-label">City</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="city"
                                    value={user.city}
                                    onChange={handleChange}
                                    readOnly={!editable}
                                />
                            </div>
                            <div className="col-md-12 mt-3">
                                <label className="form-label">Address</label>
                                <textarea
                                    className="form-control"
                                    name="address"
                                    value={user.address}
                                    onChange={handleChange}
                                    rows="3"
                                    readOnly={!editable}
                                ></textarea>
                            </div>
                        </div>
                        <button type="button" className="btn btn-danger w-50 mt-3 offset-md-3"
                                style={{borderRadius: '50px', height: '45px'}} onClick={handleEdit}>Edit
                        </button>
                        <button type="button" className="btn btn-success w-50 mt-3 offset-md-3"
                                style={{borderRadius: '50px', height: '45px'}} onClick={updateProfile}>Save Changes
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Profile;