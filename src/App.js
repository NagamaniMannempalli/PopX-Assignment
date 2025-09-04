import React, { useState } from 'react';
import Welcome from './pages/Welcome';
import CreateAccount from './pages/CreateAccount';
import SignIn from './pages/SignIn';
import AccountSettings from './pages/AccountSettings';
import './styles.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('welcome');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <Welcome onNavigate={handleNavigate} />;
      case 'createAccount':
        return <CreateAccount onNavigate={handleNavigate} />;
      case 'signIn':
        return <SignIn onNavigate={handleNavigate} />;
      case 'accountSettings':
        return <AccountSettings />;
      default:
        return <Welcome onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      {renderPage()}
    </div>
  );
};

export default App;