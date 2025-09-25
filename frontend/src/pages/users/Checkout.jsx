import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server_url,getCookie } from '../../utils/script.jsx';
import { toast } from 'react-toastify';

const Checkout = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile: '',
        address: '',
        total_amount: 0
    });
    const token = getCookie('userToken');
    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {

            const profileRes = await axios.get(`${server_url}/user/showProfile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const user = profileRes.data.records[0];

            const cartRes = await axios.get(`${server_url}/user/readcartdata`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            let total = 50;
            for (let item of cartRes.data.result) {
                total += item.plant.price * item.quantity;
            }

            setFormData({
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                mobile: user.mobile,
                address: '',
                total_amount: total
            });
        } catch (error) {
            toast.error('Failed to load user data.');
        }
    };

    const checkout = async () => {
        if (!formData.address.trim()) {
            toast.error('Address is required.');
            return;
        }

        try {
            const orderRes = await axios.post(`${server_url}/user/order`, {
                ...formData,
                transaction_id: '345u9gsdfkngdvdlgld',
                payment_mode: 'online'
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (orderRes.data.error) throw new Error(orderRes.data.message);

            const ordersRes = await axios.get(`${server_url}/user/viewOrders`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const lastOrder = ordersRes.data.records.at(-1);

            const cartRes = await axios.get(`${server_url}/user/readcartdata`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            for (let x of cartRes.data.result) {
                const detailsRes = await axios.post(`${server_url}/user/order_details`, {
                    orderId: lastOrder.id,
                    plantId: x.plantId,
                    price: x.plant.price * x.quantity
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (detailsRes.data.error) throw new Error(detailsRes.data.message);
            }

            await axios.delete(`${server_url}/user/emptycart`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            window.location.href = '/user/thankyou';
        } catch (err) {
            toast.error(err.message);
        }
    };

    const payNow = () => {
        const options = {
            key: 'rzp_test_dRWiKHS7zr2Gki',
            amount: formData.total_amount * 100,
            name: 'Garden Guardian',
            description: 'Payment Gateway',
            image: 'https://cdn3.vectorstock.com/i/1000x1000/98/22/logo-for-grocery-store-vector-21609822.jpg',
            handler: function () {
                checkout();
            },
            prefill: {
                name: `${formData.first_name} ${formData.last_name}`,
                email: formData.email
            },
            notes: {
                address: formData.address
            },
            theme: {
                color: '#942436'
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return (
        <main>
            <section
                className="page-title"
                style={{backgroundImage: "url(/images2/background/7.jpg)", height: "300px"}}
            >
                <div className="auto-container">
                    <h1 className={"mb-4"}></h1>
                    <ul className="bread-crumb clearfix">

                    </ul>
                </div>
            </section>

            <section className="tp-checkout-area pb-150 pt-150">
                <div className="container">
                    <div className="row justify-content-center">
                        <form className="col-lg-8">
                            <div className="tp-checkout-bill-inner p-4 rounded shadow-sm bg-white">
                                <div className="row g-4">
                                    {['first_name', 'last_name', 'email', 'mobile'].map((field) => (
                                        <div className="col-md-6" key={field}>
                                            <div className="tp-checkout-input">
                                                <label className="form-label fw-medium text-dark">
                                                    {field.replace('_', ' ').toUpperCase()} <span
                                                    className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={formData[field]}
                                                    readOnly
                                                />
                                            </div>
                                        </div>
                                    ))}

                                    <div className="col-md-12">
                                        <div className="tp-checkout-input">
                                            <label className="form-label fw-medium text-dark">
                                                Total Amount (Rs.) <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={formData.total_amount}
                                                readOnly
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="tp-checkout-input">
                                            <label className="form-label fw-medium text-dark">
                                                Address <span className="text-danger">*</span>
                                            </label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={formData.address}
                                                onChange={(e) => setFormData({...formData, address: e.target.value})}
                                                required
                                                placeholder="Enter your address"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="tp-checkout-place">
                                            <div className="tp-checkout-btn-wrapper mt-3">
                                                <button
                                                    type="button"
                                                    className="tp-btn-theme btn-success text-center w-100 py-2 fw-semibold"
                                                    onClick={payNow}
                                                >
                                                    <span>Place Order</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
            </section>
        </main>
    );
};

export default Checkout;
