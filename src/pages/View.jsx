import React, { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const View = () => {
    const [employees, setEmployees] = useState([]);
    const [deletedEmployees, setDeletedEmployees] = useState([]);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("employees")) || [];
        const deleted = JSON.parse(localStorage.getItem("deletedEmployees")) || [];

        setEmployees(data);
        setDeletedEmployees(deleted);
    }, []);

    const handleDelete = (id) => {
        const deletedData = employees.find((emp) => emp.id === id);
        if (!deletedData) return;

        const updatedData = employees.filter((emp) => emp.id !== id);
        const updatedDeleteData = [...deletedEmployees, deletedData];

        localStorage.setItem("employees", JSON.stringify(updatedData));
        localStorage.setItem("deletedEmployees", JSON.stringify(updatedDeleteData));

        setEmployees(updatedData);
        setDeletedEmployees(updatedDeleteData);
    };

    const handlePermanentDelete = (id) => {
        if (!window.confirm("Permanently delete this employee?")) return;

        const updateData = deletedEmployees.filter((emp) => emp.id !== id);

        localStorage.setItem("deletedEmployees", JSON.stringify(updateData));
        setDeletedEmployees(updateData);
    };

    const handleRestore = (id) => {
        const restoreData = deletedEmployees.find((emp) => emp.id === id);
        if (!restoreData) return;

        const updatedDeleted = deletedEmployees.filter((emp) => emp.id !== id);

        const isExist = employees.some((emp) => emp.id === restoreData.id);

        const updatedEmployees = isExist
            ? employees
            : [...employees, restoreData];

        localStorage.setItem("employees", JSON.stringify(updatedEmployees));
        localStorage.setItem("deletedEmployees", JSON.stringify(updatedDeleted));

        setEmployees(updatedEmployees);
        setDeletedEmployees(updatedDeleted);
    };

    return (
        <>
            <div className="gradient">
                <div className="p-4 sm:p-6">
                    <div className="container mx-auto space-y-6 sm:space-y-10">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                            <h2 className="text-xl sm:text-2xl font-bold">Employee List</h2>
                            <Link
                                to="/"
                                className="w-full sm:w-auto text-center px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">
                                + Add Employee
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-[600px] w-full border text-sm sm:text-base">
                                <thead>
                                    <tr className="bg-gray-200">
                                        <th className="p-2">Name</th>
                                        <th className="p-2">Email</th>
                                        <th className="p-2">Department</th>
                                        <th className="p-2">Salary</th>
                                        <th className="p-2">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.length > 0 ? (
                                        employees.map((emp) => (
                                            <tr key={emp.id} className="text-center border-t">
                                                <td className="p-2">{emp.name}</td>
                                                <td className="p-2 break-words">{emp.email}</td>
                                                <td className="p-2">{emp.department}</td>
                                                <td className="p-2">{emp.salary}</td>
                                                <td className="p-2">
                                                    <div className="flex flex-col sm:flex-row justify-center items-center gap-2">
                                                        <Link
                                                            to={`/edit/${emp.id}`}
                                                            className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
                                                            Edit
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(emp.id)}
                                                            className="px-3 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center text-gray-500">
                                                No Data Found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-14">
                    <div className="container mx-auto space-y-6 sm:space-y-10">
                        <h2 className="text-xl sm:text-2xl font-bold mb-4">
                            Recently Deleted
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-[600px] w-full border text-sm sm:text-base">
                                <thead>
                                    <tr className="bg-gray-200">
                                        <th className="p-2">Name</th>
                                        <th className="p-2">Email</th>
                                        <th className="p-2">Department</th>
                                        <th className="p-2">Salary</th>
                                        <th className="p-2">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {deletedEmployees.length > 0 ? (
                                        deletedEmployees.map((emp) => (
                                            <tr key={emp.id} className="text-center border-t">
                                                <td className="p-2">{emp.name}</td>
                                                <td className="p-2 break-words">{emp.email}</td>
                                                <td className="p-2">{emp.department}</td>
                                                <td className="p-2">{emp.salary}</td>
                                                <td className="p-2">
                                                    <div className="flex flex-col sm:flex-row justify-center items-center gap-2">
                                                        <button
                                                            onClick={() => handleRestore(emp.id)}
                                                            className="px-3 py-1 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition">
                                                            Restore
                                                        </button>

                                                        <button
                                                            onClick={() => handlePermanentDelete(emp.id)}
                                                            title="Delete Permanently"
                                                            className="p-2 rounded-full border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition">
                                                            <FiTrash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center text-gray-500">
                                                No Deleted Data
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default View;