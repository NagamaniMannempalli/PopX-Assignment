import React from 'react';
import '../styles.css';

const AccountSettings = () => {
  return (
    <div className="page-container">
      <div style={{ paddingBottom: '20px', borderBottom: '1px solid #e0e0e0' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 20px 0' }}>Account Settings</h2>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <img 
              src="/image.png" 
              alt="Marry Doe" 
              style={{ width: '72px', height: '72px', borderRadius: '50%' }} 
            />
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              backgroundColor: '#6A0DAD',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            }}>
              <span style={{ color: '#fff', fontSize: '14px' }}>&#x1F4F7;</span> {/* Camera icon */}
            </div>
          </div>
          <div style={{ marginLeft: '16px' }}>
            <h3 style={{ margin: '0', fontSize: '18px', fontWeight: 'bold' }}>Marry Doe</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#666' }}>Marry@Gmail.com</p>
          </div>
        </div>
        <p style={{ marginTop: '24px', fontSize: '14px', color: '#666' }}>
          Lorem ipsum dolor sit amet. Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
};

export default AccountSettings;