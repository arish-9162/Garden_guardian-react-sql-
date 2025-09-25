import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {server_url} from '../utils/script.jsx'; // adjust the path as needed
import { FaSearch } from 'react-icons/fa';



const Problems = () => {
    const [problems, setProblems] = useState([]);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            const res = await axios.get(`${server_url}/viewProblem`);
            const records = res.data.records;
            setProblems(records);
        } catch (error) {
            console.error('Error fetching problems:', error);
        }
    };

    const searchProblem = async () => {
        try {
            const trimmed = searchText.trim();
            const res = await axios.post(`${server_url}/searchProblem`, { issue: trimmed });
            const records = res.data.records;
            setProblems(records);
        } catch (error) {
            console.error('Error searching problem:', error);
        }
    };

    return (
        <>

            {/*slider*/}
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


            <div className="auto-container">
                <div className="sec-title text-center">
                    <span className="title">Greenery Garden Store</span>
                    <h2> Plant Problems</h2>
                    <div className="separator">
                        <span className="icon fab fa-pagelines"></span>
                    </div>
                </div>
            </div>
            <div className="tp-product__area fix pt-150 pb-150">
                <div className="container">
                    <div className="row">

                        {/* Sidebar for search */}
                        <div
                            className="text-dark col-xl-4 col-lg-4"
                            style={{
                                backgroundColor: '#49af49',  // light green
                                maxWidth: '400px',
                                padding: '0.5rem 0.75rem',   // reduced padding
                                borderRadius: '12px',
                                height: '200px',
                                marginRight: '2rem',
                            }}
                        >
                            <h5 className="mb-3">Search Problem</h5>
                            <div className="input-group">
                                <input
                                    type="text"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    className="form-control"
                                    placeholder="Type your problem..."
                                    aria-label="Search Problem"
                                    style={{borderRight: 'none'}}
                                />

                                <button
                                    type="button"
                                    className="input-group-text bg-white"
                                    style={{borderLeft: 'none'}}
                                    onClick={searchProblem}
                                >
                                    <FaSearch color="green"/>
                                </button>

                                {/*<button type="button" onClick={searchProblem}>*/}
                                {/*    <i className="far fa-search"></i>*/}
                                {/*</button>*/}

                            </div>
                        </div>


                        {/*<div className="col-xl-4 col-lg-4">*/}
                        {/*    <div className="tp-product-sidebar">*/}
                        {/*        <div className="tp-product-widget mb-30">*/}
                        {/*            <h3 className="sidebar__widget-title mb-20">Search Problem</h3>*/}
                        {/*            <div className="sidebar__widget-content">*/}
                        {/*                <div className="sidebar__search">*/}
                        {/*                    <div className="sidebar__search-input-2">*/}
                        {/*                        <input*/}
                        {/*                            type="text"*/}
                        {/*                            value={searchText}*/}
                        {/*                            onChange={(e) => setSearchText(e.target.value)}*/}
                        {/*                            placeholder="Search Problem"*/}
                        {/*                        />*/}
                        {/*                        <button type="button" onClick={searchProblem}>*/}
                        {/*                            <i className="far fa-search"></i>*/}
                        {/*                        </button>*/}
                        {/*                    </div>*/}
                        {/*                </div>*/}
                        {/*            </div>*/}
                        {/*        </div>*/}
                        {/*    </div>*/}
                        {/*</div>*/}

                        {/* Main content */}
                        <div className="col-xl-7 col-lg-7">
                            <div className="row" id="problems">
                                {problems.length === 0 ? (
                                    <h2 className="text-center mt-100">No Problem Found</h2>
                                ) : (
                                    problems.map((x, i) => (
                                        <table
                                            key={i}
                                            className="table table-striped table-bordered mb-4"
                                        >
                                            <tbody>
                                            <tr>
                                                <td className="add-info">Issue</td>
                                                <td className="add-info-list">{x.issue}</td>
                                            </tr>
                                            <tr>
                                                <td className="add-info">Description</td>
                                                <td className="add-info-list">{x.description}</td>
                                            </tr>
                                            <tr>
                                                <td className="add-info">Solution</td>
                                                <td className="add-info-list">{x.solution}</td>
                                            </tr>
                                            </tbody>
                                        </table>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Problems;
