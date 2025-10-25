import React from 'react';
import Address from './components/Address.jsx';
import About from './components/About.jsx';
import FavoriteSubject from './components/FavoriteSubject.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 mt-4">ข้อมูลนักศึกษา</h1>
      <div className="w-full max-w-xl">
        <About /> 
        <Address />
        <FavoriteSubject />
      </div>
    </div>
  )
}

export default App;