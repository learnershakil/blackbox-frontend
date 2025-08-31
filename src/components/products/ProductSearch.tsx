import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Input, LoadingSpinner, Card } from '@/components/ui';
import { cn, debounce } from '@/utils';
import type { Product } from '@/types';

interface ProductSearchProps {
  onSearch?: (query: string) => void;
  onProductSelect?: (product: Product) => void;
  suggestions?: Product[];
  recentSearches?: string[];
  trendingSearches?: string[];
  loading?: boolean;
  placeholder?: string;
  className?: string;
  showSuggestions?: boolean;
  maxSuggestions?: number;
}

export const ProductSearch: React.FC<ProductSearchProps> = ({
  onSearch,
  onProductSelect,
  suggestions = [],
  recentSearches = [],
  trendingSearches = [],
  loading = false,
  placeholder = "Search for products...",
  className,
  showSuggestions = true,
  maxSuggestions = 5,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);

  // Debounced search function
  const debouncedSearch = debounce((searchQuery: string) => {
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery.trim());
    }
  }, 300);

  useEffect(() => {
    if (query) {
      debouncedSearch(query);
    }
  }, [query, debouncedSearch]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionRef.current &&
        !suggestionRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length > 0 || (!value && (recentSearches.length > 0 || trendingSearches.length > 0)));
    setHighlightedIndex(-1);
  };

  const handleInputFocus = () => {
    setIsOpen(query.length > 0 || recentSearches.length > 0 || trendingSearches.length > 0);
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch?.(query.trim());
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion: string | Product) => {
    if (typeof suggestion === 'string') {
      setQuery(suggestion);
      onSearch?.(suggestion);
    } else {
      onProductSelect?.(suggestion);
    }
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const totalItems = suggestions.length + recentSearches.length + trendingSearches.length;
    
    if (!isOpen || totalItems === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => (prev + 1) % totalItems);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev <= 0 ? totalItems - 1 : prev - 1);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0) {
          const allItems = [...suggestions, ...recentSearches, ...trendingSearches];
          const selectedItem = allItems[highlightedIndex];
          handleSuggestionClick(selectedItem);
        } else if (query.trim()) {
          handleSubmit(e);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        inputRef.current?.blur();
        break;
    }
  };

  const displayedSuggestions = suggestions.slice(0, maxSuggestions);
  const displayedRecent = recentSearches.slice(0, 3);
  const displayedTrending = trendingSearches.slice(0, 3);

  return (
    <div className={cn("relative w-full max-w-md", className)}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="pl-10 pr-10"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          {loading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <LoadingSpinner size="sm" />
            </div>
          )}
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {isOpen && showSuggestions && (
        <Card
          ref={suggestionRef}
          className="absolute top-full left-0 right-0 mt-1 max-h-96 overflow-y-auto z-50 shadow-lg border border-gray-200"
        >
          <div className="py-2">
            {/* Product Suggestions */}
            {displayedSuggestions.length > 0 && (
              <div>
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Products
                </div>
                {displayedSuggestions.map((product, index) => (
                  <button
                    key={product._id}
                    onClick={() => handleSuggestionClick(product)}
                    className={cn(
                      "w-full px-3 py-3 flex items-center gap-3 hover:bg-gray-50 text-left",
                      highlightedIndex === index && "bg-gray-50"
                    )}
                  >
                    <img
                      src={product.images?.[0]?.url || '/placeholder-product.jpg'}
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900 truncate">
                        {product.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        ${product.salePrice || product.basePrice}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {displayedRecent.length > 0 && (
              <div>
                {displayedSuggestions.length > 0 && <div className="border-t border-gray-100" />}
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Recent
                </div>
                {displayedRecent.map((search, index) => (
                  <button
                    key={search}
                    onClick={() => handleSuggestionClick(search)}
                    className={cn(
                      "w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50",
                      highlightedIndex === displayedSuggestions.length + index && "bg-gray-50"
                    )}
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}

            {/* Trending Searches */}
            {displayedTrending.length > 0 && (
              <div>
                {(displayedSuggestions.length > 0 || displayedRecent.length > 0) && (
                  <div className="border-t border-gray-100" />
                )}
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Trending
                </div>
                {displayedTrending.map((search, index) => (
                  <button
                    key={search}
                    onClick={() => handleSuggestionClick(search)}
                    className={cn(
                      "w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50",
                      highlightedIndex === displayedSuggestions.length + displayedRecent.length + index && "bg-gray-50"
                    )}
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}

            {/* No Results */}
            {query && displayedSuggestions.length === 0 && !loading && (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                No products found for "{query}"
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default ProductSearch;