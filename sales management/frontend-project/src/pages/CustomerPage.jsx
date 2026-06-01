export default function CustomerPage({ customerForm, setCustomerForm, saveCustomer, customers }) {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl bg-white shadow p-4">
        <h2 className="text-xl font-semibold mb-3">Add Customer</h2>
        {[
          { key: 'firstName', label: 'First Name' },
          { key: 'lastName', label: 'Last Name' },
          { key: 'telephone', label: 'Telephone' },
          { key: 'address', label: 'Address' }
        ].map((field) => (
          <input
            key={field.key}
            className="w-full border p-2 rounded mb-2"
            placeholder={field.label}
            value={customerForm[field.key]}
            onChange={(e) => setCustomerForm({ ...customerForm, [field.key]: e.target.value })}
          />
        ))}
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={saveCustomer}>Save Customer</button>
      </div>
      <div className="rounded-xl bg-white shadow p-4 overflow-auto">
        <h2 className="text-xl font-semibold mb-3">Customer List</h2>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-3 py-2 text-left">Customer #</th>
              <th className="px-3 py-2 text-left">First Name</th>
              <th className="px-3 py-2 text-left">Last Name</th>
              <th className="px-3 py-2 text-left">Telephone</th>
              <th className="px-3 py-2 text-left">Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {customers.map((item) => (
              <tr key={item.customerNumber}>
                <td className="px-3 py-2">{item.customerNumber}</td>
                <td className="px-3 py-2">{item.firstName}</td>
                <td className="px-3 py-2">{item.lastName}</td>
                <td className="px-3 py-2">{item.telephone}</td>
                <td className="px-3 py-2">{item.address}</td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="5" className="px-3 py-4 text-center text-slate-500">No customers recorded yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
