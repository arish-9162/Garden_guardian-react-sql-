import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {server_url,getCookie} from '../../utils/script.jsx'; // Adjust based on your structure


const Manage_Plants = () => {
    const [categories, setCategories] = useState([]);
    const [plants, setPlants] = useState([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const inputStyle = {
        border: '1px solid #ced4da',
        borderRadius: '4px',
        padding: '10px',
        fontSize: '16px',
        width: '100%',
    };

    useEffect(() => {
        fetchCategories();
        viewPlants();
    }, []);

    const token = getCookie("adminToken");

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get(`${server_url}/admin/viewcategory`,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setCategories(data.records || []);
        } catch (err) {
            toast.error('Failed to fetch categories');
        }
    };

    const deletePlant = async (id) => {
        try {

            const res = await axios.delete(`${server_url}/admin/delete_plant/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (res.data.error) {
                toast.error(`Error: ${res.data.message}`);
            } else {
                toast.success(`Success: ${res.data.message}`);
                viewPlants();
            }
        } catch (err) {
            toast.error(`Error: ${err.response?.data?.message || err.message}`);
        }
    };
    const onSubmit = async (formData) => {
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('description', formData.description);
            data.append('categoryId', formData.category);
            data.append('price', formData.price);
            data.append('photo', formData.photo2[0]);

            const res = await axios.post(`${server_url}/admin/addplant`, data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                reset();
                viewPlants();
            }
        } catch (error) {
            toast.error('Error adding plant');
        }
    };

    const viewPlants = async () => {

            const { data } = await axios.get(`${server_url}/admin/viewplant`,{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setPlants(data.records || []);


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

            <div className="container mt-5 mb-5">
                <div className="card p-5 shadow-lg col-md-6 mx-auto"
                     style={{borderRadius: 20, }}>
                    <h2 className="text-center mb-4 text-success">Manage Plant</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select className="form-select input-style" {...register('category', {required: true})}>
                                <option value="">Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            {errors.category && <p className="text-danger">Category is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input className="form-control input-style" {...register('name', {required: true})} />
                            {errors.name && <p className="text-danger">Name is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Photo</label>
                            <input type="file"
                                   className="form-control input-style" {...register('photo2', {required: true})} />
                            {errors.photo2 && <p className="text-danger">Photo is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea rows={5} className="form-control input-style"
                                      id="description" {...register('description', {required: true})}></textarea>
                            {errors.description && <p className="text-danger">Description is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Price</label>
                            <input type="number"
                                   style={inputStyle}
                                   className="form-control input-style" {...register('price', {required: true})} />
                            {errors.price && <p className="text-danger">Price is required</p>}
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

                {/* Plant List */}
                <div className="mt-5">
                    <h2 className="text-center mb-4" style={{color: "green"}}>Plants</h2>
                    <div className="row">
                        {plants.map((plant) => (
                            <div className="col-xl-4 col-lg-6 col-md-6 mb-4" key={plant.id}>
                                <div className="card shadow-sm h-100">
                                    <img src={server_url + plant.photo} className="card-img-top"
                                         style={{height: 250, objectFit: 'cover'}} alt={plant.name}/>
                                    <div className="card-body">
                                        <h5 className="card-title">{plant.name}</h5>
                                        <p className="card-text">{plant.description}</p>
                                        <p className="text-success fw-bold">₹{plant.price}</p>
                                        <button
                                            type="button"
                                            onClick={() => deletePlant(plant.id)}
                                            className="btn btn-outline-danger btn-sm mt-2"
                                        >
                                            DELETE
                                        </button>
                                        {/*<button type='button' onClick={() => deletePlant(plant.id)}*/}
                                        {/*        className="tp-btn-border-sm btn-outline-danger w-50 m-2">DELETE*/}
                                        {/*</button>*/}
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Manage_Plants;
