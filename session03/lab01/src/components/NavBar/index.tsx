import React from 'react';

import "./style.css";
import { Link } from 'react-router-dom';

export const NavBar: React.FC = () => {
    return (
        <ul className="nav">
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/products">Products</Link>
            </li>
            <li>
                <Link to="/about">About</Link>
            </li>
        </ul>
    )
}