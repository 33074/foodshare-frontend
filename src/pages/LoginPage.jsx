import React from 'react';
import LoginForm from '../components/auth/LoginForm';

// Styles for the form container
const formContainerStyle = {
  maxWidth: '400px',
  margin: '2rem auto',
  padding: '2rem',
  border: '1px solid #ddd',
  borderRadius: '8px',
  backgroundColor: '#fafafa',
};

const LoginPage = () => {
  return (
    <div className="container">
      <div style={formContainerStyle}>
        <h2>Sign In</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
