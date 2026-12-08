const AuthPage = ({ audience, title, description, fields, submitLabel, footer }) => (
  <main className="auth-page">
    <section className="auth-card" aria-labelledby="auth-title">
      <a className="auth-brand" href="/" aria-label="Foodpartner home">
        <span className="auth-brand-mark" aria-hidden="true">f</span>
        <span>foodpartner</span>
      </a>

      <div className="auth-heading">
        <p className="auth-audience">{audience}</p>
        <h1 id="auth-title">{title}</h1>
        <p className="auth-description">{description}</p>
      </div>

      <form className="auth-form">
        {fields.map(({ id, label, type, autoComplete }) => (
          <div className="auth-field" key={id}>
            <label htmlFor={id}>{label}</label>
            <input
              id={id}
              name={id}
              type={type}
              autoComplete={autoComplete}
              placeholder={label}
              required
            />
          </div>
        ))}
        <button className="auth-submit" type="button">{submitLabel}</button>
      </form>

      <div className="auth-footer">{footer}</div>
    </section>
  </main>
)

export default AuthPage
