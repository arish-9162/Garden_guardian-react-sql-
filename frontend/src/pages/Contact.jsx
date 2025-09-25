import {Link} from 'react-router-dom'
import React from "react";

function Contact() {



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


            {/* Contact Section */}
            <section className="contact-section style-two">
                <div className="auto-container">
                    <div className="row">
                        {/* Map Column */}
                        <div className="map-column col-lg-7 col-md-12 col-sm-12">
                            <div className="map-outer">
                                {/* Replace this with Google Maps API or iframe */}
                                <iframe
                                    title="Our Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345094475!2d144.9537363159049!3d-37.81720974202179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5778da1208533b7!2sEnvato!5e0!3m2!1sen!2sau!4v1614124595208!5m2!1sen!2sau"
                                    width="100%"
                                    height="400"
                                    frameBorder="0"
                                    allowFullScreen=""
                                    aria-hidden="false"
                                    tabIndex="0"
                                ></iframe>
                            </div>
                        </div>

                        {/* Info Column */}
                        <div className="info-column col-lg-5 col-md-12 col-sm-12">
                            <div className="inner-column">
                                {/* Phones */}
                                <div className="contact-info-box">
                                    <div className="inner-box">
                                        <span className="icon"><i className="fas fa-mobile-alt"></i></span>
                                        <h4>Phones</h4>
                                        <ul>
                                            <li>88 867 56 453</li>
                                            <li>21 535 42 546</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Emails */}
                                <div className="contact-info-box">
                                    <div className="inner-box">
                                        <span className="icon"><i className="fas fa-envelope-open"></i></span>
                                        <h4>Emails</h4>
                                        <ul>
                                            <li><a href="mailto:info@yousite.com">info@yousite.com</a></li>
                                            <li><a href="mailto:sale@yousite.com">sale@yousite.com</a></li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="contact-info-box">
                                    <div className="inner-box">
                                        <span className="icon"><i className="fas fa-paper-plane"></i></span>
                                        <h4>Address</h4>
                                        <ul>
                                            <li>123 Ipsum Ave, Lorem City, <br/> Dolor Country, The World</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="contact-info-box follow-us">
                                    <div className="inner-box">
                                        <h4>Follow Us:</h4>
                                        <ul className="social-icon-two">
                                            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                            <li><a href="#"><i className="fab fa-google-plus-g"></i></a></li>
                                            <li><a href="#"><i className="fab fa-dribbble"></i></a></li>
                                            <li><a href="#"><i className="fab fa-pinterest-p"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="form-column col-lg-12 col-md-12 col-sm-12">
                            <div className="inner-column">
                                <div className="title-box">
                                    <span className="title">How To</span>
                                    <h2>Contact Us</h2>
                                    <div className="text">Don’t Hesitate to Contact with us for any kind of
                                        information
                                    </div>
                                </div>

                                <div className="contact-form">
                                    <form method="post" action="#" id="contact-form">
                                        <div className="row">
                                            <div className="form-group col-lg-6 col-md-12">
                                                <input type="text" name="username" placeholder="Name" required/>
                                            </div>

                                            <div className="form-group col-lg-6 col-md-12">
                                                <input type="email" name="email" placeholder="Email" required/>
                                            </div>

                                            <div className="form-group col-lg-6 col-md-12">
                                                <input type="text" name="phone" placeholder="Phone" required/>
                                            </div>

                                            <div className="form-group col-lg-6 col-md-12">
                                                <input type="text" name="subject" placeholder="Subject" required/>
                                            </div>

                                            <div className="form-group col-lg-12 col-md-12">
                                                <textarea name="message" placeholder="Message" required></textarea>
                                            </div>

                                            <div className="form-group col-lg-12 col-md-12">
                                                <button className="theme-btn btn-style-one" type="submit"
                                                        name="submit-form">Send Now
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clients Section */}


            <div className="form-column col-lg-12 col-md-12 col-sm-12">
                <div className="inner-column">
                    <div className="title-box">

                        <h2>Get In Touch</h2>

                    </div>

                    <div className="contact-form">
                        <form  id="contact-form">
                            <div className="row">
                                <div className="form-group col-lg-6 col-md-12">
                                    <input
                                        type="text"
                                        name="username"
                                        placeholder="Name"


                                        required
                                    />
                                </div>

                                <div className="form-group col-lg-6 col-md-12">
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email"

                                        required
                                    />
                                </div>

                                <div className="form-group col-lg-6 col-md-12">
                                    <input
                                        type="text"
                                        name="phone"
                                        placeholder="Phone"


                                        required
                                    />
                                </div>

                                <div className="form-group col-lg-6 col-md-12">
                                    <input
                                        type="text"
                                        name="subject"
                                        placeholder="Subject"


                                        required
                                    />
                                </div>

                                <div className="form-group col-lg-12 col-md-12">
                                <textarea
                                    name="message"
                                    placeholder="Message"


                                    required
                                />
                                </div>

                                <div className="form-group col-lg-12 col-md-12">
                                    <button className="theme-btn btn-style-one" type="submit">
                                        Send Now
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Contact;