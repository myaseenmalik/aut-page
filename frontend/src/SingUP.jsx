import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './SingUp.css'; // Import the CSS file

function SignUp() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  const handelSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/api/employees/register', { name, email, password })
      .then((result) => {
        console.log(result.data);
        navigate('/login');
      })
      .catch((err) => {
        console.log(err);
        alert('Registration failed');
      });
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Create Account</h2>

        <form onSubmit={handelSubmit} className="signup-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button type="submit" className="signup-btn">Register</button>
        </form>

        <p className="login-link">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
