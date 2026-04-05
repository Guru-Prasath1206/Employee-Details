const Department = require('../model/DeptModel');

const createDept = async (req, res) => {
    try {
        const dept = new Department(req.body);
        const savedDept = await dept.save();
        res.status(201).json(savedDept);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getDepts = async (req, res) => {
    try {
        const depts = await Department.find().select("Department");
        const departmentNames = depts.map(dept => dept.Department);
        res.json(departmentNames);            
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createDept, getDepts };