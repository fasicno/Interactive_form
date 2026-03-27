import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import SuccessMessage from './components/SuccessMessage';

function App() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <>
      <div className="background-animation"></div>
      <div className="container">
        <div className={`form-wrapper ${isSuccess ? 'form-success' : ''}`}>
          <RegistrationForm onSuccess={() => setIsSuccess(true)} isSuccess={isSuccess} />
          <SuccessMessage onReset={() => setIsSuccess(false)} />
        </div>
      </div>
    </>
  );
}

export default App;
