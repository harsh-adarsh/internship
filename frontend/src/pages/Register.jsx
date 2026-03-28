import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState(null);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register(name, email, password, role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to register');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit} style={{ width: '300px', margin: '20px auto', padding: '20px', border: '2px solid black', backgroundColor: '#eee' }}>
        {error && <div style={{ color: 'red', border: '1px solid red', padding: '5px', marginBottom: '10px', backgroundColor: 'pink' }}>{error}</div>}
        <div style={{ marginBottom: '15px' }}>
          <label>Full Name: </label><br/>
          <input type="text" required style={{ width: '90%', padding: '5px', border: '1px solid gray' }} placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label><br/>
          <input type="email" required style={{ width: '90%', padding: '5px', border: '1px solid gray' }} placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password: </label><br/>
          <input type="password" required style={{ width: '90%', padding: '5px', border: '1px solid gray' }} placeholder="Password (min 6 char)" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Role: </label><br/>
          <select style={{ width: '95%', padding: '5px', border: '1px solid gray' }} value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <button type="submit" style={{ padding: '8px 20px', backgroundColor: 'blue', color: 'white', border: '2px solid darkblue', cursor: 'pointer' }}>Sign up</button>
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link to="/login" style={{ color: 'blue' }}>Already have an account? Sign in</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
