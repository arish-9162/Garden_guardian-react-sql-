import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../../utils/Thankyou.module.css'

const ThankYouPage = () => {
    return (
        <div
            className={styles['thank-you-body']}
            style={{
                backgroundColor: 'grey',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 0'
            }}
        >
            <div className="container" style={{marginTop:"100px"}}>
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div
                            className={`{styles['thank-you-card']} text-center`}
                            style={{
                                backgroundColor: '#fff',
                                borderRadius: '20px',
                                padding: '40px',
                                boxShadow: '0 10px 25px rgba(255, 223, 0, 0.3)'
                            }}
                        >
                            <div
                                className={`styles['thank-you-icon']`}
                                style={{
                                    fontSize: '4rem',
                                    color: '#1eaa4e' // dark yellow
                                }}
                            >
                                <i className="bi bi-check-circle-fill"></i>
                            </div>
                            <h1 className="mt-3" style={{color: '#000'}}>Thank You!</h1>
                            <p
                                className={`styles['thank-you-message']`}
                                style={{
                                    fontSize: '1.2rem',
                                    color: '#333',
                                    marginBottom: '30px'
                                }}
                            >
                                Your Order has been Booked successfully. We'll send you a confirmation email shortly.
                            </p>
                            <Link
                                to="/user/dashboard"
                                className={`btn ${styles['thank-you-button']}`}
                                style={{
                                    backgroundColor: '#1eaa4e',
                                    color: '#000',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    padding: '10px 25px',
                                    borderRadius: '30px',
                                    textDecoration: 'none'
                                }}
                            >
                                Go Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};
export default ThankYouPage;