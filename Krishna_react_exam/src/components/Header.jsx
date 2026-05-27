import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <Link className="navbar-brand" to="/">
                    Recipe<span style={{color : "gray"}}>Book</span>
                </Link>

                <div className="navbar-nav d-flex align-items-center">

                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    <Link className="nav-link" to="/recipe">
                        Recipes
                    </Link>

                    <Link className="nav-link" to="/addrecipe">
                        Add Recipe
                    </Link>

                    <div className="nav-item dropdown ms-3">
                        <Link
                            className="nav-link dropdown-toggle text-white"
                            to="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Profile
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <Link className="dropdown-item" to="/login">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link className="dropdown-item" to="/register">
                                    Register
                                </Link>
                            </li>
                            <li>
                                <Link className="dropdown-item" to="/">
                                    Logout
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Header;