
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import {server_url,getCookie} from "../utils/script.jsx";
import {toast} from "react-toastify";
import { useNavigate } from 'react-router-dom';

function Plant_Detail()
{
    const {id}=useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState( {});
    const [instruction, setInstruction] = useState({});
    const [problem, setProblem] = useState({});
    let token=getCookie('userToken');
    useEffect(() => {
       fetchDetail();
    }, [id]);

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
            console.error('Add to cart failed:', error);
            toast.error('Something went wrong while adding to cart.');
        }
    }

    async function fetchDetail() {
        let res=await axios.get(`${server_url}/fetchplantDetail/`+id);
        res=res.data;
         setProduct(res.records[0]);

         // instruction
         let res2 =await axios.get(`${server_url}/viewInstruction/`+id);
         res2=res2.data;
         setInstruction(res2.records[0]);

         // problem
        let res3=await axios.get(`${server_url}/viewProblem/`+id);
        res3=res3.data;
        console.log(res3.records[0]);
        setProblem(res3.records[0]);
    }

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


            <div className="breadcrumb__area breadcrumb__overlay breadcrumb__height p-relative fix"
                 data-background="/assets/img/breadcrumb/breadcrumb.jpg">
                <div className="container">

                </div>
            </div>

            <div className="tp-product-details-area pt-130 " id="detail">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-6 col-lg-6">
                            <div className="tp-shop-details__wrapper">
                                <div className="tp-shop-details__tab-content-box mb-20">
                                    <div className="tab-content" id="nav-tabContent">
                                        <div className="tab-pane fade show active" id="nav-one" role="tabpanel">
                                            <div className="tp-shop-details__tab-big-img ">
                                                <img src={server_url + product.photo} alt={product.name} width="400"
                                                     style={{height: '300px', marginTop: "50px"}}/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-6 col-lg-6">
                            <div className="tp-shop-details__right-wrap">
                                <h3 className="tp-section-title text-uppercase">{product.name}</h3>
                                <div className="tp-shop-details__price pb-10"
                                     dangerouslySetInnerHTML={{__html: product.description}}/>
                                <h4 className="tp-shop-details__text-2 mb-25">
                                    Price :- <span>{product.price}</span>
                                </h4>
                                <div className="tp-product-button mt-2">
                                    <button
                                        className="tp-btn-price btn-dark w-50 text-center"
                                        onClick={() => addtoCart(product.id)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="productdetails-tabs mt-5">
                            <div className="row">
                                <div className="col-12">
                                    <div className="product-additional-tab">
                                        <div className="pro-details-nav theme-bg-2 mb-4">
                                            <ul className="nav nav-tabs justify-content-center" id="myTabs"
                                                role="tablist">
                                                <li className="nav-item" role="presentation">
                                                    <button
                                                        className="nav-link active"
                                                        id="care-tab"
                                                        data-bs-toggle="tab"
                                                        data-bs-target="#care"
                                                        type="button"
                                                        role="tab"
                                                        aria-controls="care"
                                                        aria-selected="true"
                                                    >
                                                        Care Instruction
                                                    </button>
                                                </li>
                                                <li className="nav-item" role="presentation">
                                                    <button
                                                        className="nav-link"
                                                        id="problems-tab"
                                                        data-bs-toggle="tab"
                                                        data-bs-target="#problems"
                                                        type="button"
                                                        role="tab"
                                                        aria-controls="problems"
                                                        aria-selected="false"
                                                    >
                                                        Problems
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="tab-content" id="myTabContent">
                                            {/* Care Instructions Tab */}
                                            <div className="tab-pane fade show active" id="care" role="tabpanel"
                                                 aria-labelledby="care-tab">
                                                <div className="product__details-info table-responsive mb-4">
                                                    <table className="table table-striped">
                                                        <tbody>
                                                        <tr>
                                                            <td>Watering Frequency</td>
                                                            <td>{instruction?.watering_frequency || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Light Requirement</td>
                                                            <td>{instruction?.light_requirement || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Temperature Range</td>
                                                            <td>{instruction?.temperature_range || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Humidity Level</td>
                                                            <td>{instruction?.humidity_level || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Fertilization Schedule</td>
                                                            <td>{instruction?.fertilization_schedule || "-"}</td>
                                                        </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            {/* Problems Tab */}
                                            <div className="tab-pane fade" id="problems" role="tabpanel"
                                                 aria-labelledby="problems-tab">
                                                <div className="product__details-info table-responsive mb-4">
                                                    <table className="table table-striped">
                                                        <tbody>
                                                        <tr>
                                                            <td>Issue</td>
                                                            <td>{problem?.issue || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Description</td>
                                                            <td>{problem?.description || "-"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Solution</td>
                                                            <td>{problem?.solution || "-"}</td>
                                                        </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default Plant_Detail;