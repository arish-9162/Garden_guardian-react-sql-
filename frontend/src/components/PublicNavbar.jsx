import {Link} from "react-router-dom";
import React from "react";

function PublicNavbar() {
    return (
        <>


            {/*<div className="back-to-top-wrapper">*/}
            {/*    <button id="back_to_top" type="button" className="back-to-top-btn">*/}
            {/*        <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
            {/*            <path d="M11 6L6 1L1 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"*/}
            {/*                  strokeLinejoin="round"/>*/}
            {/*        </svg>*/}
            {/*    </button>*/}
            {/*</div>*/}


            {/*<div className="search__popup">*/}
            {/*    <div className="container">*/}
            {/*        <div className="row">*/}
            {/*            <div className="col-xxl-12">*/}
            {/*                <div className="search__wrapper">*/}
            {/*                    <div className="search__top d-flex justify-content-between align-items-center">*/}
            {/*                        <div className="search__logo">*/}
            {/*                            <Link to="/">*/}
            {/*                                <img src="/assets/img/logo/logo-white.png" alt=""/>*/}
            {/*                            </Link>*/}
            {/*                        </div>*/}
            {/*                        <div className="search__close">*/}
            {/*                            <button type="button" className="search__close-btn search-close-btn">*/}
            {/*                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"*/}
            {/*                                     xmlns="http://www.w3.org/2000/svg">*/}
            {/*                                    <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5"*/}
            {/*                                          strokeLinecap="round" strokeLinejoin="round"/>*/}
            {/*                                    <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5"*/}
            {/*                                          strokeLinecap="round" strokeLinejoin="round"/>*/}
            {/*                                </svg>*/}
            {/*                            </button>*/}
            {/*                        </div>*/}
            {/*                    </div>*/}
            {/*                    <div className="search__form">*/}
            {/*                        <form action="">*/}
            {/*                            <div className="search__input">*/}
            {/*                                <input className="search-input-field" type="text"*/}
            {/*                                       placeholder="Type here to search..."/>*/}
            {/*                                <span className="search-focus-border"></span>*/}
            {/*                                <button type="submit">*/}
            {/*                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"*/}
            {/*                                         xmlns="http://www.w3.org/2000/svg">*/}
            {/*                                        <path*/}
            {/*                                            d="M9.55 18.1C14.272 18.1 18.1 14.272 18.1 9.55C18.1 4.82797 14.272 1 9.55 1C4.82797 1 1 4.82797 1 9.55C1 14.272 4.82797 18.1 9.55 18.1Z"*/}
            {/*                                            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"*/}
            {/*                                            strokeLinejoin="round"*/}
            {/*                                        />*/}
            {/*                                        <path d="M19.0002 19.0002L17.2002 17.2002" stroke="currentColor"*/}
            {/*                                              strokeWidth="1.5" strokeLinecap="round"*/}
            {/*                                              strokeLinejoin="round"/>*/}
            {/*                                    </svg>*/}
            {/*                                </button>*/}
            {/*                            </div>*/}
            {/*                        </form>*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}


            {/*<div className="cartmini__area">*/}
            {/*    <div className="cartmini__wrapper d-flex justify-content-between flex-column">*/}
            {/*        <div className="cartmini__top-wrapper">*/}
            {/*            <div className="cartmini__top p-relative">*/}
            {/*                <div className="cartmini__top-title">*/}
            {/*                    <h4>Shopping cart</h4>*/}
            {/*                </div>*/}
            {/*                <div className="cartmini__close">*/}
            {/*                    <button type="button" className="cartmini__close-btn cartmini-close-btn">*/}
            {/*                        <i className="fal fa-times"></i>*/}
            {/*                    </button>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*            <div className="cartmini__shipping">*/}
            {/*                <p> Free Shipping for all orders over <span>$50</span></p>*/}
            {/*                <div className="progress">*/}
            {/*                    <div className="progress-bar progress-bar-striped progress-bar-animated"*/}
            {/*                         role="progressbar"*/}
            {/*                         style={{width: '70%'}} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*            <div className="cartmini__widget">*/}
            {/*                <div className="cartmini__widget-item">*/}
            {/*                    <div className="cartmini__thumb">*/}
            {/*                        <Link to="/shop-details">*/}
            {/*                            <img src="/assets/img/product/rc-1.jpg" alt=""/>*/}
            {/*                        </Link>*/}
            {/*                    </div>*/}
            {/*                    <div className="cartmini__content">*/}
            {/*                        <h5 className="cartmini__title"><Link to="">Level Bolt Smart Lock</Link></h5>*/}
            {/*                        <div className="cartmini__price-wrapper">*/}
            {/*                            <span className="cartmini__price">$46.00</span>*/}
            {/*                            <span className="cartmini__quantity">x2</span>*/}
            {/*                        </div>*/}
            {/*                    </div>*/}
            {/*                    <Link to="#" className="cartmini__del"><i className="fa-regular fa-xmark"></i></Link>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*        <div className="cartmini__checkout">*/}
            {/*            <div className="cartmini__checkout-title mb-30">*/}
            {/*                <h4>Subtotal:</h4>*/}
            {/*                <span>$113.00</span>*/}
            {/*            </div>*/}
            {/*            <div className="cartmini__checkout-btn">*/}
            {/*                <Link to="" className="tp-btn-theme text-center mb-10 w-100"> view cart</Link>*/}
            {/*                <Link to="" className="tp-btn-yellow text-center w-100"> checkout</Link>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}

            {/*/!* Offcanvas Area *!/*/}
            {/*<div className="tpoffcanvas-area">*/}
            {/*    <div className="tpoffcanvas">*/}
            {/*        <div className="tpoffcanvas__close-btn">*/}
            {/*            <button className="close-btn"><i className="fal fa-times"></i></button>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__logo">*/}
            {/*            <Link to="/">*/}
            {/*                <img src="/assets/img/logo/logo-white.png" alt=""/>*/}
            {/*            </Link>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__title">*/}
            {/*            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima incidunt eaque ab cumque,*/}
            {/*                porro maxime autem sed.</p>*/}
            {/*        </div>*/}
            {/*        <div className="tp-main-menu-mobile d-xl-none"></div>*/}
            {/*        <div className="tpoffcanvas__contact-info">*/}
            {/*            <div className="tpoffcanvas__contact-title">*/}
            {/*                <h5>Contact us</h5>*/}
            {/*            </div>*/}
            {/*            <ul>*/}
            {/*                <li>*/}
            {/*                    <i className="fa-light fa-location-dot"></i>*/}
            {/*                    <a href="https://www.google.com/maps/@23.8223586,90.3661283,15z" target="_blank"*/}
            {/*                       rel="noopener noreferrer">Melbone st, Australia, Ny 12099</a>*/}
            {/*                </li>*/}
            {/*                <li>*/}
            {/*                    <i className="fas fa-envelope"></i>*/}
            {/*                    <a href="mailto:solaredge@gmail.com">themepure@gmail.com</a>*/}
            {/*                </li>*/}
            {/*                <li>*/}
            {/*                    <i className="fal fa-phone-alt"></i>*/}
            {/*                    <a href="tel:+48555223224">+48 555 223 224</a>*/}
            {/*                </li>*/}
            {/*            </ul>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__input">*/}
            {/*            <div className="tpoffcanvas__input-title">*/}
            {/*                <h4>Get Update</h4>*/}
            {/*            </div>*/}
            {/*            <form>*/}
            {/*                <div className="p-relative">*/}
            {/*                    <input type="text" placeholder="Enter mail"/>*/}
            {/*                    <button type="submit">*/}
            {/*                        <i className="fas fa-paper-plane"></i>*/}
            {/*                    </button>*/}
            {/*                </div>*/}
            {/*            </form>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__social">*/}
            {/*            <div className="social-icon">*/}
            {/*                <a href="#"><i className="fab fa-twitter"></i></a>*/}
            {/*                <a href="#"><i className="fab fa-instagram"></i></a>*/}
            {/*                <a href="#"><i className="fab fa-facebook-f"></i></a>*/}
            {/*                <a href="#"><i className="fab fa-pinterest-p"></i></a>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}
            {/*<div className="body-overlay"></div>*/}

            {/*/!* Header *!/*/}
            {/*<header className="tp-header-height">*/}
            {/*    <div id="header-sticky" className="tp-header-area black-bg tp-header-style-2 p-relative">*/}
            {/*        <div className="container">*/}
            {/*            <div className="row align-items-center">*/}
            {/*                <div className="col-xl-2 col-lg-4 col-6">*/}
            {/*                    <div className="tp-header-logo">*/}
            {/*                        <Link to="/"><img src="/assets/img/logo/logo-white-2.png" alt=""/></Link>*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*                <div className="col-xl-6 d-none d-xl-block">*/}
            {/*                    <div className="tp-header-main-menu text-xxl-end text-center">*/}
            {/*                        <nav className="tp-main-menu-content">*/}
            {/*                            <ul>*/}
            {/*                                <li className="has-dropdown"><Link to="/">Home</Link></li>*/}
            {/*                                <li><Link to="/fetchplants/all">Plants</Link></li>*/}
            {/*                                <li><Link to="/problem">Problems</Link></li>*/}
            {/*                                <li><Link to="/about">About Us</Link></li>*/}
            {/*                                <li><Link to="/contact">Contact Us</Link></li>*/}
            {/*                                <li id="User1">*/}
            {/*                                    <Link to="/user/dashboard">User</Link>*/}
            {/*                                    <ul className="submenu tp-submenu">*/}
            {/*                                        <li><Link to="/user-login">Login</Link></li>*/}
            {/*                                        <li><Link to="/user-signup">SignUp</Link></li>*/}
            {/*                                    </ul>*/}
            {/*                                </li>*/}
            {/*                            </ul>*/}
            {/*                        </nav>*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*                <div className="col-xl-4 col-lg-8 col-6">*/}
            {/*                    <div*/}
            {/*                        className="tp-header-right d-flex align-items-center justify-content-center z-index">*/}
            {/*                        <div className="tp-header-btn d-none d-md-block">*/}
            {/*                            <Link className="tp-btn-yellow hover-2" to="/user/viewcart">*/}
            {/*                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"*/}
            {/*                                     xmlns="http://www.w3.org/2000/svg">*/}
            {/*                                    <path*/}
            {/*                                        d="M2.5 4.99984H18.3333L15.8333 13.3332H5L2.5 4.99984ZM2.5 4.99984L1.875 2.9165M8.32667 9.1665H9.99333M9.99333 9.1665H11.66M9.99333 9.1665V7.49984M9.99333 9.1665V10.8332M9.16667 16.2498C9.16667 16.5814 9.03497 16.8993 8.80055 17.1337C8.56613 17.3681 8.24819 17.4998 7.91667 17.4998C7.58515 17.4998 7.2672 17.3681 7.03278 17.1337C6.79836 16.8993 6.66667 16.5814 6.66667 16.2498M14.1667 16.2498C14.1667 16.5814 14.035 16.8993 13.8006 17.1337C13.5661 17.3681 13.2482 17.4998 12.9167 17.4998C12.5851 17.4998 12.2672 17.3681 12.0328 17.1337C11.7984 16.8993 11.6667 16.5814 11.6667 16.2498"*/}
            {/*                                        stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round"*/}
            {/*                                        strokeLinejoin="round"*/}
            {/*                                    />*/}
            {/*                                </svg>*/}
            {/*                                <span>CART</span>*/}
            {/*                            </Link>*/}
            {/*                        </div>*/}
            {/*                        <div className="tp-header-bar-2 d-xl-none">*/}
            {/*                            <button className="tp-menu-bar"><i className="fa-solid fa-bars"></i></button>*/}
            {/*                        </div>*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</header>*/}
            <header className="main-header header-style-three">
                {/* Header Lower */}
                <div className="header-lower">
                    <div className="auto-container">
                        <div className="main-box">
                            <div className="inner-container clearfix">
                                <div className="logo-box">
                                    <div className="logo">
                                        <a href="index-2.html">
                                            <img src="/images2/logo-2.png" alt="" title=""/>
                                        </a>
                                    </div>
                                </div>

                                <div className="nav-outer">
                                    {/* Main Menu */}
                                    <nav className="main-menu navbar-expand-md">
                                        <div className="navbar-header">
                                            {/* Toggle Button */}
                                            <button
                                                className="navbar-toggler"
                                                type="button"
                                                data-toggle="collapse"
                                                data-target="#navbarSupportedContent"
                                                aria-controls="navbarSupportedContent"
                                                aria-expanded="false"
                                                aria-label="Toggle navigation"
                                            >
                                                <span className="icon flaticon-menu-1"></span>
                                            </button>
                                        </div>

                                        <div className="collapse navbar-collapse clearfix" id="navbarSupportedContent">
                                            <ul className="navigation clearfix">
                                                <li >
                                                    <Link to="/">Home</Link>

                                                </li>
                                                <li >
                                                    <Link to="/fetchplants/all">Plants</Link>

                                                </li>

                                                <li>
                                                    <Link to="/problem">Problems</Link>

                                                </li>
                                                <li className="dropdown" id="User1">
                                                    <Link to="/user/dashboard">User</Link>
                                                    <ul >
                                                        <li><Link to="/user-login">Login</Link></li>
                                                        <li><Link to="/user-signup">SignUp</Link></li>
                                                    </ul>
                                                </li>

                                                <li><Link to="/about">About Us</Link></li>
                                                <li><Link to="/contact ">Contact</Link></li>
                                            </ul>
                                        </div>
                                    </nav>

                                    <div className="outer-box clearfix">
                                        {/* cart Box */}
                                        <div className="cart-button-outer">
                                            <Link
                                                className="btn btn-outline-success"
                                                style={{fontSize: '24px', padding: '10px 16px'}}
                                                type="submit"
                                                to={"/user/viewcart"}
                                            >
                                                <span className="fa fa-shopping-cart"></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                {/* nav-outer end */}
                            </div>
                        </div>
                    </div>
                </div>
            </header>


        </>
    )
}

export default PublicNavbar;