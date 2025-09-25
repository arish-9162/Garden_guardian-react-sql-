import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { Link } from 'react-router-dom';

const Footer = () => {
    const clientLogos = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
    return (
        <>
            {/* Contact Area Start */}

            <section className="clients-section">
                <div className="auto-container">
                    {/* Sponsors Carousel */}
                    <ul className="sponsors-carousel owl-carousel owl-theme">
                        {clientLogos.map((num, index) => (
                            <li className="slide-item" key={index}>

                                <figure className="image-box">
                                    <a href="#">
                                        <img src={`/images2/clients/${num}.png`} alt={`Client ${num}`}/>
                                    </a>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>


            {/*<div className="container-fluid">*/}
                <footer className="main-footer style-two">
                    <div className="auto-container">

                        <div className="widgets-section bg-dark">
                            <div className="row">

                                <div className="big-column col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                    <div className="row">

                                        <div className="footer-column col-xl-7 col-lg-6 col-md-6 col-sm-12">
                                            <div className="footer-widget about-widget">
                                                <div className="footer-logo">
                                                    <figure className="image"><a href="index-2.html"><img
                                                        src="/images2/footer-logo-2.png" alt=""/></a></figure>
                                                </div>
                                                <div className="widget-content">
                                                    <div className="text">Greenery is company is made up of a group of
                                                        highly skilled gardening, landscaping professionals and who pays
                                                        a
                                                        lot of attention to small details. In the 30+ years of
                                                        experience
                                                        our staff keep your property looking and functioning
                                                        beautifully.
                                                    </div>
                                                    <ul className="social-links">
                                                        <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                                        <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                                        <li><a href="#"><i className="fab fa-google-plus-g"></i></a>
                                                        </li>
                                                        <li><a href="#"><i className="fab fa-pinterest"></i></a></li>
                                                        <li><a href="#"><i className="fab fa-dribbble"></i></a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="footer-column col-xl-5 col-lg-6 col-md-6 col-sm-12">
                                            <div className="footer-widget links-widget">
                                                <h4 className="widget-title">Our Services</h4>
                                                <div className="widget-content">
                                                    <ul className="list clearfix">
                                                        <li><a href="#">Spring & Fall Cleanup</a></li>
                                                        <li><a href="#">Snow & Ice Removal</a></li>
                                                        <li><a href="#">Lawn & Garden Care</a></li>
                                                        <li><a href="#">Irrigation & Drainage</a></li>
                                                        <li><a href="#">Stone and Hardscaping</a></li>
                                                        <li><a href="#">Planting and Removal</a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div className="big-column col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                    <div className="row clearfix">
                                        <div className="footer-column col-xl-7 col-lg-6 col-md-6 col-sm-12">

                                            <div className="footer-widget popular-posts">
                                                <h4 className="widget-title">Latest News</h4>

                                                <div className="widget-content">
                                                    <div className="post">
                                                        <div className="thumb"><a href="blog-detail.html"><img
                                                            src="/images2/resource/post-thumb-1.jpg" alt=""/></a></div>
                                                        <h4><a href="blog-detail.html">Landscaping Adds Value to Your
                                                            Property</a></h4>
                                                        <span className="date">JAN 03, 2018</span>
                                                    </div>

                                                    <div className="post">
                                                        <div className="thumb"><a href="blog-detail.html"><img
                                                            src="/images2/resource/post-thumb-2.jpg" alt=""/></a></div>
                                                        <h4><a href="blog-detail.html">3 Reasons to Build A Backyard
                                                            Fire
                                                            Pit</a></h4>
                                                        <span className="date">JAN 03, 2018</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="footer-column col-xl-5 col-lg-6 col-md-6 col-sm-12">
                                            <div className="footer-widget quick-widget">
                                                <h4 className="widget-title">Quick Link</h4>
                                                <div className="widget-content">
                                                    <ul className="list clearfix">
                                                        <li><a href="#">About Us</a></li>
                                                        <li><a href="#">Services</a></li>
                                                        <li><a href="#">Privacy policy</a></li>
                                                        <li><a href="#">Terms & condition</a></li>
                                                        <li><a href="#">Contact Us</a></li>
                                                        <li><a href="#">FAQ’s</a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="footer-bottom">
                        <div className="auto-container">

                            <div className="scroll-to-top scroll-to-target" data-target="html"><span
                                className="fa fa-angle-up"></span></div>
                            <div className="copyright-text">Copyright © 2019 Greenery. All Rights Reserved. Created with
                                by <a href="#">Yogsthemes</a></div>
                        </div>
                    </div>
                </footer>
            {/*</div>*/}
        </>
    );
};

export default Footer;
