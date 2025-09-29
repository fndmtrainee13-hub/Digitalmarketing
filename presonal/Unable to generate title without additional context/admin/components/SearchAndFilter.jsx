import { useState } from 'react';
import { Search, Filter, X, SortAsc, SortDesc } from 'lucide-react';

const SearchAndFilter = ({ data, onFilteredData, searchFields, filterOptions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showFilters, setShowFilters] = useState(false);

  // Apply search, filters, and sorting
  const applyFiltersAndSearch = (search, filters, sort, order) => {
    let filteredData = [...data];

    // Apply search
    if (search.trim()) {
      filteredData = filteredData.filter(item => {
        return searchFields.some(field => {
          const value = getNestedValue(item, field);
          return value && value.toString().toLowerCase().includes(search.toLowerCase());
        });
      });
    }

    // Apply filters
    Object.entries(filters).forEach(([filterKey, filterValue]) => {
      if (filterValue && filterValue !== 'all') {
        filteredData = filteredData.filter(item => {
          const value = getNestedValue(item, filterKey);
          if (Array.isArray(value)) {
            return value.some(v => v.toString().toLowerCase().includes(filterValue.toLowerCase()));
          }
          return value && value.toString().toLowerCase() === filterValue.toLowerCase();
        });
      }
    });

    // Apply sorting
    if (sort) {
      filteredData.sort((a, b) => {
        const aValue = getNestedValue(a, sort);
        const bValue = getNestedValue(b, sort);
        
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;
        
        let comparison = 0;
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          comparison = aValue.localeCompare(bValue);
        } else if (typeof aValue === 'number' && typeof bValue === 'number') {
          comparison = aValue - bValue;
        } else {
          comparison = aValue.toString().localeCompare(bValue.toString());
        }
        
        return order === 'desc' ? -comparison : comparison;
      });
    }

    onFilteredData(filteredData);
  };

  // Get nested object value by path (e.g., 'profile.name')
  const getNestedValue = (obj, path) => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    applyFiltersAndSearch(value, activeFilters, sortBy, sortOrder);
  };

  const handleFilterChange = (filterKey, value) => {
    const newFilters = { ...activeFilters, [filterKey]: value };
    setActiveFilters(newFilters);
    applyFiltersAndSearch(searchTerm, newFilters, sortBy, sortOrder);
  };

  const handleSortChange = (field) => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(field);
    setSortOrder(newOrder);
    applyFiltersAndSearch(searchTerm, activeFilters, field, newOrder);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setActiveFilters({});
    setSortBy('');
    setSortOrder('asc');
    onFilteredData(data);
  };

  const activeFilterCount = Object.values(activeFilters).filter(v => v && v !== 'all').length;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {searchTerm && (
          <button
            onClick={() => handleSearchChange('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filter Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
            showFilters || activeFilterCount > 0
              ? 'bg-blue-50 border-blue-200 text-blue-700'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Filter size={16} />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
              {activeFilterCount}
            </span>
          )}
        </button>

        {(searchTerm || activeFilterCount > 0 || sortBy) && (
          <button
            onClick={clearFilters}
            className="text-sm text-gray-600 hover:text-gray-800"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Filter Options */}
      {showFilters && filterOptions && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(filterOptions).map(([filterKey, options]) => (
              <div key={filterKey}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                  {filterKey.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                <select
                  value={activeFilters[filterKey] || 'all'}
                  onChange={(e) => handleFilterChange(filterKey, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All</option>
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sort Options */}
      {searchFields && searchFields.length > 0 && (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Sort by:</span>
          {searchFields.map((field) => (
            <button
              key={field}
              onClick={() => handleSortChange(field)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm transition-colors ${
                sortBy === field
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="capitalize">{field.split('.').pop()}</span>
              {sortBy === field && (
                sortOrder === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {data.length} results
        {(searchTerm || activeFilterCount > 0) && (
          <span> (filtered from original data)</span>
        )}
      </div>
    </div>
  );
};

export default SearchAndFilter;
