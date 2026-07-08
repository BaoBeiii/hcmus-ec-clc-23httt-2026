import React from 'react'
import { Link } from 'react-router-dom'


// define tyoe for products
type Product = {
    id: number;
    name: string;
    price: number;
}

const ProductItem: React.FC<Product> = (props: Product) => {
    return (
        <div>
            {`${props.id}. ${props.name}. ${props.price}`} - <Link to={`${props.id}`}>View Details</Link>
        </div>
    )
}

export default ProductItem;