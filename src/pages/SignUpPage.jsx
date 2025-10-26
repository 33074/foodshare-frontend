import React from 'react';
import SignUpForm from '../components/auth/SignUpForm';

// Styles for the form container
const formContainerStyle = {
  maxWidth: '400px',
  margin: '2rem auto',
  padding: '2rem',
  border: '1px solid #ddd',
  borderRadius: '8px',
  backgroundColor: '#fafafa',
};

const SignUpPage = () => {
  return (
    <div className="container">
      <div style={formContainerStyle}>
        <h2>Create Account</h2>
        <SignUpForm />
      </div>
    </div>
  );
};

export default SignUpPage;
