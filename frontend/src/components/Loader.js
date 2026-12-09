import React from 'react';

function Loader() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

export default Loader;
