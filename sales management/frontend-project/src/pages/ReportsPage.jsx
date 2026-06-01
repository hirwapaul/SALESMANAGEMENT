export default function ReportsPage({ reportPeriod, setReportPeriod, fetchReport, report }) {
  return (
    <section className="grid gap-4 lg:grid-cols-1">
      <div className="rounded-xl bg-white shadow p-4">
        <h2 className="text-xl font-semibold mb-3">Reports</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {['all', 'daily', 'weekly', 'monthly'].map((value) => (
            <button
              key={value}
              className={`px-3 py-2 rounded ${reportPeriod === value ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}
              onClick={() => setReportPeriod(value)}
            >
              {value === 'all' ? 'All' : value}
            </button>
          ))}
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded mb-4" onClick={fetchReport}>Load Report</button>
        <div className="overflow-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-3 py-2 text-left">Invoice</th>
                <th className="px-3 py-2 text-left">Customer</th>
                <th className="px-3 py-2 text-left">Product</th>
                <th className="px-3 py-2 text-left">Date</th>
                <th className="px-3 py-2 text-left">Payment</th>
                <th className="px-3 py-2 text-left">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {report.length > 0 ? (
                report.map((item) => (
                  <tr key={item.invoiceNumber}>
                    <td className="px-3 py-2">{item.invoiceNumber}</td>
                    <td className="px-3 py-2">{item.firstName} {item.lastName}</td>
                    <td className="px-3 py-2">{item.productName}</td>
                    <td className="px-3 py-2">{item.salesDate}</td>
                    <td className="px-3 py-2">{item.paymentMethod}</td>
                    <td className="px-3 py-2">{item.totalAmountPaid}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-3 py-4 text-center text-slate-500">No report records for this period.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
