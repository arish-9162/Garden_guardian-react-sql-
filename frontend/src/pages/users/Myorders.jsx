import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server_url, getCookie } from '../../utils/script.jsx';
import { Modal, Button, Table } from 'react-bootstrap';

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [orderDetails, setOrderDetails] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const token = getCookie('userToken');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`${server_url}/user/viewOrders`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(res.data.records || []);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        }
    };

    const fetchOrderDetails = async (id) => {
        try {
            const res = await axios.get(`${server_url}/user/fetchOrderDetail/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrderDetails(res.data.records || []);
            setSelectedOrderId(id);
            setShowModal(true);
        } catch (error) {
            console.error('Failed to fetch order details:', error);
        }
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


            <h2 className="text-center text-success mt-3">MY ORDERS</h2>
            <hr/>
            <div className="mt-3 table-content table-responsive container">
                <Table bordered striped className="table-light">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>FIRST NAME</th>
                        <th>LAST NAME</th>
                        <th>EMAIL</th>
                        <th>MOBILE</th>
                        <th>TOTAL AMOUNT</th>
                        <th>DATE TIME</th>
                        <th>STATUS</th>
                        <th>ADDRESS</th>
                        <th>VIEW DETAILS</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.map((x) => (
                        <tr key={x.id}>
                            <td>{x.id}</td>
                            <td>{x.first_name}</td>
                            <td>{x.last_name}</td>
                            <td>{x.email}</td>
                            <td>{x.mobile}</td>
                            <td>{x.total_amount}</td>
                            <td>{x.createdAt?.split('T')[0]}</td>
                            <td>{x.status}</td>
                            <td>{x.address}</td>
                            <td>
                                <Button

                                    size="sm"
                                    className={"btn-primary btn-sm"}
                                    onClick={() => fetchOrderDetails(x.id)}
                                >
                                    View
                                </Button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </Table>
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title>Order Detail - #{selectedOrderId}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="table-responsive">
                        <Table bordered striped>
                            <thead>
                            <tr>
                                <th>PHOTO</th>
                                <th>NAME</th>
                                <th>PRICE</th>
                            </tr>
                            </thead>
                            <tbody>
                            {orderDetails.map((x, index) => (
                                <tr key={index}>
                                    <td>
                                        <img src={`${server_url}${x.plant.photo}`} width="200" alt={x.plant.name}/>
                                    </td>
                                    <td>{x.plant.name}</td>
                                    <td>{x.plant.price}</td>
                                </tr>
                            ))}
                            </tbody>
                        </Table>
                    </div>
                </Modal.Body>
            </Modal>
        </main>
    );
}

export default MyOrders;
