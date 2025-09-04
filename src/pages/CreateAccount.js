import React, { useState } from 'react';
import '../styles.css';

const CreateAccount = ({ onNavigate }) => {
  const [isAgency, setIsAgency] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic
    onNavigate('accountSettings');
  };

  return (
    <div className="page-container create-account-container">
      <h1 className="text-title">Create your<br />PopX account</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: '32px', flexGrow: 1 }}>
        
        <div className="form-group">
          <label htmlFor="fullName">
            Full Name<span className="required">*</span>
          </label>
          <input type="text" id="fullName" placeholder="Marry Doe" required />
        </div>

        <div className="form-group">
          <label htmlFor="phone">
            Phone number<span className="required">*</span>
          </label>
          <input type="tel" id="phone" placeholder="1234567890" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email address<span className="required">*</span>
          </label>
          <input type="email" id="email" placeholder="marry@gmail.com" required />
        </div>

        <div className="form-group">
          <label htmlFor="password">
            Password<span className="required">*</span>
          </label>
          <input type="password" id="password" placeholder="Enter password" required />
        </div>

        <div className="form-group">
          <label htmlFor="companyName">Company name</label>
          <input type="text" id="companyName" placeholder="Company name" />
        </div>

        <div className="form-group">
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            Are you an Agency?<span className="required">*</span>
          </p>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <label style={{ color: '#000', marginRight: '24px', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="agency" 
                value="yes" 
                checked={isAgency} 
                onChange={() => setIsAgency(true)} 
                style={{ marginRight: '8px', accentColor: '#6A0DAD' }}
              /> 
              Yes
            </label>
            <label style={{ color: '#000', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="agency" 
                value="no" 
                checked={!isAgency} 
                onChange={() => setIsAgency(false)}
                style={{ marginRight: '8px', accentColor: '#6A0DAD' }}
              /> 
              No
            </label>
          </div>
        </div>

        <div style={{ flexGrow: 1 }} />
        <button type="submit" className="btn btn-primary" style={{ marginTop: 'auto' }}>
          Create Account
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;
