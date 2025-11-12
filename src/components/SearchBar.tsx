import React from 'react';

type SearchBarProps = {
  placeholder?: string;
  className?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search', className = '' }) => {
  return (
    <div className={`relative flex-grow w-full ${className}`}>
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" style={{ fontSize: '24px' }}>
        search
      </span>
      <input
        className="form-input w-full rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary/80 border-2 border-gray-800 bg-gray-900 focus:border-primary/50 h-12 placeholder:text-gray-500 px-12 text-base font-normal leading-normal"
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchBar;
