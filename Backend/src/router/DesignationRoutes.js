const express = require('express');
const router = express.Router();

const designationController = require('../controller/DesignationController');

router.post('/', designationController.createDesignation);


router.get('/', designationController.getDesignations);

module.exports = router;