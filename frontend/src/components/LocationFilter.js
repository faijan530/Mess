import React from 'react';


function LocationFilter({ onChange }) {
  return (
    <select onChange={(e) => onChange(e.target.value)}>
      <option value="">All Locations</option>
      <option value="Wakad">Wakad</option>
      <option value="Akurdi">Akurdi</option>
      <option value="Hinjewadi">Hinjewadi</option>
    </select>
  );
}

export default LocationFilter;
