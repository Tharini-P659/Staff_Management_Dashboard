const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const filePath = path.join(__dirname, "data", "staff_data.json");

//read data
function readData() {
  try {
    if (!fs.existsSync(filePath)) {
      const initialData = { staff: [] };
      fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2));
      return initialData;
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");

    const parsedData = fileContent ? JSON.parse(fileContent) : { staff: [] };

    if (!parsedData.staff) {
      parsedData.staff = [];
    }

    return parsedData;
  } catch (error) {
    console.error("Error reading file:", error);
    return { staff: [] };
  }
}

//Write data
function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Create staff using POST method
app.post("/addStaff", (req, res) => {
  const { st_id, name, email, phone, role, username, password } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email are required" });
  }

  const data = readData(); 

  const newStaff = {
    st_id,
    name,
    email,
    phone,
    role: role || "Employee" || "Manager" || "HR",
    username,
    password,
  };

  data.staff.push(newStaff); 
  writeData(data); 
  res.status(201).json({ message: "Staff created successfully", newStaff });
});

//Read Staff data using GET method
app.get("/allStaff", (req, res) => {
  const data = readData();
  res.status(200).json(data.staff);
});

//read Single Staff data by :id 
app.get("/staff/:id", (req, res) => {
  const data = readData();
  const staff = data.staff.find((s) => s.id === req.params.id);

  if (!staff) {
    return res.status(404).json({ message: "Staff not found" });
  }

  res.status(200).json(staff);
});

//Update Staff using PUT method
app.put("/upStaff/:id", (req, res) => {
  const { name, email, phone, role, username, password } = req.body;

  const data = readData();

  // Find index of staff
  const index = data.staff.findIndex((s) => s.st_id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Staff not found" });
  }

  data.staff[index] = {
    ...data.staff[index],
    name: name || data.staff[index].name,
    email: email || data.staff[index].email,
    phone: phone || data.staff[index].phone,
    role: role || data.staff[index].role,
    username: username || data.staff[index].username,
    password: password || data.staff[index].password,
  };

  writeData(data);

  res.status(200).json({
    message: "Staff updated successfully",
    updatedStaff: data.staff[index],
  });
});

//Delete Staff
app.delete("/delStaff/:id", (req, res) => {
  const data = readData();

  const filteredStaff = data.staff.filter(
    (s) => s.st_id !== req.params.id,
  );

  if (filteredStaff.length === data.staff.length) {
    return res.status(404).json({ message: "Staff not found" });
  }

  data.staff = filteredStaff;
  writeData(data);

  res
    .status(200)
    .json({
      message: "Staff deleted successfully",
      CurrentStaff: filteredStaff,
    });
});

//Admin login using POST method
app.post("/adminLogin", (req, res) => {
  const { email, password } = req.body;

  const data = readData();

  const admin = data.admin;

  if (admin.email === email && admin.password === password) {
    return res.status(200).json({
      message: "Login successful",
      user: {
        ad_id: admin.ad_id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  }

  return res.status(401).json({ message: "Invalid email or password" });
});

app.post("/staff-login", (req, res) => {
  const { username, password } = req.body;
  const data = readData();

  const staff = data.staff.find(
    (s) => s.username === username && s.password === password,
  );

  if (staff) {
    return res.status(200).json({
      message: "Login successful",
      user: {
        st_id: staff.st_id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        username: staff.username,
      },
    });
  }

  return res.status(401).json({ message: "Invalid username or password" });
});

// ========================================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
