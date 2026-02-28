import React, { useState } from 'react';
import { login, register } from '../services/api';
import { useNavigate } from 'react-router-dom';


const AuthPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  // if already logged in, forward to dashboard
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const data = JSON.parse(atob(token.split('.')[1]));
        if (data && data.role) {
          navigate(data.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
        }
      } catch (err) {
        // ignore invalid token
        console.warn('Invalid token in localStorage', err);
      }
    }
  }, [navigate]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [secret, setSecret] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);


    try {
      let result;
      if (isRegister) {
        result = await register(name, email, password, role, secret);
      } else {
        result = await login(email, password);
      }
      onLogin(result.token);
      // redirect based on role parsed from token
      const data = JSON.parse(atob(result.token.split('.')[1]));
      if (data.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="brand">Smart Feedback System</h1>
        <h2>{isRegister ? 'Register' : 'Login'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="input-group">
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          {isRegister && (
            <div className="input-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}
          {isRegister && role === 'admin' && (
            <div className="input-group">
              <label>Secret Code</label>
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                required
              />
            </div>
          )}
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
        </form>
        <div className="auth-toggle">
          <button onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
