import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

import data from '../../../data/data.json'

type Product = {
    id: number;
    name: string;
    price:  number;
}

export const DetailOfProduct: React.FC = () => {
    const param = useParams()
    const obj: Product = data.filter(item => item.id == parseInt(param.id!))[0]
    console.log(param)
    return (
        <div>
            <ul>
                <li>ID: {obj.id}</li>
                <li>Name: {obj.name}</li>
                <li>Price: {obj.price}$</li>
            </ul>
            <Link to='/products'>Go to List of Products</Link>
        </div>
    )
}