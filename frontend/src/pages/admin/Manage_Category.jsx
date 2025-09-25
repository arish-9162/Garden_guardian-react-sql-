import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {server_url,getCookie} from '../../utils/script.jsx'; // Adjust based on your structure

const Manage_Category = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    const inputStyle = {
        border: '1px solid #ced4da',
        borderRadius: '4px',
        padding: '10px',
        fontSize: '16px',
        width: '100%',
    };

    const token = getCookie("adminToken");
    const [categories, setCategories] = useState([]);

    useEffect(() => {


        fetchCategories();
    }, []);
    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewcategory`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
            setCategories(res.data.records);
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    const DeleteCategory = async (id) => {
        try {
            const res = await axios.delete(`${server_url}/admin/delete_category/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

            if (res.data.error) {
                toast.error(`Error: ${res.data.message}`);
            } else {
                toast.success(`Success: ${res.data.message}`);
                fetchCategories();
            }
        } catch (e) {
            toast.error(`Error: ${e.message}`);
        }
    };

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("photo", data.photo[0]);

        try {

            const response = await axios.post(`${server_url}/admin/add_category`, formData, {
                headers: {

                    Authorization: `Bearer ${token}`
                }
            });
            toast.success("Category added successfully!");
            fetchCategories();
            reset();
        } catch (error) {
            console.error("Error adding category:", error);
            toast.error("Failed to add category.");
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

            <div className="container mb-5 d-flex justify-content-center" style={{marginTop: "50px"}}>
                <div
                    className="card col-md-6 p-5 shadow-lg"
                    style={{
                        backgroundColor: "white",
                        color: "black",
                        borderRadius: "20px",

                        boxShadow: "0px 0px 20px rgba(76, 175, 80, 0.3)"
                    }}
                >
                    <h2
                        align="center"
                        style={{
                            color: "#4CAF50",
                            fontWeight: "bold",
                            textShadow: "1px 1px 8px rgba(76, 175, 80, 0.7)"
                        }}
                    >
                        🌿 Manage Category
                    </h2>

                    <hr style={{borderColor: "#4CAF50", borderWidth: "2px"}}/>

                    <form onSubmit={handleSubmit(onSubmit)} className="row">
                        <div className="col-md-12 mt-3">
                            <label htmlFor="name" style={{color: "#388E3C", fontWeight: "bold", fontSize: "16px"}}>
                                Category Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                className=" w-100 rounded-3 "
                                style={inputStyle}
                                {...register("name", {required: "Category name is required"})}
                            />
                            {errors.name && <small className="text-danger">{errors.name.message}</small>}
                        </div>

                        <div className="col-md-12 mt-3">
                            <label htmlFor="photo" style={{color: "#388E3C", fontWeight: "bold", fontSize: "16px"}}>
                                Upload Photo
                            </label>
                            <input
                                type="file"
                                id="photo"
                                className="form-control w-100 rounded-3 input-style"
                                {...register("photo", {required: "Photo is required"})}
                            />
                            {errors.photo && <small className="text-danger">{errors.photo.message}</small>}
                        </div>

                        <div className="col-md-12 d-flex justify-content-center">
                            <button type="submit" className=" btn btn-success mt-4 w-50 rounded-5 "
                                    style={{color: 'white', borderRadius: '10px'}}
                            >
                                Submit 🌱
                            </button>
                        </div>
                    </form>
                </div>
            </div>


            <div className="row justify-content-center">
                {categories.map((x, index) => (
                    <div className="col-xl-3 col-lg-4 col-md-6 mb-4" key={index}>
                        <div
                            className="card"
                            style={{
                                width: "100%",
                                height: "420px",
                                // border: "2px solid green",
                                borderRadius: "10px",
                                overflow: "hidden",
                                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                            }}
                        >
                            <img
                                src={server_url + x.photo}
                                alt={x.name}
                                style={{
                                    width: "100%",
                                    height: "250px",
                                    objectFit: "cover",
                                }}
                            />
                            <div className="card-body d-flex flex-column justify-content-between">
                                <p className="text-muted mb-2" style={{fontSize: "14px"}}>
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        style={{marginRight: "5px", verticalAlign: "middle"}}
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M20 4.16667V2.08333C20 0.933329 19.0666 0 17.9167 0H2.08333C0.933329 0 0 0.933329 0 2.08333V4.16667H20Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M0 5V17.9167C0 19.0625 0.933329 20 2.08333 20H17.9167C19.0666 20 20 19.0625 20 17.9167V5H0Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    {x.createdAt.split("T")[0]}
                                </p>
                                <h5 className="card-title text-uppercase">{x.name}</h5>
                                <button
                                    type="button"
                                    onClick={() => DeleteCategory(x.id)}
                                    className="btn btn-outline-danger btn-sm mt-2"
                                >
                                    DELETE
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>


        </>

    );
};

export default Manage_Category;
