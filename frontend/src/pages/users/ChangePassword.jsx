import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { server_url, getCookie } from "../../utils/script.jsx";

const ChangePassword = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset
    } = useForm();
    const navigate = useNavigate();
    const token = getCookie('userToken');
    const newPassword = watch('new_password');

    const onSubmit = async (data) => {
        const { old_password, new_password } = data;

        if (old_password === new_password) {
            toast.error("Old and New Password Cannot Be Same");
            return;
        }

        try {
            const res = await axios.put(
                `${server_url}/user/changePassword`,
                {
                    password: old_password,
                    new_password
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if(res.data.error)
            {
                toast.error(res.data.message);

            }
            else {
                toast.success(res.data.message);
            }
            reset();
            // navigate('/user/dashboard'); // Uncomment if redirection is needed after change
        } catch (err) {
            toast.error(err.response?.data?.message || 'An error occurred');
        }
    };

    const inputStyle = {
        border: '2px solid green',
        padding: '10px',
        borderRadius: '5px',
        width: '100%',
        boxSizing: 'border-box'
    };

    const errorStyle = {
        color: 'red',
        fontSize: '14px',
        marginTop: '5px'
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
            <div className="container-fluid mt-4 mb-4">
                <div
                    className="card col-md-6 mx-auto"
                    style={{
                        border: '2px solid green',
                        borderRadius: '10px',
                        padding: '20px',
                        boxShadow: '0 0 10px rgba(0, 128, 0, 0.2)'
                    }}
                >
                    <h4 className="text-center" style={{color: 'green'}}>Change Password</h4>
                    <hr/>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label htmlFor="old_password">Enter Old Password</label>
                            <input
                                type="password"
                                id="old_password"
                                style={inputStyle}
                                placeholder="Enter your old password"
                                {...register('old_password', {required: 'Old Password is required'})}
                            />
                            {errors.old_password && <p style={errorStyle}>{errors.old_password.message}</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="new_password">Enter New Password</label>
                            <input
                                type="password"
                                id="new_password"
                                style={inputStyle}
                                placeholder="Enter your new password"
                                {...register('new_password', {required: 'New Password is required'})}
                            />
                            {errors.new_password && <p style={errorStyle}>{errors.new_password.message}</p>}
                        </div>
                        <div className="mb-3">
                            <label htmlFor="confirm_password">Enter Confirm Password</label>
                            <input
                                type="password"
                                id="confirm_password"
                                style={inputStyle}
                                placeholder="Enter your confirm password"
                                {...register('confirm_password', {
                                    required: 'Confirm Password is required',
                                    validate: (value) =>
                                        value === newPassword || 'Passwords do not match'
                                })}
                            />
                            {errors.confirm_password && <p style={errorStyle}>{errors.confirm_password.message}</p>}
                        </div>
                        <button
                            type="submit"
                            className="btn w-50 rounded-5 d-block mx-auto mt-3"
                            style={{
                                backgroundColor: 'green',
                                color: 'white',
                                fontWeight: 'bold',
                                padding: '10px 0',
                                border: 'none'
                            }}
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ChangePassword;
