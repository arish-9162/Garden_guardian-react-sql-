import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {server_url,getCookie} from "../../utils/script.jsx"
import axios from "axios";

const Dashboard = () => {
    const [orderCount, setOrderCount] = useState(0);
    var token=getCookie("userToken");
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axios(`${server_url}/user/viewOrders`,{
                    headers:{Authorization:`Bearer ${token}`}
                });
                const data = await res.data;
                 setOrderCount(data.records.length);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            }
        };

        fetchOrders();
    }, []);

    return (
        <main>
            {/*Breadcrumb Area*/}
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


            {/* Orders Area */}
            <div style={{
                display: "flex",
                gap: "2rem",
                justifyContent: "center",
                flexWrap: "wrap",
                marginTop: "50px"
            }}>
                <div style={{
                    backgroundColor: "white",
                    border: "2px solid #4caf50",
                    borderRadius: "15px",
                    padding: "2rem",
                    width: "250px",
                    textAlign: "center",
                    boxShadow: "0 4px 8px rgba(0, 128, 0, 0.1)",
                    transition: "transform 0.2s"
                }}>
                    <h2 style={{color: "#4caf50", marginBottom: "1rem"}}>My Orders</h2>
                    <p style={{
                        fontSize: "2rem",
                        fontWeight: "bold",
                        color: "#2e7d32"
                    }}>{orderCount}</p>
                </div>
            </div>
        </main>
    );
};

export default Dashboard;
