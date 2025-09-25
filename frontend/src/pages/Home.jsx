import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import {useState,useEffect} from "react";
import axios from 'axios';
import {server_url,getCookie} from "../utils/script.jsx";
import {useNavigate} from "react-router-dom";

function Home() {








    const [categories, setCategories] = useState([]);
    const navigate=useNavigate();

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${server_url}/fetchcategories`);
            console.log(res.data);
            setCategories(res.data.records || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };
    async function fetchPlants(id)
    {
        navigate("/fetchplants/"+id);
    }
    return (
        <>
            {/*slider*/}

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

            <section className="products-section">
                <div className="auto-container">
                    <div className="sec-title text-center">
                        <span className="title">Greenery Garden Store</span>
                        <h2> Categories</h2>
                        <div className="separator">
                            <span className="icon fab fa-pagelines"></span>
                        </div>
                    </div>
                </div>

                {/* Cards */}
                <div className="row justify-content-center" id="category">
                    {categories.map((x) => (
                        <div className="col-md-4 mb-4 d-flex justify-content-center" key={x.id}>
                            <div className="card h-100 shadow-sm" style={{width: "85%"}}>
                                <img
                                    src={server_url + x.photo}
                                    className="card-img-top"
                                    alt={x.name}
                                    style={{height: "300px", objectFit: "cover"}}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{x.name}</h5>
                                    <p className="card-text text-muted mb-2">
                                        Created on: {x.createdAt.split("T")[0]}
                                    </p>
                                    <button
                                        className="btn btn-outline-success mt-auto"
                                        onClick={() => fetchPlants(x.id)}
                                    >
                                        View Plants
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>


            {/* */}


            <section className="about-section">
                <div className="auto-container">
                    <div className="row">
                        <div className="content-column col-lg-6 col-md-12 col-sm-12">
                            <div className="inner-column">
                                <div className="title-box">
                                    <h3>Welcome to <span>Greenery</span> Landscaping Company</h3>
                                </div>
                                <div className="text">
                                    <p>We provide ongoing property maintenance which includes lawn mowing,
                                        fertilizing,
                                        spring and fall cleanups, de-thatching, aerating, seeding, mulching,
                                        edging,
                                        herbicide application, plant health care, snow plowing, pruning, and
                                        tree care
                                        and removal.</p>
                                    <p> We also provide the design and installation of many landscape
                                        construction
                                        projects including walkways, steps, retaining walls, patios, veneer
                                        stone,planting, trans-planting, drainage systems, lawn renovation and
                                        installation, paver driveways, cobblestone edging, and excavation.</p>
                                </div>
                            </div>
                        </div>
                        <div className="image-column col-lg-6 col-md-12 col-sm-12">
                            <div className="inner-column">
                                <figure className="image wow fadeInUp"><img src="/images2/resource/image-1.jpg"
                                                                            alt=""/>
                                </figure>
                                <figure className="image-2 wow fadeInDown"><img
                                    src="/images2/resource/image-2.jpg"
                                    alt=""/></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*nxt*/}
            <section
                className="call-to-action-three"
                style={{backgroundImage: 'url(/images2/background/6.jpg)'}}
            >
                <div className="auto-container">
                    <h2>For more information on Our Features</h2>
                    <ul className="contact-info">
                        <li>
                            Call on. <a href="tel:18009994789">(1 - 800 - 9994 - 789)</a>
                        </li>
                        <li>or</li>
                        <li>
                            Email: <a href="mailto:support@greenery.com">support@greenery.com</a>
                        </li>
                    </ul>
                    <div className="btn-box">
                        <a href="/contact" className="theme-btn btn-style-one">
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>


            {/*nxt*/}
            (
            <section className="fluid-section-one">
                <div className="outer-container clearfix">
                    {/* Form Column */}
                    <div className="form-column clearfix">
                        <div className="inner-column">
                            <div className="sec-title text-center">
                                <span className="title">Free Consultation</span>
                                <h2>Get a Call Back</h2>
                                <div className="separator">
                                    <span className="icon fab fa-pagelines"></span>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="contact-form">
                                <form>
                                    <div className="row">
                                        <div className="form-group col-lg-12 col-md-12">
                                            <input type="text" name="username" placeholder="Your Name"
                                                   required/>
                                        </div>

                                        <div className="form-group col-lg-12 col-md-12">
                                            <input type="email" name="email" placeholder="Your Email" required/>
                                        </div>

                                        <div className="form-group col-lg-12 col-md-12">
                                            <input type="text" name="subject" placeholder="Subject" required/>
                                        </div>

                                        <div className="form-group col-lg-12 col-md-12">
                                            <input type="text" name="phone" placeholder="Phone" required/>
                                        </div>

                                        <div className="form-group col-lg-12 col-md-12">
                                            <textarea name="message" placeholder="Message"></textarea>
                                        </div>

                                        <div className="form-group col-lg-12 col-md-12 text-center">
                                            <button className="theme-btn btn-style-one" type="submit"
                                                    name="submit-form">
                                                Submit
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Video Column */}
                    <div
                        className="video-column"
                        style={{backgroundImage: 'url(/images2/resource/image-6.jpg)'}}
                    >
                        <div className="inner-column">
                            <div className="content">
                                <div className="inner">
                                    {/* Video Box */}
                                    <div className="video-link-box">
                                        <a
                                            href="https://www.youtube.com/watch?v=kxPCFljwJws"
                                            className="lightbox-image play-box"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                    <span className="icon-outer">
                      <span className="icon flaticon-play-arrow">
                        <i className="ripple"></i>
                      </span>
                    </span>
                                        </a>
                                    </div>
                                    <h2>We are Greenery</h2>
                                    <div className="text">Perfect Fit for Your Garden!</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home;