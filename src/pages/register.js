import React from 'react';

function Register() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: '100%', maxWidth: '450px', borderRadius: '15px' }}>
        <h3 className="text-center mb-4">Create a New Account</h3>

        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input type="text" className="form-control" id="name" placeholder="Enter your full name" />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" placeholder="Enter email" />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" placeholder="Create a password" />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm your password" />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-success">Register</button>
          </div>
        </form>

        <div className="text-center mt-3">
          <small>Already have an account? <a href="/login">Login here</a></small>
        </div>
      </div>
    </div>
  );
}

export default Register;
