import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import UsersPage from './pages/UsersPage.jsx'
import UserForm from './pages/UserForm.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductForm from './pages/ProductForm.jsx'
import BillsPage from './pages/BillsPage.jsx'
import BillForm from './pages/BillForm.jsx'
function App(){return(<div className="flex flex-col min-h-screen"><Nav/><main className="flex-1 p-4"><Routes><Route path="/" element={<Home/>}/><Route path="/users" element={<UsersPage/>}/><Route path="/users/new" element={<UserForm/>}/><Route path="/users/:id" element={<UserForm/>}/><Route path="/products" element={<ProductsPage/>}/><Route path="/products/new" element={<ProductForm/>}/><Route path="/products/:id" element={<ProductForm/>}/><Route path="/bills" element={<BillsPage/>}/><Route path="/bills/new" element={<BillForm/>}/><Route path="/bills/:id" element={<BillForm/>}/></Routes></main><Footer/></div>)}
export default App