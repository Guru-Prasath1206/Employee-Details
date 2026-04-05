const express = require('express');
const router = express.Router();

const deptController = require('../controller/DeptController');


router.post('/', deptController.createDept);



router.get('/', deptController.getDepts);

module.exports = router;