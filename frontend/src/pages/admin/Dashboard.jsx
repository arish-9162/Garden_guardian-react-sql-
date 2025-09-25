import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { server_url, getCookie } from '../../utils/script.jsx';

function Dashboard() {
    const [counts, setCounts] = useState({
        plants: 0,
        category: 0,
    });

    const token = getCookie('adminToken');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                };

                const [plantRes, categoryRes] = await Promise.all([
                    axios.get(`${server_url}/admin/viewplant`, { headers }),
                    axios.get(`${server_url}/admin/viewcategory`, { headers })
                ]);

                setCounts({
                    plants: plantRes.data.records.length,
                    category: categoryRes.data.records.length
                });
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            }
        };

        fetchStats();
    }, []);

    const cardStyle = {
        backgroundColor: 'white',
        border: '2px solid #4caf50',
        borderRadius: '15px',
        padding: '2rem',
        width: '250px',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba(0, 128, 0, 0.1)',
        transition: 'transform 0.2s'
    };

    const titleStyle = {
        color: '#4caf50',
        marginBottom: '1rem'
    };

    const countStyle = {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#2e7d32'
    };

    return (
        <>
            {/* Breadcrumb Area */}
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
            <main>
                <div
                    style={{
                        display: 'flex',
                        gap: '2rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        marginTop: '50px'
                    }}
                >
                    <div style={cardStyle}>
                        <h2 style={titleStyle}>Number of Plants</h2>
                        <p style={countStyle}>{counts.plants}</p>
                    </div>

                    <div style={cardStyle}>
                        <h2 style={titleStyle}>Categories</h2>
                        <p style={countStyle}>{counts.category}</p>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Dashboard;
