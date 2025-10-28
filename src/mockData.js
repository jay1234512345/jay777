// ✅ mockData.js (อัปเดตล่าสุด)

export const users = [
  {
    id: 1,
    users_id: 'U001',
    name: 'Alice',
    lastname: 'Johnson',
    email: 'alice@example.com',
    phone: '020-12345678',
    password: '1234',
  },
  {
    id: 2,
    users_id: 'U002',
    name: 'Bob',
    lastname: 'Smith',
    email: 'bob@example.com',
    phone: '020-87654321',
    password: '5678',
  },
]

export const categories = [
  { category_id: 'C001', name: 'Electronics' },
  { category_id: 'C002', name: 'Accessories' },
]

export const products = [
  {
    id: 1,
    product_id: 'P001',
    name: 'Laptop',
    detail: 'High performance laptop',
    price: 1200,
    category_id: 'C001',
    category: 'Electronics',
    users_id: 'U001', // 🔗 สินค้านี้เป็นของ Alice
    bills: ['B001'], // 🔗 อยู่ใน Bill B001
  },
  {
    id: 2,
    product_id: 'P002',
    name: 'Wireless Mouse',
    detail: 'Ergonomic wireless mouse',
    price: 25,
    category_id: 'C002',
    category: 'Accessories',
    users_id: 'U002', // 🔗 ของ Bob
    bills: ['B001', 'B002'],
  },
  {
    id: 3,
    product_id: 'P003',
    name: 'Keyboard',
    detail: 'Mechanical keyboard with RGB',
    price: 75,
    category_id: 'C002',
    category: 'Accessories',
    users_id: 'U001',
    bills: ['B002'],
  },
]

export const bills = [
  {
    id: 1,
    bill_id: 'B001',
    user_id: 'U001', // 🔗 บิลนี้ของ Alice
    customer: 'Alice Johnson',
    phone: '020-12345678',
    products: [
      { product_id: 'P001', name: 'Laptop', qty: 1, price: 1200 },
      { product_id: 'P002', name: 'Wireless Mouse', qty: 2, price: 25 },
      { product_id: 'P004', name: 'ນົມ', qty: 3, price: 5 },
    ],
    total: 1250,
  },
  {
    id: 2,
    bill_id: 'B002',
    user_id: 'U002', // 🔗 บิลนี้ของ Bob
    customer: 'Bob Smith',
    phone: '020-87654321',
    products: [
      { product_id: 'P002', name: 'Wireless Mouse', qty: 1, price: 25 },
      { product_id: 'P003', name: 'Keyboard', qty: 1, price: 75 },
        { product_id: 'P004', name: 'ນົມ', qty: 2, price: 5 },
    ],
    total: 100,
  },
]
