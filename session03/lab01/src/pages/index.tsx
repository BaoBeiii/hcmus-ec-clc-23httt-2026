import React from 'react';
import { Footer } from '../components/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from '../components/Header';
import { NavBar } from '../components/NavBar';
import { About } from './About';
import { Home } from './Home';
import { Products } from './Products';

export const Pages: React.FC = () => {
    return (
        <>
            <Header />
                <BrowserRouter>
                    <NavBar />
                    <Routes>
                        <Route index element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/products" element={<Products />} />
                    </Routes>
                </BrowserRouter>
            <Footer />
        </>
    )
}