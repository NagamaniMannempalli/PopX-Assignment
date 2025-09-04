import React from 'react';
import '../styles.css';

const SignIn = ({ onNavigate }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNavigate('accountSettings');
  };

  return (
    <div className="page-container">
      <h1 className="text-title">Signin to your<br />PopX account</h1>
      <p className="text-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: '32px', flexGrow: 1 }}>
        
        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter email address"
            required
          />
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
            required
          />
        </div>

        <div style={{ flexGrow: 1 }} />
        <button
          type="submit"
          className="btn btn-disabled"
          style={{ marginTop: 'auto' }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default SignIn;
