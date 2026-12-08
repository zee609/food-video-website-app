import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './auth.css';
import axios from 'axios';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    const email = event.target.email.value.trim();
    const password = event.target.password.value;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/food-Partner/login',
        { email, password },
        { withCredentials: true }
      );
      console.log(response.data);
      navigate('/');
    } catch (error) {
      const data = error.response?.data;
      setErrorMsg(typeof data === 'string' ? data : data?.message || 'Login failed.');
      console.error('Login failed:', error);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <Link className="auth-brand" to="/" aria-label="Foodpartner home">
          <span className="auth-brand-mark" aria-hidden="true">f</span>
          <span>foodpartner</span>
        </Link>

        <div className="auth-heading">
          <p className="auth-audience">FOR FOOD PARTNERS</p>
          <h1 id="login-title">Login to your account</h1>
          <p className="auth-description">A better meal is just around the corner.</p>
        </div>

        {errorMsg && <p className="auth-error" role="alert">{errorMsg}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              required
            />
          </div>

          <button className="auth-submit" type="submit">Sign in</button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account? <Link to="/food-partner/register">Create account</Link>
        </div>
      </section>
    </main>
  );
};

export default FoodPartnerLogin;