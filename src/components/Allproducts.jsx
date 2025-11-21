import React from 'react'

const Allproducts = ({ products = [] }) => {
  return (
    <div className="p-6">

      <h2 className="text-center text-2xl  text-red-600 ">
        View All Products
      </h2>

      <div className="flex">
        <table className="w-full  bg-white">
          
          <thead className="bg-blue-100">
            <tr>
              <th className="py-3 px-4  font-bold">Id</th>
              <th className="py-3 px-4 font-bold">Name</th>
              <th className="py-3 px-4  font-bold">Category</th>
              <th className="py-3 px-4  font-bold">Price</th>
              <th className="py-3 px-4  font-bold">Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p, index) => (
              <tr 
                key={p.id}
               
              >
                <td className="py-3 px-4">{p.id}</td>
                <td className="py-3 px-4">{p.name}</td>
                <td className="py-3 px-4">{p.category}</td>
                <td className="py-3 px-4 ">{p.price}</td>
                <td className="py-3 px-4">{p.stock}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default Allproducts
