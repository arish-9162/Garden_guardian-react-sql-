import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server_url, getCookie } from '../../utils/script.jsx';
import { Modal, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import {toast} from "react-toastify";

function PendingOrders() {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const token = getCookie('adminToken');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewPendingOrders`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setOrders(res.data.records || []);
        } catch (err) {
            console.error('Failed to fetch orders:', err);
        }
    };

    const fetchOrderDetails = async (id) => {
        try {
            const res = await axios.get(`${server_url}/admin/fetchOrderDetail/${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setSelectedOrder(res.data.records || []);
            setShowModal(true);
        } catch (err) {
            console.error('Failed to fetch order details:', err);
        }
    };

    const changeStatus = async (order, status) => {
        try {
            const id = order.id;
            const name = order.first_name + ' ' + order.last_name;
            var res=await axios.post(`${server_url}/admin/updatePendingStatus/${id}`, {
                status
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            res=await res.data;
            if(res.error)
            {
                toast.error(res.message);
            }
            else
            {
                toast.success(res.message);
                res= await axios.post(`${server_url}/admin/send-email`, {
                    email: order.email,
                    status,
                    id,
                    name
                }, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
               res=await res.data;
               if(res.error)
               {
                   toast.error(res.message);
               }
               else
               {
                    toast.success(res.message);
                   fetchOrders();
               }

            }
            // Optionally send email - adjust based on your server setup

        } catch (err) {
            console.error('Status update failed:', err);
        }
    };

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
            <main className="container mt-4">
                <h2 className="text-center text-success mb-3">PENDING ORDERS</h2>
                <hr/>

                <div className="table-responsive">
                    <table className="table table-bordered table-striped ">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>FIRST NAME</th>
                            <th>LAST NAME</th>
                            <th>EMAIL</th>
                            <th>MOBILE</th>
                            <th>TOTAL AMOUNT</th>
                            <th>DATE</th>
                            <th>STATUS</th>
                            <th>ADDRESS</th>
                            <th>VIEW DETAILS</th>
                            <th>APPROVE</th>
                            <th>CANCEL</th>
                        </tr>
                        </thead>
                        <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.first_name}</td>
                                <td>{order.last_name}</td>
                                <td>{order.email}</td>
                                <td>{order.mobile}</td>
                                <td>{order.total_amount}</td>
                                <td>{order.createdAt?.split('T')[0]}</td>
                                <td>{order.status}</td>
                                <td>{order.address}</td>
                                <td>
                                    <button
                                        className="btn btn-info btn-sm"
                                        onClick={() => fetchOrderDetails(order.id)}
                                    >
                                        View
                                    </button>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => changeStatus(order, 'SHIPPED')}
                                    >
                                        Ship
                                    </button>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => changeStatus(order, 'CANCELLED')}
                                    >
                                        Cancel
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal for Order Details */}
                <Modal size="lg" show={showModal} onHide={() => setShowModal(false)} centered>
                    <Modal.Header closeButton>
                        <Modal.Title>Order Details</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <table className="table table-bordered table-striped">
                            <thead>
                            <tr>
                                <th>PHOTO</th>
                                <th>PACKAGE NAME</th>
                                <th>PRICE</th>
                            </tr>
                            </thead>
                            <tbody>
                            {selectedOrder.map((item, index) => (
                                <tr key={index}>
                                    <td>
                                        <img src={server_url + item.plant?.photo} width="100" alt="plant"/>
                                    </td>
                                    <td>{item.plant?.name}</td>
                                    <td>{item.plant?.price}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </Modal.Body>

                </Modal>
            </main>
        </>
    );
}

export default PendingOrders;
