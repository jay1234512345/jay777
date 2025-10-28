import React from 'react'
import { Link } from 'react-router-dom'
export default function Nav() {
  return (<nav className="bg-blue-600 text-white p-4 flex justify-between">
    <h1 className="font-bold text-lg">React Vite</h1>
    <div className="space-x-4">
      <Link to="/">Home</Link>
      <Link to="/users">Users</Link>
      <Link to="/products">Products</Link>
      <Link to="/bills">Bills</Link>
    </div></nav>)
}