import { useState, useRef, useEffect, forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { ChevronDownIcon } from 'lucide-react';

// Dropdown item type
interface DropdownItem {
  key: string;
  label: string;
  value: any;
  disabled?: boolean;
  icon?: React.ReactNode;
  separator?: boolean;
}

// Dropdown props interface
interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  trigger: React.ReactNode;
  items: DropdownItem[];
  onSelect?: (item: DropdownItem) => void;
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  offset?: number;
  closeOnSelect?: boolean;
  disabled?: boolean;
  className?: string;
  menuClassName?: string;
}

// Simple dropdown component
export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      trigger,
      items,
      onSelect,
      placement = 'bottom-start',
      offset = 4,
      closeOnSelect = true,
      disabled = false,
      className,
      menuClassName,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    // Handle keyboard navigation
    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (!isOpen) return;

        switch (event.key) {
          case 'Escape':
            setIsOpen(false);
            setFocusedIndex(-1);
            break;
          case 'ArrowDown':
            event.preventDefault();
            setFocusedIndex(prev => {
              const nextIndex = prev < items.length - 1 ? prev + 1 : 0;
              return items[nextIndex]?.disabled ? nextIndex + 1 : nextIndex;
            });
            break;
          case 'ArrowUp':
            event.preventDefault();
            setFocusedIndex(prev => {
              const nextIndex = prev > 0 ? prev - 1 : items.length - 1;
              return items[nextIndex]?.disabled ? nextIndex - 1 : nextIndex;
            });
            break;
          case 'Enter':
          case ' ':
            event.preventDefault();
            if (focusedIndex >= 0 && !items[focusedIndex]?.disabled) {
              handleSelect(items[focusedIndex]);
            }
            break;
        }
      };

      if (isOpen) {
        document.addEventListener('keydown', handleKeyDown);
      }

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [isOpen, focusedIndex, items]);

    const handleSelect = (item: DropdownItem) => {
      if (item.disabled) return;
      
      onSelect?.(item);
      if (closeOnSelect) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    const getPlacementClasses = () => {
      switch (placement) {
        case 'bottom-end':
          return 'top-full right-0';
        case 'top-start':
          return 'bottom-full left-0';
        case 'top-end':
          return 'bottom-full right-0';
        case 'bottom-start':
        default:
          return 'top-full left-0';
      }
    };

    return (
      <div
        ref={ref}
        className={clsx('relative inline-block', className)}
        {...props}
      >
        <div
          ref={dropdownRef}
          className={clsx(
            'cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50'
          )}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
          tabIndex={disabled ? -1 : 0}
          role="button"
          aria-haspopup="true"
          aria-expanded={isOpen}
        >
          {trigger}
        </div>

        {isOpen && (
          <div
            ref={menuRef}
            className={clsx(
              'absolute z-50 w-max min-w-[8rem] max-w-xs',
              'bg-white border border-gray-200 rounded-md shadow-lg',
              'py-1 focus:outline-none',
              getPlacementClasses(),
              menuClassName
            )}
            style={{ marginTop: placement.startsWith('bottom') ? offset : -offset }}
            role="menu"
          >
            {items.map((item, index) => {
              if (item.separator) {
                return (
                  <div
                    key={item.key}
                    className="border-t border-gray-100 my-1"
                    role="separator"
                  />
                );
              }

              return (
                <div
                  key={item.key}
                  className={clsx(
                    'flex items-center px-3 py-2 text-sm cursor-pointer transition-colors',
                    'hover:bg-gray-50 focus:bg-gray-50',
                    item.disabled
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-900',
                    focusedIndex === index && 'bg-gray-50'
                  )}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setFocusedIndex(index)}
                  role="menuitem"
                  tabIndex={-1}
                >
                  {item.icon && (
                    <span className="mr-2 flex-shrink-0 text-gray-400">
                      {item.icon}
                    </span>
                  )}
                  <span className="flex-1">{item.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
);

Dropdown.displayName = 'Dropdown';

// Select-style dropdown with button trigger
interface SelectDropdownProps extends Omit<DropdownProps, 'trigger'> {
  placeholder?: string;
  value?: any;
  displayValue?: (value: any) => string;
  buttonClassName?: string;
}

export const SelectDropdown = forwardRef<HTMLDivElement, SelectDropdownProps>(
  (
    {
      placeholder = 'Select option...',
      value,
      displayValue,
      items,
      buttonClassName,
      ...props
    },
    ref
  ) => {
    const selectedItem = items.find(item => item.value === value);
    const displayText = selectedItem
      ? displayValue?.(selectedItem.value) || selectedItem.label
      : placeholder;

    const trigger = (
      <button
        type="button"
        className={clsx(
          'flex items-center justify-between w-full px-3 py-2',
          'bg-white border border-gray-300 rounded-md shadow-sm',
          'text-sm text-left focus:outline-none focus:ring-1 focus:ring-blue-500',
          'focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500',
          buttonClassName
        )}
        disabled={props.disabled}
      >
        <span className={clsx(!selectedItem && 'text-gray-500')}>
          {displayText}
        </span>
        <ChevronDownIcon className="w-4 h-4 text-gray-400 ml-2 flex-shrink-0" />
      </button>
    );

    return (
      <Dropdown
        ref={ref}
        trigger={trigger}
        items={items}
        {...props}
      />
    );
  }
);

SelectDropdown.displayName = 'SelectDropdown';