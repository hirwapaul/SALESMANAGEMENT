export default function NavBar({ page, setPage, onLogout }) {
  const pages = ['customer', 'product', 'sales', 'reports'];
  return (
    <nav className="bg-white shadow p-4 flex flex-wrap items-center justify-between gap-2">
      <div className="font-bold text-lg">SRMS</div>
      <div className="flex flex-wrap gap-2">
        {pages.map((item) => (
          <button
            key={item}
            className={`px-3 py-2 rounded ${page === item ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}
            onClick={() => setPage(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
        <button className="px-3 py-2 rounded bg-red-500 text-white" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}
