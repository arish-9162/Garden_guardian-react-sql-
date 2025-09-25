import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button } from 'react-bootstrap';
import {getCookie,server_url} from '../../utils/script.jsx';

const CompletedOrders = () => {
    const [orders, setOrders] = useState([]);
    const [modalShow, setModalShow] = useState(false);
    const [modalData, setModalData] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const token = getCookie('adminToken');
    const fetchOrders = async () => {
        try {

            const res = await axios.get(`${server_url}/admin/viewcompleteOrders`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setOrders(res.data.records);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchOrderDetails = async (id) => {
        try {
            const res = await axios.get(`${server_url}/admin/fetchOrderDetail/${id}`,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setModalData(res.data.records);
            setModalShow(true);
        } catch (err) {
            console.error(err);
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
            <div className="container mt-5">
                <h2 className="text-center text-success">COMPLETED ORDERS</h2>
                <hr/>
                <div className="table-responsive mt-4">
                    <table className="table table-bordered table-striped ">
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
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.first_name}</td>
                                <td>{order.last_name}</td>
                                <td>{order.email}</td>
                                <td>{order.mobile}</td>
                                <td>{order.total_amount}</td>
                                <td>{order.createdAt.split('T')[0]}</td>
                                <td>{order.status}</td>
                                <td>{order.address}</td>
                                <td>
                                    <Button
                                        variant="info"
                                        size="sm"
                                        onClick={() => fetchOrderDetails(order.id)}
                                    >
                                        View
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal */}
                <Modal
                    show={modalShow}
                    onHide={() => setModalShow(false)}
                    size="lg"
                    centered
                >
                    <Modal.Header closeButton>
                        <Modal.Title>Order Detail</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <div className="table-responsive">
                            <table className="table table-bordered table-striped">
                                <thead>
                                <tr>
                                    <th>PHOTO</th>
                                    <th>PACKAGE NAME</th>
                                    <th>PRICE</th>
                                </tr>
                                </thead>
                                <tbody>
                                {modalData.map((item, index) => (
                                    <tr key={index}>
                                        <td>
                                            <img src={server_url + item.plant.photo} alt="Plant" width="200px"/>
                                        </td>
                                        <td>{item.plant.name}</td>
                                        <td>{item.plant.price}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </Modal.Body>
                </Modal>
            </div>
        </>
    );
};

export default CompletedOrders;
