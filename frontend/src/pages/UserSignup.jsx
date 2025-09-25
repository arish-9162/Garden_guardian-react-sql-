import React from "react";
import {useForm} from "react-hook-form";
import axios from "axios";
import {toast} from "react-toastify";
import {Link, useNavigate} from "react-router-dom";
import {server_url} from "../utils/script.jsx";

function UserSignUp() {
    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm();

    const navigate = useNavigate();
    const password = watch("password");

    const onSubmit = async (data) => {
        try {
            console.log(data);
            const formData = new FormData();
            formData.append("first_name", data.first_name);
            formData.append("last_name", data.last_name);
            formData.append("email", data.email);
            formData.append("mobile", data.mobile);
            formData.append("password", data.password);
            formData.append("confirm_password", data.confirm_password);
            formData.append("gender", data.gender);
            formData.append("city", data.city);
            formData.append("address", data.address);
            formData.append("photo", data.photo[0]); // file input is an array

            const res = await axios.post(`${server_url}/user/register`, formData);

            if (!res.data.error) {
                toast.success("Registered Successfully");
                navigate("/user-login");
            } else {
                toast.error(res.data.message || "Registration Failed");
            }
        } catch (err) {
            toast.error("Server Error");
            console.error(err);
        }
    };

    return (
        <main>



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



            <div className="breadcrumb__area breadcrumb__overlay breadcrumb__height p-relative fix"
                 data-background="/assets/img/breadcrumb/breadcrumb.jpg">
                <div className="container">
                    <div className="row">
                        <div className="col-xxl-12">
                            <div className="breadcrumb__content z-index text-center">
                                <div className="breadcrumb__section-title-box">
                                    <h3 className="breadcrumb__title">Sign Up</h3>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="tp-sign-up-area pt-50 pb-50">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xl-9">
                            <div className="tp-sign-up-wrapper">
                                <div className="tp-contact-wrap">
                                    <h4 className="tp-section-title mb-25">Create Your Account</h4>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="row gx-30">
                                            {/** Use a common style if needed */}
                                            <div className="col-12 form-group">
                                                <input {...register("first_name", {required: "Please enter your first name"})}
                                                       placeholder="Enter First Name"
                                                       style={inputStyle}/>
                                                {errors.first_name &&
                                                    <p className="text-danger">{errors.first_name.message}</p>}
                                            </div>

                                            <div className="col-12 form-group">
                                                <input {...register("last_name", {required: "Please enter your last name"})}
                                                       placeholder="Enter Last Name"
                                                       style={inputStyle}/>
                                                {errors.last_name &&
                                                    <p className="text-danger">{errors.last_name.message}</p>}
                                            </div>

                                            <div className="col-md-12 form-group">
                                                <input {...register("email", {
                                                    required: "Enter your email",
                                                    pattern: {
                                                        value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                                                        message: "Email is not valid",
                                                    },
                                                })}
                                                       placeholder="Enter Email"
                                                       style={inputStyle}/>
                                                {errors.email && <p className="text-danger">{errors.email.message}</p>}
                                            </div>

                                            <div className="col-12 form-group">
                                                <input {...register("mobile", {
                                                    required: "Please enter your mobile",
                                                    pattern: {
                                                        value: /^[0-9]{10}$/,
                                                        message: "Enter a valid 10-digit mobile number",
                                                    },
                                                })}
                                                       placeholder="Enter Mobile"
                                                       style={inputStyle}/>
                                                {errors.mobile &&
                                                    <p className="text-danger">{errors.mobile.message}</p>}
                                            </div>

                                            <div className="col-md-12 form-group">
                                                <input type="password" {...register("password", {
                                                    required: "Enter your password",
                                                    minLength: {value: 6, message: "Minimum 6 characters required"},
                                                })}
                                                       placeholder="Enter Password"
                                                       style={inputStyle}/>
                                                {errors.password &&
                                                    <p className="text-danger">{errors.password.message}</p>}
                                            </div>

                                            <div className="col-md-12 form-group">
                                                <input type="password" {...register("confirm_password", {
                                                    required: "Enter confirm password",
                                                    validate: value => value === password || "Passwords do not match",
                                                })}
                                                       placeholder="Enter Confirm Password"
                                                       style={inputStyle}/>
                                                {errors.confirm_password &&
                                                    <p className="text-danger">{errors.confirm_password.message}</p>}
                                            </div>

                                            <div className="col-12 form-group">
                                                <label className="me-3">Gender</label>
                                                <input
                                                    type="radio" {...register("gender", {required: "Select your gender"})}
                                                    defaultValue="Male"
                                                />
                                                <label className="me-3">Male</label>
                                                <input
                                                    type="radio" {...register("gender", {required: "Select your gender"})}
                                                    defaultValue="Female"
                                                />
                                                <label className="form-group">Female</label>
                                                {/*<select {...register("gender", { required: "Select your gender" })}*/}
                                                {/*        style={inputStyle}*/}
                                                {/*className={"w-100"}>*/}
                                                {/*    <option value="">Select Gender</option>*/}
                                                {/*    <option value="male">Male</option>*/}
                                                {/*    <option value="female">Female</option>*/}
                                                {/*</select>*/}
                                                {errors.gender &&
                                                    <p className="text-danger">{errors.gender.message}</p>}
                                            </div>

                                            <div className="col-12 form-group">
                                                <input type="file" {...register("photo", {required: "Upload a photo"})}
                                                       style={inputStyle}/>
                                                {errors.photo && <p className="text-danger">{errors.photo.message}</p>}
                                            </div>
                                            <div className="col-12 form-group">
                                                <div className="tp-contact-input-box p-relative">
                                                    <input
                                                        type="text"
                                                        {...register("city", {required: "Please enter your city"})}
                                                        placeholder="Enter Your City"
                                                        style={inputStyle}
                                                    />

                                                    {errors.city &&
                                                        <p className="text-danger">{errors.city.message}</p>}
                                                </div>
                                            </div>

                                            <div className="col-12 form-group">
                                                <div className="tp-contact-input-box p-relative">
                                                    <input
                                                        type="text"
                                                        {...register("address", {required: "Please enter your address"})}
                                                        placeholder="Enter your Address"
                                                        style={inputStyle}
                                                    />

                                                    {errors.address &&
                                                        <p className="text-danger">{errors.address.message}</p>}
                                                </div>
                                            </div>
                                            <div className="form-group no-margin">
                                                <button className="theme-btn btn-style-one" type="submit">
                                                    SIGNIN
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

// Reusable input style
const inputStyle = {
    border: '1px solid #ced4da',
    borderRadius: '4px',
    padding: '10px',
    fontSize: '16px',
    width: '100%',
};

export default UserSignUp;
