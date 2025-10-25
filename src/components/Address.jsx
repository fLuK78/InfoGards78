import React from 'react';

const Address = () => {
  return (
    <div className="border border-gray-300 p-4 mb-6 rounded-lg shadow-lg bg-white">
      <h2 className="text-xl font-semibold mb-2 text-indigo-700">2. ข้อมูลเกี่ยวกับที่อยู่</h2>
      <p><span className="font-medium">บ้านเลขที่:</span> 126 หมู่ 1</p>
      <p><span className="font-medium">ตำบล:</span> บางเลน</p>
      <p><span className="font-medium">อำเภอ:</span> บางเลน</p>
      <p><span className="font-medium">จังหวัด:</span> นครปฐม</p>
    </div>
  )
}

export default Address;