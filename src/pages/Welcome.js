import React from 'react';
import '../styles.css';

const Welcome = ({ onNavigate }) => {
  return (
    <div className="page-container" style={{ justifyContent: 'flex-end' }}>
      <div>
        <h1 className="text-title">Welcome to PopX</h1>
        <p className="text-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <div style={{ marginTop: '32px' }}>
          <button className="btn btn-primary" onClick={() => onNavigate('createAccount')}>
            Create Account
          </button>
          <button className="btn btn-secondary" style={{ marginTop: '16px' }} onClick={() => onNavigate('signIn')}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;