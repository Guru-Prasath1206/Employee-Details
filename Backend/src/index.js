require("dotenv").config();
const express = require('express');
const connectDB = require('../src/config/db');
const employeeRoutes = require('../src/router/EmployeeRoutes');

const deptRoutes = require('../src/router/DeptRoutes');
const designationRoutes = require('../src/router/DesignationRoutes');
const cors=require("cors");
const app = express();

connectDB();

app.use(express.json());
app.use(cors());
app.use('/api/departments', deptRoutes);
app.use('/api/designations', designationRoutes);
app.use('/api/employees', employeeRoutes);


const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});