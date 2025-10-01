import React from 'react';

const BorrowerSidebar = () => {
  const navigateTo = (page) => {
    if (page === 'borrow') {
      window.history.pushState({}, '', '/borrow');
      window.location.reload();
    } else if (page === 'borrowed-books') {
      window.history.pushState({}, '', '/borrower/borrowed-books');
      window.location.reload();
    }
  };

  const isActive = (path) => {
    return window.location.pathname === path;
  };

  return (
    <div className="w-16 bg-gray-800 flex flex-col items-center py-6 space-y-6">
      {/* Logo */}
      <div className="w-10 h-10 rounded-full flex items-center justify-center p-1">
        <img 
          src="/image/group.png" 
          alt="Logo" 
          className="w-full h-full object-contain"
        />
      </div>
      
      {/* Navigation Icons */}
      <div className="flex flex-col space-y-4">
        {/* Book Icon - Mượn sách */}
        <button 
          onClick={() => navigateTo('borrow')}
          className={`p-3 rounded-lg transition-colors ${
            isActive('/borrow') 
              ? 'bg-white text-gray-800' 
              : 'text-white hover:bg-gray-700'
          }`}
          title="Mượn sách"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
          </svg>
        </button>
        
        {/* Document Icon - Danh sách đã mượn */}
        <button 
          onClick={() => navigateTo('borrowed-books')}
          className={`p-3 rounded-lg transition-colors ${
            isActive('/borrower/borrowed-books') 
              ? 'bg-white text-gray-800' 
              : 'text-white hover:bg-gray-700'
          }`}
          title="Danh sách đã mượn"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
          </svg>
        </button>
      </div>
      
      {/* Collapse/Expand Button */}
      <div className="mt-auto">
        <button className="p-2 text-white hover:bg-gray-700 rounded-lg transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default BorrowerSidebar;
