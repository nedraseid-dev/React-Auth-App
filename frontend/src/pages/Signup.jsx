import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ fullname: '', username: '', email: '', phoneNumber: '', password: '', location: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await signup(form);
    if (result.success) {
      navigate('/home');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: '50px auto', padding: 20 }}>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <input name="fullname" placeholder="Full Name" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        <input name="username" placeholder="Username" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        <input name="phoneNumber" placeholder="Phone Number" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        <input name="location" placeholder="Location" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required style={{ width: '100%', marginBottom: 10, padding: 8 }} />
        {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
        <button type="submit" disabled={loading} style={{ width: '100%', padding: 8 }}>{loading ? 'Creating...' : 'Sign Up'}</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}