export default function LoginPage({ loginForm, setLoginForm, handleLogin, handleRegister, message }) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">SRMS Login</h1>
        <input
          className="w-full border p-2 rounded mb-2"
          placeholder="Username"
          value={loginForm.username}
          onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
        />
        <input
          type="password"
          className="w-full border p-2 rounded mb-2"
          placeholder="Password"
          value={loginForm.password}
          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
        />
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleLogin}>Login</button>
          <button className="bg-slate-600 text-white px-4 py-2 rounded" onClick={handleRegister}>Register</button>
        </div>
        <p className="mt-4 text-sm text-red-600">{message}</p>
      </div>
    </div>
  );
}
