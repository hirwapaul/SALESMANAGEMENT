import { useEffect, useState } from 'react';
import axios from 'axios';
import LoginPage from './pages/LoginPage';
import CustomerPage from './pages/CustomerPage';
import ProductPage from './pages/ProductPage';
import SalesPage from './pages/SalesPage';
import ReportsPage from './pages/ReportsPage';
import NavBar from './components/NavBar';

const api = 'http://localhost:6004/api';

function App() {
  const [page, setPage] = useState('login');
  const [token, setToken] = useState(null);
  const [message, setMessage] = useState('');

  const [customerForm, setCustomerForm] = useState({ firstName: '', lastName: '', telephone: '', address: '' });
  const [productForm, setProductForm] = useState({ productCode: '', productName: '', quantitySold: 0, unitPrice: 0 });
  const [saleForm, setSaleForm] = useState({ customerNumber: '', productCode: '', salesDate: '', paymentMethod: '', quantity: 1, totalAmountPaid: 0 });
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [report, setReport] = useState([]);
  const [reportPeriod, setReportPeriod] = useState('all');

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  const fetchData = async () => {
    try {
      const [c, p, s] = await Promise.all([
        axios.get(`${api}/customers`),
        axios.get(`${api}/products`),
        axios.get(`${api}/sales`)
      ]);
      setCustomers(c.data);
      setProducts(p.data);
      setSales(s.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  useEffect(() => {
    if (token && page === 'reports') {
      fetchReport();
    }
  }, [page, reportPeriod, token]);

  const handleLogin = async () => {
    try {
      await axios.post(`${api}/login`, loginForm);
      setToken('logged');
      setPage('customer');
      setMessage('Login successful');
    } catch (err) {
      setMessage('Login failed');
    }
  };

  const handleRegister = async () => {
    try {
      await axios.post(`${api}/register`, loginForm);
      setMessage('User created! Now login.');
    } catch (err) {
      setMessage('Registration failed');
    }
  };

  const saveCustomer = async () => {
    try {
      await axios.post(`${api}/customers`, customerForm);
      setMessage('Customer saved');
      setCustomerForm({ firstName: '', lastName: '', telephone: '', address: '' });
      fetchData();
    } catch (err) {
      setMessage('Save failed');
    }
  };

  const saveProduct = async () => {
    try {
      await axios.post(`${api}/products`, productForm);
      setMessage('Product saved');
      setProductForm({ productCode: '', productName: '', quantitySold: 0, unitPrice: 0 });
      fetchData();
    } catch (err) {
      setMessage('Save failed');
    }
  };

  const saveSale = async () => {
    try {
      await axios.post(`${api}/sales`, saleForm);
      setMessage('Sale saved');
      setSaleForm({ customerNumber: '', productCode: '', salesDate: '', paymentMethod: '', quantity: 1, totalAmountPaid: 0 });
      fetchData();
    } catch (err) {
      setMessage('Save failed');
    }
  };

  const deleteSale = async (invoiceNumber) => {
    try {
      await axios.delete(`${api}/sales/${invoiceNumber}`);
      setMessage('Sale deleted');
      fetchData();
    } catch (err) {
      setMessage('Delete failed');
    }
  };

  const updateSale = async (invoiceNumber) => {
    try {
      const sale = sales.find((s) => s.invoiceNumber === invoiceNumber);
      if (!sale) return;
      await axios.put(`${api}/sales/${invoiceNumber}`, {
        customerNumber: sale.customerNumber,
        productCode: sale.productCode,
        salesDate: sale.salesDate,
        paymentMethod: sale.paymentMethod,
        quantity: sale.quantity,
        totalAmountPaid: sale.totalAmountPaid
      });
      setMessage('Sale updated');
      fetchData();
    } catch (err) {
      setMessage('Update failed');
    }
  };

  const fetchReport = async () => {
    try {
      const res = await axios.get(`${api}/reports?period=${reportPeriod}`);
      setReport(res.data);
      setMessage('Report loaded');
    } catch (err) {
      setMessage('Report failed');
    }
  };

  const handleLogout = () => {
    setToken(null);
    setPage('login');
    setMessage('Logged out');
  };

  if (page === 'login') {
    return (
      <LoginPage
        loginForm={loginForm}
        setLoginForm={setLoginForm}
        handleLogin={handleLogin}
        handleRegister={handleRegister}
        message={message}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <NavBar page={page} setPage={setPage} onLogout={handleLogout} />
      <div className="p-4 space-y-4">
        <div className="rounded-xl bg-white shadow p-4">
          <p className="text-sm text-slate-500">{message}</p>
        </div>

        {page === 'customer' && (
          <CustomerPage
            customerForm={customerForm}
            setCustomerForm={setCustomerForm}
            saveCustomer={saveCustomer}
            customers={customers}
          />
        )}

        {page === 'product' && (
          <ProductPage
            productForm={productForm}
            setProductForm={setProductForm}
            saveProduct={saveProduct}
            products={products}
          />
        )}

        {page === 'sales' && (
          <SalesPage
            saleForm={saleForm}
            setSaleForm={setSaleForm}
            saveSale={saveSale}
            customers={customers}
            products={products}
            sales={sales}
            updateSale={updateSale}
            deleteSale={deleteSale}
          />
        )}

        {page === 'reports' && (
          <ReportsPage
            reportPeriod={reportPeriod}
            setReportPeriod={setReportPeriod}
            fetchReport={fetchReport}
            report={report}
          />
        )}
      </div>
    </div>
  );
}

export default App;
