import React from "react";

const Login = () => {
    return (
        <div className="container mt-5">

            <h2>Login Page</h2>
            <input
                type="text"
                placeholder="Email"
                className="form-control mb-3"
            />
            <input
                type="password"
                placeholder="Password"
                className="form-control mb-3"
            />
            <button className="btn btn-dark">
                Login
            </button>

        </div>
    );
};

export default Login;