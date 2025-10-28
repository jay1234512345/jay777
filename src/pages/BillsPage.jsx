import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { bills } from '../mockData.js'

export default function BillsPage() {
  const [data] = useState(bills)

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Bills</h1>
        <Link
          to="/bills/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Bill
        </Link>
      </div>

      <table className="min-w-full border border-gray-300 bg-white">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Bill ID</th>
            <th className="border px-4 py-2 text-left">Customer</th>
            <th className="border px-4 py-2 text-left">Phone</th>
            <th className="border px-4 py-2 text-left">Products</th>
            <th className="border px-4 py-2 text-left">Total ($)</th>
          </tr>
        </thead>
        <tbody>
          {data.map(b => (
            <tr key={b.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{b.bill_id}</td>
              <td className="border px-4 py-2">{b.customer}</td>
              <td className="border px-4 py-2">{b.phone}</td>

              {/* ✅ แสดงสินค้าในบิล พร้อมลิงก์ไปยัง ProductForm */}
              <td className="border px-4 py-2">
                {b.products.map((p, i) => (
                  <div key={i}>
                    <Link
                      to={`/products/${p.product_id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {p.name}
                    </Link>{' '}
                    × {p.qty} (${p.price * p.qty})
                  </div>
                ))}
              </td>

              <td className="border px-4 py-2 font-semibold">{b.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
