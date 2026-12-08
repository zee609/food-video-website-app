import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './auth.css';
import axios from 'axios';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');

    const Businessname = event.target.Businessname.value.trim();
    const name = event.target.name.value.trim();
    const email = event.target.email.value.trim();
    const password = event.target.password.value;
    const phonenumber = event.target.phonenumber.value.trim();
    const address = event.target.address.value.trim();

    if (!address) {
      setErrorMsg('Please enter a valid address.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/food-Partner/register',
        { Businessname, name, email, password, phonenumber, address },
        { withCredentials: true }
      );
      console.log(response.data);
      navigate('/create-food');
    } catch (error) {
      const data = error.response?.data;
      setErrorMsg(typeof data === 'string' ? data : data?.message || 'Registration failed.');
      console.error('Registration failed:', error);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <Link className="auth-brand" to="/" aria-label="Foodpartner home">
          <span className="auth-brand-mark" aria-hidden="true">f</span>
          <span>foodpartner</span>
        </Link>

        <div className="auth-heading">
          <p className="auth-audience">FOR FOOD PARTNERS</p>
          <h1 id="register-title">Bring your business onboard</h1>
          <p className="auth-description">Join local customers looking for their next favorite.</p>
        </div>

        {errorMsg && <p className="auth-error" role="alert">{errorMsg}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="business-name">Business Name</label>
            <input
              id="business-name"
              name="Businessname"
              type="text"
              autoComplete="organization"
              placeholder="Business Name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="partner-name">Name</label>
            <input
              id="partner-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Name"
              required
            />
          </div>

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
              autoComplete="new-password"
              placeholder="Password"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="phonenumber">Phone number</label>
            <input
              id="phonenumber"
              name="phonenumber"
              type="tel"
              autoComplete="tel"
              placeholder="Phone number"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              name="address"
              type="text"
              autoComplete="street-address"
              placeholder="Address"
              required
            />
          </div>

          <button className="auth-submit" type="submit">Create account</button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/user/login">Sign in</Link>
        </div>
      </section>
    </main>
  );
};

export default FoodPartnerRegister;