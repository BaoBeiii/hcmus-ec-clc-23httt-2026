import React from "react"
import { Routes, Route } from 'react-router-dom'

import './style.css'
import { CreateProduct } from "./CreateProduct"
import { ListOfProducts } from "./ListOfProducts"
import { DetailOfProduct } from "./DetailOfProduct"

const Products: React.FC = () => {
    return(
        <div className='product'>
            <Routes>
                <Route index element={ <ListOfProducts /> } />
                <Route path=":id" element={ <DetailOfProduct /> } />
                <Route path="new" element={ <CreateProduct /> } />
            </Routes>
        </div>
    )
}

export default Products