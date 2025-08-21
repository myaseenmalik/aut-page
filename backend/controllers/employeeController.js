const Employee = require('../models/Employee');

// Register
const registerEmployee = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const newEmployee = new Employee({ name, email, password });
        await newEmployee.save();
        res.json({ message: 'Registration successful' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Login
const loginEmployee = async (req, res) => {
    const { email, password } = req.body;
    try {
        const employee = await Employee.findOne({ email });
        if (!employee) return res.status(400).json({ message: 'User not found' });

        if (employee.password === password) {
            return res.json('successful');
        } else {
            return res.status(400).json({ message: 'Invalid password' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { registerEmployee, loginEmployee };
