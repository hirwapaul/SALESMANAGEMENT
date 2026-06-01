export default function SalesPage({ saleForm, setSaleForm, saveSale, customers, products, sales, updateSale, deleteSale }) {
  return (
    <section className="grid gap-4 lg:grid-cols-1">
      <div className="rounded-xl bg-white shadow p-4">
        <h2 className="text-xl font-semibold mb-3">Record Sale</h2>
        <select className="w-full border p-2 rounded mb-2" value={saleForm.customerNumber} onChange={(e) => setSaleForm({ ...saleForm, customerNumber: e.target.value })}>
          <option value="">Select customer</option>
          {customers.map((item) => (
            <option key={item.customerNumber} value={item.customerNumber}>{item.firstName} {item.lastName}</option>
          ))}
        </select>
        <select className="w-full border p-2 rounded mb-2" value={saleForm.productCode} onChange={(e) => setSaleForm({ ...saleForm, productCode: e.target.value })}>
          <option value="">Select product</option>
          {products.map((item) => (
            <option key={item.productCode} value={item.productCode}>{item.productName}</option>
          ))}
        </select>
        <input type="date" className="w-full border p-2 rounded mb-2" placeholder="Sales Date" value={saleForm.salesDate} onChange={(e) => setSaleForm({ ...saleForm, salesDate: e.target.value })} />
        <input className="w-full border p-2 rounded mb-2" placeholder="Payment Method" value={saleForm.paymentMethod} onChange={(e) => setSaleForm({ ...saleForm, paymentMethod: e.target.value })} />
        <input type="number" className="w-full border p-2 rounded mb-2" placeholder="Quantity" value={saleForm.quantity} onChange={(e) => setSaleForm({ ...saleForm, quantity: Number(e.target.value) })} />
        <input type="number" step="0.01" className="w-full border p-2 rounded mb-2" placeholder="Total Amount" value={saleForm.totalAmountPaid} onChange={(e) => setSaleForm({ ...saleForm, totalAmountPaid: Number(e.target.value) })} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={saveSale}>Save Sale</button>
      </div>
      <div className="rounded-xl bg-white shadow p-4 overflow-auto">
        <h2 className="text-xl font-semibold mb-3">Sales List</h2>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left">Invoice</th>
              <th className="px-3 py-2 text-left">Customer</th>
              <th className="px-3 py-2 text-left">Product</th>
              <th className="px-3 py-2 text-left">Date</th>
              <th className="px-3 py-2 text-left">Payment</th>
              <th className="px-3 py-2 text-left">Total</th>
              <th className="px-3 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {sales.length > 0 ? (
              sales.map((item) => (
                <tr key={item.invoiceNumber}>
                  <td className="px-3 py-2">{item.invoiceNumber}</td>
                  <td className="px-3 py-2">{item.firstName} {item.lastName}</td>
                  <td className="px-3 py-2">{item.productName}</td>
                  <td className="px-3 py-2">{item.salesDate}</td>
                  <td className="px-3 py-2">{item.paymentMethod}</td>
                  <td className="px-3 py-2">{item.totalAmountPaid}</td>
                  <td className="px-3 py-2 flex gap-2">
                    <button className="bg-yellow-500 text-white px-2 py-1 rounded" onClick={() => updateSale(item.invoiceNumber)}>Update</button>
                    <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => deleteSale(item.invoiceNumber)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-3 py-4 text-center text-slate-500">No sales recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
