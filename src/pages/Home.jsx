import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    const [error, setError] = useState({});

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });
        setError({ ...error, [name]: "" });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let errorObj = {};
        const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (formData.name.trim() === "") {
            errorObj.name = "Name is required";
        }

        if (!emailRgx.test(formData.email)) {
            errorObj.email = "Enter valid email";
        }

        if (formData.department === "") {
            errorObj.department = "Select department";
        }

        if (formData.salary === "" || Number(formData.salary) <= 0) {
            errorObj.salary = "Enter valid salary";
        }

        setError(errorObj);

        if (Object.keys(errorObj).length > 0) return;

        const oldData = JSON.parse(localStorage.getItem("employees")) || [];

        const newEmployee = {
            id: Date.now(),
            ...formData
        };

        const updatedData = [...oldData, newEmployee];

        localStorage.setItem("employees", JSON.stringify(updatedData));
        setFormData({
            name: "",
            email: "",
            department: "",
            salary: ""
        });

        toast.success("Employee Added Successfully!");
        navigate("/view");
    };

    return (
        <div
            className="bg-gray-100 px-4 flex items-center justify-center"
            style={{ minHeight: "calc(100vh - 72px)" }} >
            <div className="max-w-lg w-full bg-white shadow-lg rounded-2xl p-8">

                <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
                    Add Employee
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 ${error.name
                                ? "border-red-500 focus:ring-red-400"
                                : "focus:ring-blue-400"
                                }`}
                        />
                        {error.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 ${error.email
                                ? "border-red-500 focus:ring-red-400"
                                : "focus:ring-blue-400"
                                }`}
                        />
                        {error.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Department</label>
                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 ${error.department
                                ? "border-red-500 focus:ring-red-400"
                                : "focus:ring-blue-400"
                                }`} >
                            <option value="">Select Department</option>
                            <option value="HR">HR</option>
                            <option value="IT">IT</option>
                            <option value="Finance">Finance</option>
                            <option value="Marketing">Marketing</option>
                        </select>
                        {error.department && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.department}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Salary</label>
                        <input
                            type="number"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 ${error.salary
                                ? "border-red-500 focus:ring-red-400"
                                : "focus:ring-blue-400"
                                }`}
                        />
                        {error.salary && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.salary}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Home;