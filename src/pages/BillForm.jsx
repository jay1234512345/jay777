import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { bills, products } from '../mockData.js'

export default function BillForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const existing = bills.find(b => b.id === Number(id))

  const [form, setForm] = useState(
    existing || {
      bill_id: '',
      customer: '',
      phone: '',
      products: [], // ✅ เพิ่มสินค้าที่อยู่ในบิล
      total: 0
    }
  )

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const addProduct = e => {
    const productId = Number(e.target.value)
    const product = products.find(p => p.id === productId)
    if (product && !form.products.some(p => p.id === productId)) {
      const updatedProducts = [...form.products, product]
      const total = updatedProducts.reduce((sum, p) => sum + p.price, 0)
      setForm({ ...form, products: updatedProducts, total })
    }
  }

  const removeProduct = id => {
    const updatedProducts = form.products.filter(p => p.id !== id)
    const total = updatedProducts.reduce((sum, p) => sum + p.price, 0)
    setForm({ ...form, products: updatedProducts, total })
  }

  const submit = e => {
    e.preventDefault()
    if (!existing) {
      form.id = Date.now()
      bills.push(form)
    } else {
      const i = bills.findIndex(b => b.id === existing.id)
      bills[i] = form
    }
    nav('/bills')
  }

  return (
    <form onSubmit={submit} className="max-w-lg mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        {existing ? 'Edit Bill' : 'New Bill'}
      </h2>

      <label className="block mb-1">Bill ID</label>
      <input
        name="bill_id"
        value={form.bill_id}
        onChange={change}
        className="border p-2 w-full mb-2"
        placeholder="Enter Bill ID (e.g. B001)"
      />

      <label className="block mb-1">Customer</label>
      <input
        name="customer"
        value={form.customer}
        onChange={change}
        className="border p-2 w-full mb-2"
        placeholder="Customer Name"
      />

      <label className="block mb-1">Phone</label>
      <input
        name="phone"
        value={form.phone}
        onChange={change}
        className="border p-2 w-full mb-2"
        placeholder="Phone Number"
      />

      {/* ✅ เลือกสินค้า */}
      <label className="block mb-1">Add Product</label>
      <select onChange={addProduct} className="border p-2 w-full mb-2">
        <option value="">-- Select Product --</option>
        {products.map(p => (
          <option key={p.id} value={p.id}>
            {p.name} (${p.price})
          </option>
        ))}
      </select>

      {/* ✅ แสดงรายการสินค้าในบิล */}
      {form.products.length > 0 && (
        <div className="mb-3">
          <h3 className="font-bold mb-2">Products in Bill:</h3>
          <ul className="border rounded p-2">
            {form.products.map(p => (
              <li key={p.id} className="flex justify-between mb-1">
                <span>
                  {p.name} — ${p.price}
                </span>
                <button
                  type="button"
                  onClick={() => removeProduct(p.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="font-bold mb-3">Total: ${form.total}</div>

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Save Bill
      </button>
    </form>
  )
}
