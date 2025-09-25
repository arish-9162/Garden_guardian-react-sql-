import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {server_url} from '../utils/script.jsx'; // adjust path as needed

const UserLogin = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            const url = `${server_url}/user/login`;
            const response = await axios.post(url, data);

            const { error, message, token } = response.data;

            if (error) {
                toast.error(message);
            } else {
                reset();
                toast.success(message);

                const duration = 86400; // 1 day
                document.cookie = `userToken=${token}; path=/; max-age=${duration}`;

                setTimeout(() => {
                    navigate('/user/dashboard');
                }, 2000);
            }
        } catch (err) {
            toast.error('Login failed');
            console.error(err.message);
        }
    };

    return (
        <main>
            {/* Breadcrumb Area */}

            {/*slider*/}
            <section className="banner-section style-two">
                <div className="banner-carousel owl-carousel owl-theme">
                    <div
                        className="slide-item"
                        style={{backgroundImage: "url('/images2/main-slider/slider1.jpg')"}}
                    >
                        <div className="auto-container clearfix">
                            <div className="content-box">
                                <div className="inner-box">
                                    <div className="title">
                                        Creating an Outdoor Environment Unique & Fun
                                    </div>
                                    <h2>Extend Your Home Look For Unique Outdoor</h2>
                                    <div className="link-box">
                                        <a href="about.html" className="theme-btn btn-style-three">
                                            Read More
                                        </a>
                                        <a href="services.html" className="theme-btn btn-style-one">
                                            Our Service
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className="slide-item"
                        style={{backgroundImage: "url('/images2/main-slider/slider2.jpg')"}}
                    >
                        <div className="auto-container clearfix">
                            <div className="content-box">
                                <div className="inner-box">
                                    <div className="title">
                                        Creating an Outdoor Environment Unique & Fun
                                    </div>
                                    <h2>Creating Elegant Look For Unique Outdoor</h2>
                                    <div className="link-box">
                                        <a href="about.html" className="theme-btn btn-style-three">
                                            Read More
                                        </a>
                                        <a href="services.html" className="theme-btn btn-style-one">
                                            Our Service
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        className="slide-item"
                        style={{backgroundImage: "url('/images2/main-slider/image-6.jpg')"}}
                    >
                        <div className="auto-container clearfix">
                            <div className="content-box">
                                <div className="inner-box">
                                    <div className="title">
                                        Creating an Outdoor Environment Unique & Fun
                                    </div>
                                    <h2>Extend Your Home Look For Unique Outdoor</h2>
                                    <div className="link-box">
                                        <a href="about.html" className="theme-btn btn-style-three">
                                            Read More
                                        </a>
                                        <a href="services.html" className="theme-btn btn-style-one">
                                            Our Service
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Login Area */}
            <div className="tp-login-area pt-150 pb-150 fix">
                <div className="container">
                    <div className="row align-items-center">
                        {/* Image section */}


                        <section className="login-section">
                            <div className="auto-container">
                                <div className="row clearfix">

                                    {/* Login Column */}
                                    <div className="column col-lg-12 col-md-12 col-sm-12">
                                        <h2>Login</h2>
                                        <div className="login-form">
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="form-group">
                                                    <label> Email Address</label>
                                                    <input
                                                        type="email"
                                                        placeholder="Email"
                                                        className="form-control"
                                                        {...register('email', {required: 'Enter your email'})}
                                                    />
                                                </div>
                                                {errors.email &&
                                                    <span className="text-danger">{errors.email .message}</span>}


                                                <div className="form-group">
                                                    <label>Enter Your Password</label>
                                                    <input
                                                        type="password"
                                                        placeholder="Password"
                                                        className="form-control"
                                                        {...register('password', {required: 'Enter your password'})}
                                                    />
                                                </div>
                                                {errors.password &&
                                                    <span className="text-danger">{errors.password.message}</span>}

                                                <div
                                                    className="clearfix d-flex justify-content-between align-items-center">


                                                    <div className="form-group no-margin">
                                                        <button className="theme-btn btn-style-one" type="submit">
                                                            LOGIN
                                                        </button>
                                                    </div>
                                                </div>


                                            </form>
                                        </div>
                                    </div>


                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default UserLogin;
