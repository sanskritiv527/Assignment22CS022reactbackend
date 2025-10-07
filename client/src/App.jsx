import React, { useState } from 'react';

function App() {
  // State for forms and messages
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success', 'error'

  const API_URL = 'http://localhost:3000'; // Your Node.js server URL

  // --- Handle Signup ---
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: signupUsername, password: signupPassword }),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage(result.message);
        setMessageType('success');
        setSignupUsername('');
        setSignupPassword('');
      } else {
        setMessage(result.message || 'An error occurred.');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Could not connect to the server.');
      setMessageType('error');
    }
  };

  // --- Handle Login ---
  const handleLogin = async (e) => {
    e.preventDefault();
     try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage(result.message);
        setMessageType('success');
        setLoginUsername('');
        setLoginPassword('');
      } else {
        setMessage(result.message || 'An error occurred.');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Could not connect to the server.');
      setMessageType('error');
    }
  };
  
  const messageBoxClass = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    '': 'min-h-[50px]'
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen font-sans">
      <div className="w-full max-w-4xl mx-auto p-8 bg-white rounded-2xl shadow-lg flex flex-col md:flex-row md:space-x-12">
        
        {/* Left Side: Welcome Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 md:mb-0">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Code Academy Portal</h1>
            <p className="text-gray-600">Please sign up or log in to continue.</p>
            {/* Message display area */}
            <div className={`mt-6 text-center text-sm font-medium p-3 rounded-lg transition-all duration-300 ${messageBoxClass[messageType]}`}>
              {message}
            </div>
        </div>

        {/* Right Side: Forms */}
        <div className="w-full md:w-1/2 flex flex-col sm:flex-row sm:space-x-8">
             {/* Signup Form */}
            <div className="flex-1 mb-8 sm:mb-0">
                <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">Signup Door</h2>
                <form onSubmit={handleSignup} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Username</label>
                        <input type="text" value={signupUsername} onChange={(e) => setSignupUsername(e.target.value)} required className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Password</label>
                        <input type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"/>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition shadow-md">Sign Up</button>
                </form>
            </div>

            {/* Login Form */}
            <div className="flex-1">
                <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">Login Door</h2>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Username</label>
                        <input type="text" value={loginUsername} onChange={(e) => setLoginUsername(e.target.value)} required className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Password</label>
                        <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"/>
                    </div>
                    <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition shadow-md">Log In</button>
                </form>
            </div>
        </div>

      </div>
    </div>
  );
}

export default App;
