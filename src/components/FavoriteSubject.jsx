import React from 'react';

const FavoriteSubject = () => {
  return (
    <div className="border border-gray-300 p-4 mb-6 rounded-lg shadow-lg bg-white">
      <h2 className="text-xl font-semibold mb-2 text-indigo-700">3. วิชาที่ชอบเรียน </h2>
      <ol className="list-decimal list-inside pl-4 space-y-1">
        <li>English</li>
        <li>FrontEnd</li>
        <li>Sleeping</li>
      </ol>
    </div>
  )
}

export default FavoriteSubject;