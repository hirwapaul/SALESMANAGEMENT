export default function ProductPage({ productForm, setProductForm, saveProduct, products }) {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl bg-white shadow p-4">
        <h2 className="text-xl font-semibold mb-3">Add Product</h2>
        {[
          { key: 'productCode', label: 'Product Code' },
          { key: 'productName', label: 'Product Name' }
        ].map((field) => (
          <input
            key={field.key}
            className="w-full border p-2 rounded mb-2"
            placeholder={field.label}
            value={productForm[field.key]}
            onChange={(e) => setProductForm({ ...productForm, [field.key]: e.target.value })}
          />
        ))}
        <input
          type="number"
          className="w-full border p-2 rounded mb-2"
          placeholder="Quantity Sold"
          value={productForm.quantitySold}
          onChange={(e) => setProductForm({ ...productForm, quantitySold: Number(e.target.value) })}
        />
        <input
          type="number"
          step="0.01"
          className="w-full border p-2 rounded mb-2"
          placeholder="Unit Price"
          value={productForm.unitPrice}
          onChange={(e) => setProductForm({ ...productForm, unitPrice: Number(e.target.value) })}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={saveProduct}>Save Product</button>
      </div>
      <div className="rounded-xl bg-white shadow p-4 overflow-auto">
        <h2 className="text-xl font-semibold mb-3">Product List</h2>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left">Code</th>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Quantity</th>
              <th className="px-3 py-2 text-left">Unit Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {products.map((item) => (
              <tr key={item.productCode}>
                <td className="px-3 py-2">{item.productCode}</td>
                <td className="px-3 py-2">{item.productName}</td>
                <td className="px-3 py-2">{item.quantitySold}</td>
                <td className="px-3 py-2">{item.unitPrice}</td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="4" className="px-3 py-4 text-center text-slate-500">No products recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
