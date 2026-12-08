import { Link } from 'react-router-dom';
import './auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const UserRegister = () => {
  const navigate = useNavigate()
  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const password = event.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register', { fullName: name, email, password },
      {
        withCredentials: true

      });
    console.log(response.data);
    navigate('/');
  }
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <Link className="auth-brand" to="/" aria-label="Foodpartner home">
          <span className="auth-brand-mark" aria-hidden="true">f</span>
          <span>foodpartner</span>
        </Link>

        <div className="auth-heading">
          <p className="auth-audience">FOR CUSTOMERS</p>
          <h1 id="register-title">Create your account</h1>
          <p className="auth-description">A better meal is just around the corner.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Full name"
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

          <button className="auth-submit" type="submit">Create account</button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/user/login">Sign in</Link>
        </div>
      </section>
    </main>
  );
}

export default UserRegister;