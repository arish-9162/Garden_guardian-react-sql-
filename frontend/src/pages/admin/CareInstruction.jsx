import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { server_url, getCookie } from "../../utils/script.jsx";

const CareInstruction = () => {
    const [plants, setPlants] = useState([]);
    const [instructions, setInstructions] = useState([]);

    const token = getCookie('adminToken');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        fetchPlants();
        fetchInstructions();
    }, []);

    const fetchPlants = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewplant`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPlants(res.data.records);
        } catch (err) {
            toast.error('Failed to fetch plants');
        }
    };

    const fetchInstructions = async () => {
        try {
            const res = await axios.get(`${server_url}/admin/viewInstruction`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setInstructions(res.data.records);
        } catch (err) {
            toast.error('Failed to fetch care instructions');
        }
    };

    const onSubmit = async (data) => {
        try {
            const res = await axios.post(`${server_url}/admin/addPlantInstruction`, data, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            });
            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                reset(); // Clear form
                fetchInstructions();
            }
        } catch (e) {
            toast.error(e.message);
        }
    };

    const deleteCareInstruction = async (id) => {
        try {
            const res = await axios.delete(`${server_url}/admin/delete_care_instruction/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.error) {
                toast.error(res.data.message);
            } else {
                toast.success(res.data.message);
                fetchInstructions();
            }
        } catch (e) {
            toast.error(e.message);
        }
    };

    const errorClass = (fieldName) => errors[fieldName] ? 'border border-danger' : '';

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
                <div className="card p-5 shadow-lg" style={{borderRadius: '20px', }}>
                    <h2 className="text-center mb-4 text-success fw-bold">Manage Care Instruction</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Plant</label>
                            <select
                                className={`form-select input-style ${errorClass('plantId')}`}
                                {...register("plantId", {required: true})}
                            >
                                <option value=''>Select Plant</option>
                                {plants.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                            {errors.plantId && <p className="text-danger">Plant is required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Watering Frequency</label>
                            <select
                                className={`form-select input-style ${errorClass('watering_frequency')}`}
                                {...register("watering_frequency", {required: true})}
                            >
                                <option value="">-- Select Frequency --</option>
                                <option value="daily">Daily</option>
                                <option value="every-2-days">Every 2 Days</option>
                                <option value="twice-a-week">Twice a Week</option>
                                <option value="weekly">Weekly</option>
                                <option value="biweekly">Every 2 Weeks</option>
                                <option value="monthly">Monthly</option>
                                <option value="as-needed">As Needed</option>
                            </select>
                            {errors.watering_frequency && <p className="text-danger">Watering Frequency is Required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Light Requirement</label>
                            <select
                                className={`form-select input-style ${errorClass('light_requirement')}`}
                                {...register("light_requirement", {required: true})}
                            >
                                <option value=''>Select Light Requirement</option>
                                <option value='low'>Low</option>
                                <option value='medium'>Medium</option>
                                <option value='high'>High</option>
                            </select>
                            {errors.light_requirement && <p className="text-danger">Light Requirement is Required </p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Temperature Range</label>
                            <select
                                className={`form-select input-style ${errorClass('temperature_range')}`}
                                {...register("temperature_range", {required: true})}
                            >
                                <option value="">-- Select Temperature Range --</option>
                                <option value="below-0">Below 0°C</option>
                                <option value="0-10">0°C – 10°C</option>
                                <option value="11-20">11°C – 20°C</option>
                                <option value="21-30">21°C – 30°C</option>
                                <option value="31-40">31°C – 40°C</option>
                                <option value="above-40">Above 40°C</option>
                            </select>
                            {errors.temperature_range && <p className="text-danger">Temperature Range is Required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Humidity Level</label>
                            <select
                                className={`form-select input-style ${errorClass('humidity_level')}`}
                                {...register("humidity_level", {required: true})}
                            >
                                <option value="">-- Select Humidity Level --</option>
                                <option value="low">Low (0% – 30%)</option>
                                <option value="moderate">Moderate (31% – 60%)</option>
                                <option value="high">High (61% – 80%)</option>
                                <option value="very-high">Very High (81% – 100%)</option>
                            </select>
                            {errors.humidity_level && <p className="text-danger">Humidity Level is Required</p>}
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Fertilization Schedule</label>
                            <select
                                className={`form-select input-style ${errorClass('fertilization_schedule')}`}
                                {...register("fertilization_schedule", {required: true})}
                            >
                                <option value=''>Select Fertilization Schedule</option>
                                <option value="Every 2–4 weeks">Every 2–4 weeks</option>
                                <option value="Every 1–3 weeks">Every 1–3 weeks</option>
                                <option value="Every 4–6 weeks">Every 4–6 weeks</option>
                                <option value="Rarely or not at all">Rarely or not at all</option>
                            </select>
                            {errors.fertilization_schedule &&
                                <p className="text-danger">Fertilization Schedule is Required</p>}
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

                <div className="mt-5">
                    <table className="table table-striped table-bordered">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>PLANT NAME</th>
                            <th>WATERING FREQUENCY</th>
                            <th>LIGHT REQUIREMENT</th>
                            <th>TEMPERATURE RANGE</th>
                            <th>HUMIDITY LEVEL</th>
                            <th>FERTILIZATION SCHEDULE</th>
                            <th>ACTION</th>
                        </tr>
                        </thead>
                        <tbody>
                        {instructions.map(x => (
                            <tr key={x.id}>
                                <td>{x.id}</td>
                                <td>{x.plant?.name}</td>
                                <td>{x.watering_frequency}</td>
                                <td>{x.light_requirement}</td>
                                <td>{x.temperature_range}</td>
                                <td>{x.humidity_level}</td>
                                <td>{x.fertilization_schedule}</td>
                                <td>
                                    <button className="btn btn-danger"
                                            onClick={() => deleteCareInstruction(x.id)}>Delete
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

export default CareInstruction;
