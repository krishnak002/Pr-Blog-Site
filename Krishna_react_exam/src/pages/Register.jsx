import React from "react";

const Register = () => {
    return (
        <div className="container mt-5">

            <h2>Register Page</h2>
            <input
                type="text"
                placeholder="Name"
                className="form-control mb-3"
            />
            <input
                type="email"
                placeholder="Email"
                className="form-control mb-3"
            />

            <input
                type="password"
                placeholder="Password"
                className="form-control mb-3"
            />
            <button className='btn btn-dark'>
                Register
            </button>

        </div>
    );
};

export default Register;