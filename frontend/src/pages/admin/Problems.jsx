import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {server_url,getCookie} from '../../utils/script.jsx';

const Problems = () => {
    const [plants, setPlants] = useState([]);
    const [problems, setProblems] = useState([]);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const token = getCookie('adminToken');
    const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    };

    const inputStyle = {
        border: '1px solid #ced4da',
        borderRadius: '4px',
        padding: '10px',
        fontSize: '16px',
        width: '100%',
    };

    const issues = [
        "Yellowing leaves", "Wilting", "Brown leaf tips", "Dropping leaves", "Stunted growth",
        "Root rot", "Leaf spots", "Pests (aphids, mealybugs, etc.)", "Mold or mildew",
        "Leggy or stretched growth", "Discolored leaves", "Dry, crispy leaves"
    ];

    const fetchPlants = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewplant`, {headers});
            setPlants(res.data.records || []);
        } catch (err) {
            toast.error('Failed to fetch plants');
        }
    };

    const fetchProblems = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewProblem`, {headers});
            setProblems(res.data.records || []);
        } catch (err) {
            toast.error('Failed to fetch problems');
        }
    };

    const onSubmit = async (data) => {
        try {
            const res = await axios.post(`${server_url}/admin/addProblem`, data, {headers});
            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                reset();
                fetchProblems();
            }
        } catch (err) {
            toast.error('Error adding problem');
        }
    };

    const deleteProblem = async (id) => {
        try {
            const res = await axios.delete(`${server_url}/admin/delete_problem/${id}`, {headers});
            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                fetchProblems();
            }
        } catch (err) {
            toast.error('Error deleting problem');
        }
    };

    useEffect(() => {
        fetchPlants();
        fetchProblems();
    }, []);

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

            <div className="container my-5">
                <div className="card shadow-lg p-5" style={styles.card}>
                    <h2 className="text-center mb-4" style={styles.heading}>Manage Problems</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Plant</label>
                            <select className="w-100 form-select" {...register("plantId", {required: true})}>
                                <option value="">Select Plant</option>
                                {plants.map((plant) => (
                                    <option key={plant.id} value={plant.id}>{plant.name}</option>
                                ))}
                            </select>
                            {errors.plantId && <p className="text-danger">Plant is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Issue</label>
                            <select className="w-100 form-select" {...register("issue", {required: true})}>
                                <option value="">-- Select an Issue --</option>
                                {issues.map((issue, idx) => (
                                    <option key={idx} value={issue}>{issue}</option>
                                ))}
                            </select>
                            {errors.issue && <p className="text-danger">Issue is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                {...register("description", {required: true})}
                                className="form-control"
                                rows="6"
                                style={{resize: 'vertical'}}
                            />
                            {errors.description && <p className="text-danger">Description is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Solution of Problem</label>
                            <input
                                type="text"
                                className="form-control"
                                {...register("solution", {required: true})}
                            />
                            {errors.solution && <p className="text-danger">Solution is required</p>}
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

                <div className="container mt-4 ">
                    <table className="table table-striped table-bordered table-hover ">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>PLANT NAME</th>
                            <th>ISSUE</th>
                            <th>DESCRIPTION</th>
                            <th>SOLUTION</th>
                            <th>DELETE</th>
                        </tr>
                        </thead>
                        <tbody>
                        {problems.map((p) => (
                            <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.plant?.name}</td>
                                <td>{p.issue}</td>
                                <td>{p.description}</td>
                                <td>{p.solution}</td>
                                <td>
                                    <button className="btn btn-danger" onClick={() => deleteProblem(p.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

const styles = {
    card: {
        backgroundColor: 'white',
        color: 'black',
        borderRadius: '20px',

        boxShadow: '0px 0px 20px rgba(76, 175, 80, 0.3)'
    },
    heading: {
        color: '#4CAF50',
        fontWeight: 'bold',
        textShadow: '1px 1px 8px rgba(76, 175, 80, 0.7)'
    }
};

export default Problems;
