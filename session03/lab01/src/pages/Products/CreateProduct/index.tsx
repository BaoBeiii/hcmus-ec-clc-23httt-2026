import React from 'react';
import { Link } from 'react-router-dom';


export const CreateProduct : React.FC = () => {
    return (
        <>
            <h3>Create new Product</h3>
            <form action='g'>
                <fieldset>
                    <legend>Product information</legend>
                    <div>
                        <label>Product name:</label>
                        <input type="text" placeholder="Enter name of Product"/>
                    </div>
                    <div>
                        <label>Product price:</label>
                        <input type="text" placeholder="Enter price of Product"/>
                    </div>
                    <div>
                        <button type="submit">Create Product</button>
                        <Link to="/products">
                            <button type="button">Cancel</button>
                        </Link>
                    </div>
                </fieldset>
            </form>
        </>
    )
}