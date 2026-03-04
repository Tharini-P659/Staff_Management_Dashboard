import { useState } from "react";
import axios from "axios";

const AddStaff = () => {
  const [form, setForm] = useState({
    st_id:    "",
    name:     "",
    email:    "",
    phone:    "",
    role:     "Employee",
    username: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  //Handles input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validate form before submitting
  const validate = () => {
    if (!form.st_id)                      return "Staff ID is required";
    if (!form.name)                       return "Name is required";
    if (!form.email)                      return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Invalid email format";
    if (!/^\d{10}$/.test(form.phone))     return "Phone must be 10 digits";
    if (!form.username)                   return "Username is required";
    if (form.password.length < 6)         return "Password must be at least 6 characters";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // validation check
    const validationError = validate();
    if (validationError) return setError(validationError);

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/addStaff", form);

      setSuccess(`Staff "${res.data.newStaff.name}" added successfully!`);

     
      setForm({
        st_id:    "",
        name:     "",
        email:    "",
        phone:    "",
        role:     "Employee",
        username: "",
        password: ""
      });

    } catch (err) {
      setError(err.response?.data?.message || "Failed to add staff. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Add New Staff</h2>

      {/*Error message */}
      {error   && <p style={{ color: "red"   }}>{error}</p>}

      {/* Success message */}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>

        <label>Staff ID</label><br />
        <input
          name="st_id"
          placeholder="e.g. 003"
          value={form.st_id}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Name</label><br />
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Email</label><br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Phone</label><br />
        <input
          name="phone"
          placeholder="10-digit phone"
          maxLength="10"
          value={form.phone}
          onChange={handleChange}
        /><br /><br />

        <label>Role</label><br />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="Manager">Manager</option>
          <option value="HR">HR</option>
          <option value="Employee">Employee</option>
        </select><br /><br />

        <label>Username</label><br />
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        /><br /><br />

        <label>Password</label><br />
        <input
          type="password"
          name="password"
          placeholder="Min 6 characters"
          value={form.password}
          onChange={handleChange}
          required
        /><br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Staff"}
        </button>

      </form>
    </div>
  );
};

export default AddStaff;