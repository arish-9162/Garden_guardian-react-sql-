import {Link} from "react-router-dom";
import React from "react";
import '@fortawesome/fontawesome-free/css/all.min.css';

function About()
{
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


            {/* About Section Two */}
            <section className="about-section-two">
                <div className="auto-container">
                    <div className="row">
                        <div className="content-column col-lg-7 col-md-12 col-sm-12 order-2">
                            <div className="inner-column">
                                <div className="sec-title">
                                    <span className="title">Best Residentail and Commercial Services</span>
                                    <h2>35 Years of quality service in landscapping</h2>
                                </div>
                                <div className="text">
                                    <p>To have your lawn look its best, trust Landscaping & Garening, Inc. to get the
                                        job done right. We take a great deal of pride in the quality of our work. we
                                        understand what complete customer satisfaction means.</p>
                                    <p>We provide ongoing property maintenance which includes lawn mowing, fertilizing,
                                        spring and fall cleanups, de-thatching, aerating, seeding, mulching, edging,
                                        herbicide application, plant health care, snow plowing, pruning, and tree care
                                        and removal.</p>
                                </div>

                                <div className="row">
                                    <div className="about-block col-lg-6 col-md-6 col-sm-12">
                                        <div className="inner">
                                            <span className="icon far fa-hand-point-right"></span>
                                            <h4>Tranined Staff</h4>
                                            <div className="text">We provide quality service for you</div>
                                        </div>
                                    </div>

                                    <div className="about-block col-lg-6 col-md-6 col-sm-12">
                                        <div className="inner">
                                            <span className="icon far fa-hand-point-right"></span>
                                            <h4>We Deliver Our Best</h4>
                                            <div className="text">We provide quality service for you</div>
                                        </div>
                                    </div>

                                    <div className="about-block col-lg-6 col-md-6 col-sm-12">
                                        <div className="inner">
                                            <span className="icon far fa-hand-point-right"></span>
                                            <h4>We Provide Quality Work</h4>
                                            <div className="text">We provide quality service for you</div>
                                        </div>
                                    </div>

                                    <div className="about-block col-lg-6 col-md-6 col-sm-12">
                                        <div className="inner">
                                            <span className="icon far fa-hand-point-right"></span>
                                            <h4>Best Price</h4>
                                            <div className="text">We provide quality service for you</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="image-column col-lg-5 col-md-12 col-sm-12">
                            <div className="image-box">
                                <figure className="image wow fadeIn"><img src="/images2/resource/image-7.jpg" alt=""/>
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call To Action */}
            <section className="call-to-action alternate wow fadeInUp">
                <div className="auto-container">
                    <div className="outer-box" style={{backgroundImage: 'url(/images2/background/1.jpg)'}}>
                        <h2>Get a Quote for Your Next Gardener Services</h2>
                        <div className="text">An affordable, quality gardening service that you can request online.
                        </div>
                        <div className="btn-box"><a href="contact.html" className="theme-btn btn-style-one">Order
                            Now</a></div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-choose-us">
                <div className="outer-container clearfix">
                    <div className="features-column">
                        <div className="inner-column">
                            <div className="sec-title">
                                <span className="title">Our Assessment</span>
                                <h2>Why Choose Us</h2>
                                <div className="separator">
                                    <span className="icon fas fa-seedling"></span> {/* Replaced fab fa-pagelines */}
                                </div>
                                <div className="text">
                                    We have a range of water specialists who can help you along the way. Whether you
                                    want a massive fountain or just a small water feature, we can design the right
                                    solution for you.
                                </div>
                            </div>

                            <div className="row">
                                <div className="feature-block col-lg-6 col-md-6 col-sm-12 wow fadeIn">
                                    <div className="inner-box">
                                        <div className="icon">
                                            <span className="fas fa-trash-alt"></span> {/* Rubbish Removal */}
                                        </div>
                                        <h4><a href="service-detail.html">Rubbish Removal</a></h4>
                                        <div className="text">We have a range of water specialists who can help you
                                            along the way.
                                        </div>
                                    </div>
                                </div>

                                <div className="feature-block col-lg-6 col-md-6 col-sm-12 wow fadeIn"
                                     data-wow-delay="400ms">
                                    <div className="inner-box">
                                        <div className="icon">
                                            <span className="fas fa-tractor"></span> {/* Lawn Mowing */}
                                        </div>
                                        <h4><a href="service-detail.html">Lawn Moving</a></h4>
                                        <div className="text">We have a range of water specialists who can help you
                                            along the way.
                                        </div>
                                    </div>
                                </div>

                                <div className="feature-block col-lg-6 col-md-6 col-sm-12 wow fadeIn"
                                     data-wow-delay="800ms">
                                    <div className="inner-box">
                                        <div className="icon">
                                            <span className="fas fa-seedling"></span> {/* Garden Care */}
                                        </div>
                                        <h4><a href="service-detail.html">Garden Care</a></h4>
                                        <div className="text">We have a range of water specialists who can help you
                                            along the way.
                                        </div>
                                    </div>
                                </div>

                                <div className="feature-block col-lg-6 col-md-6 col-sm-12 wow fadeIn"
                                     data-wow-delay="1200ms">
                                    <div className="inner-box">
                                        <div className="icon">
                                            <span className="fas fa-bug"></span> {/* Insect Control */}
                                        </div>
                                        <h4><a href="service-detail.html">Insect Control</a></h4>
                                        <div className="text">We have a range of water specialists who can help you
                                            along the way.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="image-column" style={{backgroundImage: 'url(/images2/resource/image-5.jpg)'}}>
                        <figure className="image-box"><img src="/images2/resource/image-5.jpg" alt=""/></figure>
                    </div>
                </div>
            </section>





                {/* FAQ Section */}
                <section className="faq-section" style={{ backgroundImage: "url('/images2/background/5.jpg')" }}>
                    <div className="auto-container">
                        <div className="row">
                            {/* Location Column */}
                            <div className="location-column col-lg-6 col-md-12 col-sm-12">
                                <div className="inner-column">
                                    <div className="sec-title">
                                        <span className="title">Our Locations</span>
                                        <h2>Around The Globe</h2>
                                    </div>

                                    <ul className="location-list clearfix">
                                        {[
                                            'Austria', 'United States', 'Singapore', 'Denmark', 'Brazil', 'UAE',
                                            'England', 'Argentina', 'Greece', 'France', 'Canada', 'Sweden',
                                            'Germany', 'Australia', 'Portugal', 'Italy Vatican City', 'China Thailand', 'Russia'
                                        ].map((location, index) => (
                                            <li key={index}><a href="#">{location}</a></li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* FAQ Column */}
                            <div className="faq-column col-lg-6 col-md-12 col-sm-12">
                                <div className="inner-column">
                                    <div className="sec-title">
                                        <span className="title">What Clients FAQ’s</span>
                                        <h2>Frequent Ask Questions</h2>
                                    </div>

                                    <ul className="accordion-box">
                                        <li className="accordion block active-block">
                                            <div className="acc-btn active">
                                                Is there a general rule for how to plant?
                                                <div className="icon"><i className="fas fa-plus"></i></div>
                                            </div>
                                            <div className="acc-content current">
                                                <div className="content">
                                                    <div className="text">
                                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium...
                                                    </div>
                                                </div>
                                            </div>
                                        </li>

                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                I use for which plants when planting in pots?
                                                <div className="icon"><i className="fas fa-plus"></i></div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="content">
                                                    <div className="text">
                                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium...
                                                    </div>
                                                </div>
                                            </div>
                                        </li>

                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                How do I keep slugs and snails under control?
                                                <div className="icon"><i className="fas fa-plus"></i></div>
                                            </div>
                                            <div className="acc-content">
                                                <div className="content">
                                                    <div className="text">
                                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium...
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Clients Section */}
                <section className="clients-section style-two">
                    <div className="auto-container">
                        <ul className="sponsors-carousel owl-carousel owl-theme">
                            {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((num, index) => (
                                <li className="slide-item" key={index}>
                                    <figure className="image-box">
                                        <a href="#"><img src={`/images2/clients/${num}.png`} alt={`Client ${num}`} /></a>
                                    </figure>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>


        </>
    )
}

export default About;