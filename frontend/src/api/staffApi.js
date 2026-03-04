import axios from "axios";

const BASE_URL = "http://localhost:5000";

// GET all staff
export const getAllStaff = () => axios.get(`${BASE_URL}/allStaff`);

// GET single staff
export const getStaffById = (id) => axios.get(`${BASE_URL}/staff/${id}`);

// POST - add new staff
export const addStaff = (staffData) => axios.post(`${BASE_URL}/addStaff`, staffData);

// PUT - update staff
export const updateStaff = (id, staffData) => axios.put(`${BASE_URL}/upStaff/${id}`, staffData);

// DELETE - delete staff
export const deleteStaff = (id) => axios.delete(`${BASE_URL}/delStaff/${id}`);
