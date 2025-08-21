const express = require('express');
const { registerEmployee, loginEmployee } = require('../controllers/employeeController');

const router = express.Router();

router.post('/register', registerEmployee);  // POST /api/employees
router.post('/login', loginEmployee); // POST /api/employees/login

module.exports = router;
