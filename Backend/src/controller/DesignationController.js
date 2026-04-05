const Designation = require('../model/DesignationModel');

const createDesignation = async (req, res) => {
    try {
        const designation = new Designation(req.body);
        const savedDesignation = await designation.save();
        res.status(201).json(savedDesignation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getDesignations = async (req, res) => {
    try {
        const desigs = await Designation.find()
            .populate('department', 'Department')  
            .select('Designation department');

        res.json(desigs);      
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createDesignation, getDesignations };