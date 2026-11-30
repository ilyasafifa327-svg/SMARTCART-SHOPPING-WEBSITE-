import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import Checkout from './pages/Checkout'

function RouteTracker(){const location=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'});document.title=location.pathname==='/shop'?'Shop | SMARTCART':'SMARTCART — Discover More. Shop Better.'},[location.pathname]);return null}
export default function App(){return <><RouteTracker/><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/login" element={<Login/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="*" element={<main className="container page-shell empty-state"><h2>Page not found.</h2><a className="btn btn-dark" href="/">Return home</a></main>}/></Routes><Footer/></>}
