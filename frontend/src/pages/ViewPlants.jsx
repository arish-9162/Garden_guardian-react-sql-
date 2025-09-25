import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {server_url,getCookie} from "../utils/script.jsx";
import {useParams} from "react-router-dom";
import {Link} from "react-router-dom";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ViewPlants = () => {

    const navigate = useNavigate();
    const {id}=useParams();
    const [plants, setPlants] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchText, setSearchText] = useState('');
    let token=getCookie('userToken');

    async function addtoCart(plantId)
    {
        try {
            const res = await axios.post(`${server_url}/user/addtocart`, { plantId },{
                headers:{Authorization:`Bearer ${token}`}
            });

            if (res.data.login === false) {
                navigate('/user-login');
                return;
            }

            if (res.data.error) {
                toast.error(`Error: ${res.data.message}`);
            } else {
                toast.success(`Success: ${res.data.message}`);
            }
        } catch (error) {
            // console.error('Add to cart failed:', error);
            toast.error('Something went wrong while adding to cart.');
        }
    }
    async function fetchPlants()
    {

        let res=await axios.get(`${server_url}/fetchplants/`+id);
        res=res.data;
        console.log(res.records);
        setPlants(res.records);

    }
    useEffect(() => {
        fetchCategories();
        fetchPlants();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${server_url}/fetchcategories`);
            setCategories(res.data.records || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleSearch = async () => {
        try {
            const res = await axios.post(`${server_url}/searchPlant`, { name: searchText });
            const results = res.data.records;
            if (results.length !== 0) {
                setPlants(results);
            } else {
                const altRes = await axios.post(`${server_url}/searchProblem`, { issue: searchText.trim() });
                const problemResults = altRes.data.records.map((item) => item.plant);
                setPlants(problemResults);
            }
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    return (
        <>
            {/*slider*/}


            <main>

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


                <div className="breadcrumb__area breadcrumb__overlay breadcrumb__height p-relative fix"
                     data-background="/assets/img/breadcrumb/breadcrumb.jpg">
                    <div className="auto-container">
                        <div className="sec-title text-center mt-5">
                            <span className="title">Greenery Garden Store</span>
                            <h2>Plants</h2>
                            <div className="separator">
                                <span className="icon fab fa-pagelines"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="tp-product__area fix pt-150 pb-150">
                    <div className="container">
                        <div className="row">
                            {/* Sidebar */}
                            <div className="col-xl-4 col-lg-4">
                                <div className="tp-product-sidebar">
                                    {/* Sidebar Card */}
                                    <div
                                        className="card text-white p-3 mb-4 shadow rounded-4 border-0"
                                        style={{backgroundColor: '#49af49'}}
                                    >
                                        {/* Search Box */}
                                        <div className="mb-4">
                                            <h4 className="fw-semibold text-white mb-3">Search Plants</h4>
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Search Plants"
                                                    value={searchText}
                                                    onChange={(e) => setSearchText(e.target.value)}
                                                />
                                                <button
                                                    className="btn btn-light"
                                                    type="button"
                                                    onClick={handleSearch}
                                                >
                                                    <i className="fas fa-search text-success"></i>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Category List */}
                                        <div>
                                            <h4 className="fw-semibold text-white mb-3">Search By Category</h4>
                                            <ul className="list-unstyled">
                                                <li className="mb-2">
                                                    <a href={`/fetchplants/all`}
                                                       className="text-white text-decoration-none">
                                                        All
                                                    </a>
                                                </li>
                                                {categories.map((cat) => (
                                                    <li key={cat.id} className="mb-2">
                                                        <a href={`/fetchplants/${cat.id}`}
                                                           className="text-white text-decoration-none">
                                                            {cat.name}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            {/* Plant Display */}
                            <div className="col-xl-8 col-lg-8">
                                <div className="row" id="flowers">
                                    {plants.map((plant) => (
                                        <div key={plant.id} className="col-xl-4 col-md-6 col-sm-6">
                                            <div className="tp-product-item-2 mb-40">
                                                <div className="tp-product-thumb-2 p-relative z-index-1 fix w-img">
                                                    <a href="#">
                                                        <img src={server_url + plant.photo}
                                                             style={{height: '200px', width: '300px'}}
                                                             alt={plant.name}/>
                                                    </a>
                                                </div>
                                                <div className="tp-product-content-2">
                                                    <h5 className="tp-product-title-2">
                                                        <a href="" style={{
                                                            color: 'black',
                                                            textDecoration: 'none'
                                                        }}>{plant.name}</a><br/>
                                                        <a href="" style={{color: 'black', textDecoration: 'none'}}>Price
                                                            :- Rs. {plant.price}</a>
                                                    </h5>
                                                    <div className="tp-product-price-wrapper-2 mb-15">
                                                    <span
                                                        className="tp-product-price-2 new-price">{plant.description}</span>
                                                    </div>
                                                    <div className="tp-product-button">
                                                        <Link className="tp-btn-price w-100 text-center"
                                                              to={`/fetchplantDetail/${plant.id}`}>
                                                            <span>View Details</span>
                                                        </Link>
                                                    </div>
                                                    <div className="tp-product-button mt-2">
                                                        <button
                                                            className="tp-btn-price btn-dark w-50 text-center"
                                                            onClick={() => addtoCart(plant.id)}
                                                        >
                                                            Add to Cart
                                                        </button>


                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

// Placeholder function - you should define this or import it properly


export default ViewPlants;
