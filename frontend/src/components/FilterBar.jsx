import React from "react";

export default function FilterBar({ filters, setFilters }) {
  return (
    <div className="filters">
      <input
        placeholder="Search..."
        value={filters.q}
        onChange={(e) => setFilters({ ...filters, q: e.target.value })}
      />
      <input
        type="number"
        placeholder="Min Price"
        value={filters.price_min}
        onChange={(e) => setFilters({ ...filters, price_min: e.target.value })}
      />
      <input
        type="number"
        placeholder="Max Price"
        value={filters.price_max}
        onChange={(e) => setFilters({ ...filters, price_max: e.target.value })}
      />
    </div>
  );
}
