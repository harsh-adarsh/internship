import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Sign in</h1>
      <form onSubmit={handleSubmit} style={{ width: '300px', margin: '20px auto', padding: '20px', border: '2px solid black', backgroundColor: '#eee' }}>
        {error && <div style={{ color: 'red', border: '1px solid red', padding: '5px', marginBottom: '10px', backgroundColor: 'pink' }}>{error}</div>}
        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label><br/>
          <input
            type="email"
            required
            style={{ width: '90%', padding: '5px', border: '1px solid gray' }}
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Password: </label><br/>
          <input
            type="password"
            required
            style={{ width: '90%', padding: '5px', border: '1px solid gray' }}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <button
            type="submit"
            style={{ padding: '8px 20px', backgroundColor: 'blue', color: 'white', border: '2px solid darkblue', cursor: 'pointer' }}
          >
            Sign in
          </button>
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link to="/register" style={{ color: 'blue' }}>
            Click here to Sign up
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
