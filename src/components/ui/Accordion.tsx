import { useState, createContext, useContext, forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { ChevronDownIcon } from 'lucide-react';

// Accordion item type
interface AccordionItem {
  key: string;
  title: string;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
}

// Accordion context
interface AccordionContextValue {
  openItems: string[];
  toggleItem: (key: string) => void;
  collapsible: boolean;
  multiple: boolean;
  variant: 'default' | 'bordered' | 'separated';
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

// Accordion props interface
interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items?: AccordionItem[];
  defaultOpen?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  variant?: 'default' | 'bordered' | 'separated';
  children?: React.ReactNode;
}

// Main Accordion component
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      items = [],
      defaultOpen,
      value: controlledValue,
      onValueChange,
      type = 'single',
      collapsible = true,
      variant = 'default',
      children,
      className,
      ...props
    },
    ref
  ) => {
    const multiple = type === 'multiple';
    
    const [internalValue, setInternalValue] = useState<string[]>(() => {
      if (defaultOpen) {
        return Array.isArray(defaultOpen) ? defaultOpen : [defaultOpen];
      }
      return [];
    });

    const openItems = controlledValue !== undefined 
      ? (Array.isArray(controlledValue) ? controlledValue : [controlledValue]).filter(Boolean)
      : internalValue;

    const toggleItem = (key: string) => {
      let newValue: string[];
      
      if (multiple) {
        newValue = openItems.includes(key)
          ? openItems.filter(item => item !== key)
          : [...openItems, key];
      } else {
        newValue = openItems.includes(key) && collapsible ? [] : [key];
      }

      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }

      onValueChange?.(multiple ? newValue : newValue[0] || '');
    };

    const contextValue: AccordionContextValue = {
      openItems,
      toggleItem,
      collapsible,
      multiple,
      variant
    };

    const getVariantClasses = () => {
      switch (variant) {
        case 'bordered':
          return 'border border-gray-200 rounded-lg overflow-hidden';
        case 'separated':
          return 'space-y-2';
        case 'default':
        default:
          return 'divide-y divide-gray-200';
      }
    };

    return (
      <AccordionContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={clsx(
            getVariantClasses(),
            className
          )}
          {...props}
        >
          {/* Render using items prop or children */}
          {items.length > 0 ? (
            items.map(item => (
              <AccordionItem
                key={item.key}
                value={item.key}
                disabled={item.disabled}
              >
                <AccordionTrigger>
                  {item.icon && (
                    <span className="mr-3">{item.icon}</span>
                  )}
                  {item.title}
                </AccordionTrigger>
                <AccordionContent value={item.key}>
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))
          ) : (
            children
          )}
        </div>
      </AccordionContext.Provider>
    );
  }
);

Accordion.displayName = 'Accordion';

// Accordion Item component
interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, disabled = false, ...props }, ref) => {
    const context = useContext(AccordionContext);
    
    if (!context) {
      throw new Error('AccordionItem must be used within Accordion');
    }

    const { variant } = context;

    const getVariantClasses = () => {
      switch (variant) {
        case 'separated':
          return 'border border-gray-200 rounded-lg overflow-hidden';
        default:
          return '';
      }
    };

    return (
      <div
        ref={ref}
        className={clsx(
          getVariantClasses(),
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        data-value={value}
        {...props}
      />
    );
  }
);

AccordionItem.displayName = 'AccordionItem';

// Accordion Trigger component
interface AccordionTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, children, icon, onClick, ...props }, ref) => {
    const context = useContext(AccordionContext);
    
    if (!context) {
      throw new Error('AccordionTrigger must be used within AccordionItem');
    }

    const { toggleItem } = context;

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      const accordionItem = event.currentTarget.closest('[data-value]') as HTMLElement;
      const value = accordionItem?.getAttribute('data-value') || '';
      toggleItem(value);
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type="button"
        className={clsx(
          'flex w-full items-center justify-between py-4 px-6 text-left',
          'text-sm font-medium transition-all hover:bg-gray-50',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        onClick={handleClick}
        {...props}
      >
        <span className="flex items-center flex-1">
          {children}
        </span>
        
        <ChevronDownIcon className="w-4 h-4 text-gray-500 transition-transform duration-200" />
      </button>
    );
  }
);

AccordionTrigger.displayName = 'AccordionTrigger';

// Accordion Content component
interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  value: string; // Make value explicit
}

export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, value, ...props }, ref) => {
    const context = useContext(AccordionContext);
    
    if (!context) {
      throw new Error('AccordionContent must be used within AccordionItem');
    }

    const { openItems } = context;
    const isOpen = openItems.includes(value);

    return (
      <div
        ref={ref}
        className={clsx(
          'overflow-hidden transition-all duration-200',
          isOpen ? 'max-h-screen' : 'max-h-0'
        )}
        id={`accordion-content-${value}`}
        role="region"
        aria-labelledby={`accordion-trigger-${value}`}
        {...props}
      >
        <div className={clsx('px-6 pb-4 pt-0', className)}>
          {children}
        </div>
      </div>
    );
  }
);

AccordionContent.displayName = 'AccordionContent';