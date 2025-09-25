import React from "react";
import {Link, useNavigate} from "react-router-dom";

const AdminNavbar = () => {
    const navigate = useNavigate();

    function handleLogout(event) {
        event.preventDefault();
        document.cookie = "adminToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"; // clear cookie
        navigate('/admin-login');
    }

    return (
        <>


            {/* Back to top */}
            {/*<div className="back-to-top-wrapper">*/}
            {/*    <button id="back_to_top" type="button" className="back-to-top-btn">*/}
            {/*        <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
            {/*            <path d="M11 6L6 1L1 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />*/}
            {/*        </svg>*/}
            {/*    </button>*/}
            {/*</div>*/}

            {/*/!* Search popup *!/*/}
            {/*<div className="search__popup">*/}
            {/*    <div className="container">*/}
            {/*        <div className="row">*/}
            {/*            <div className="col-xxl-12">*/}
            {/*                <div className="search__wrapper">*/}
            {/*                    <div className="search__top d-flex justify-content-between align-items-center">*/}
            {/*                        <div className="search__logo">*/}
            {/*                            <Link to="">*/}
            {/*                                <img src="/assets/img/logo/logo-white.png" alt="logo" />*/}
            {/*                            </Link>*/}
            {/*                        </div>*/}
            {/*                        <div className="search__close">*/}
            {/*                            <button type="button" className="search__close-btn search-close-btn">*/}
            {/*                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
            {/*                                    <path d="M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />*/}
            {/*                                    <path d="M1 1L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />*/}
            {/*                                </svg>*/}
            {/*                            </button>*/}
            {/*                        </div>*/}
            {/*                    </div>*/}
            {/*                    <div className="search__form">*/}
            {/*                        <form action="">*/}
            {/*                            <div className="search__input">*/}
            {/*                                <input className="search-input-field" type="text" placeholder="Type here to search..." />*/}
            {/*                                <span className="search-focus-border"></span>*/}
            {/*                                <button type="submit">*/}
            {/*                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">*/}
            {/*                                        <path d="M9.55 18.1C14.272 18.1 18.1 14.272 18.1 9.55C18.1 4.82797 14.272 1 9.55 1C4.82797 1 1 4.82797 1 9.55C1 14.272 4.82797 18.1 9.55 18.1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />*/}
            {/*                                        <path d="M19.0002 19.0002L17.2002 17.2002" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />*/}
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

            {/*/!* Cart mini area *!/*/}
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
            {/*                    <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style={{ width: '70%' }} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"></div>*/}
            {/*                </div>*/}
            {/*            </div>*/}
            {/*            <div className="cartmini__widget">*/}
            {/*                <div className="cartmini__widget-item">*/}
            {/*                    <div className="cartmini__thumb">*/}
            {/*                        <Link to="/shop-details">*/}
            {/*                            <img src="/assets/img/product/rc-1.jpg" alt="product" />*/}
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

            {/*/!* Offcanvas menu *!/*/}
            {/*<div className="tpoffcanvas-area">*/}
            {/*    <div className="tpoffcanvas">*/}
            {/*        <div className="tpoffcanvas__close-btn">*/}
            {/*            <button className="close-btn"><i className="fal fa-times"></i></button>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__logo">*/}
            {/*            <Link to="">*/}
            {/*                <img src="/assets/img/logo/logo-white.png" alt="logo" />*/}
            {/*            </Link>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__title">*/}
            {/*            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima incidunt eaque ab cumque, porro maxime autem sed.</p>*/}
            {/*        </div>*/}
            {/*        <div className="tp-main-menu-mobile d-xl-none"></div>*/}
            {/*        <div className="tpoffcanvas__contact-info">*/}
            {/*            <div className="tpoffcanvas__contact-title">*/}
            {/*                <h5>Contact us</h5>*/}
            {/*            </div>*/}
            {/*            <ul>*/}
            {/*                <li>*/}
            {/*                    <i className="fa-light fa-location-dot"></i>*/}
            {/*                    <a href="https://www.google.com/maps/@23.8223586,90.3661283,15z" target="_blank" rel="noopener noreferrer">Melbone st, Australia, Ny 12099</a>*/}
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
            {/*            <form action="#">*/}
            {/*                <div className="p-relative">*/}
            {/*                    <input type="text" placeholder="Enter mail" />*/}
            {/*                    <button><i className="fas fa-paper-plane"></i></button>*/}
            {/*                </div>*/}
            {/*            </form>*/}
            {/*        </div>*/}
            {/*        <div className="tpoffcanvas__social">*/}
            {/*            <div className="social-icon">*/}
            {/*                <Link to=""><i className="fab fa-twitter"></i></Link>*/}
            {/*                <Link to=""><i className="fab fa-instagram"></i></Link>*/}
            {/*                <Link to="#"><i className="fab fa-facebook-f"></i></Link>*/}
            {/*                <Link to="#"><i className="fab fa-pinterest-p"></i></Link>*/}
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
            {/*                        <Link to="">*/}
            {/*                            <img src="/assets/img/logo/logo-white-2.png" alt="logo" />*/}
            {/*                        </Link>*/}
            {/*                    </div>*/}
            {/*                </div>*/}
            {/*                <div className="col-xl-6 d-none d-xl-block">*/}
            {/*                    <div className="tp-header-main-menu text-xxl-end text-center">*/}
            {/*                        <nav className="tp-main-menu-content">*/}
            {/*                            <ul>*/}
            {/*                                <li className="has-dropdown">*/}
            {/*                                    <Link to="/admin/dashboard">Home</Link>*/}
            {/*                                </li>*/}
            {/*                                <li className="has-dropdown">*/}
            {/*                                    <Link to="">Manage</Link>*/}
            {/*                                    <ul className="submenu tp-submenu">*/}
            {/*                                        <li><Link to="/admin/manage_category">Categories</Link></li>*/}
            {/*                                        <li><Link to="/admin/manage_plant">Plant</Link></li>*/}
            {/*                                        <li><Link to="/admin/manage_care_instruction">Care Instruction</Link></li>*/}
            {/*                                        <li><Link to="/admin/manage_problem">Problems</Link></li>*/}
            {/*                                    </ul>*/}
            {/*                                </li>*/}
            {/*                                <li className="has-dropdown">*/}
            {/*                                    <Link to="">Orders</Link>*/}
            {/*                                    <ul className="submenu tp-submenu">*/}
            {/*                                        <li><Link to="/admin/viewpendingorder">Pending Orders</Link></li>*/}
            {/*                                        <li><Link to="/admin/viewapprovedapp">Shipped Orders</Link></li>*/}
            {/*                                        <li><Link to="/admin/viewCompletedOrders">Completed Orders</Link></li>*/}
            {/*                                        <li><Link to="/admin/viewCancelledOrders">Cancelled Orders</Link></li>*/}
            {/*                                    </ul>*/}
            {/*                                </li>*/}
            {/*                                <li className="has-dropdown">*/}
            {/*                                    <Link to="">Setting</Link>*/}
            {/*                                    <ul className="submenu tp-submenu">*/}
            {/*                                        <li><Link to="/admin/changePassword">Change Password</Link></li>*/}
            {/*                                        <li><Link to="/admin/logout" onClick={handleLogout}>Logout</Link></li>*/}
            {/*                                    </ul>*/}
            {/*                                </li>*/}
            {/*                            </ul>*/}
            {/*                        </nav>*/}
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
                                                <li>
                                                    <Link to="/admin/dashboard">Home</Link>

                                                </li>
                                                <li className="dropdown">
                                                    <Link to="">Manage</Link>
                                                    <ul className={"submenu tp-submenu"}>
                                                        <li><Link to="/admin/manage_category">Categories</Link></li>
                                                        <li><Link to="/admin/manage_plant">Plant</Link></li>
                                                        <li><Link to="/admin/manage_care_instruction">Care
                                                            Instruction</Link></li>
                                                        <li><Link to="/admin/manage_problem">Problems</Link></li>
                                                    </ul>
                                                </li>
                                                <li className="dropdown">
                                                    <Link to="">Orders</Link>
                                                    <ul className={"submenu tp-submenu"}>
                                                        <li><Link to="/admin/viewpendingorder">Pending Orders</Link>
                                                        </li>
                                                        <li><Link to="/admin/viewapprovedapp">Shipped Orders</Link></li>
                                                        <li><Link to="/admin/viewCompletedOrders">Completed
                                                            Orders</Link></li>
                                                        <li><Link to="/admin/viewCancelledOrders">Cancelled
                                                            Orders</Link></li>
                                                    </ul>
                                                </li>


                                                <li className="dropdown">
                                                    <Link to="">Setting</Link>
                                                    <ul className="submenu tp-submenu">
                                                        <li><Link to="/admin/changePassword">Change Password</Link></li>
                                                        <li><Link to="/admin/logout"
                                                                  onClick={handleLogout}>Logout</Link></li>
                                                    </ul>
                                                </li>


                                            </ul>
                                        </div>
                                    </nav>


                                </div>
                                {/* nav-outer end */}
                            </div>
                        </div>
                    </div>
                </div>
            </header>


        </>
    );
};

export default AdminNavbar;
