import { useState, createContext, useContext, forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

// Tab item type
interface TabItem {
  key: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: string | number;
}

// Tabs context
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (key: string) => void;
  orientation: 'horizontal' | 'vertical';
  variant: 'default' | 'pills' | 'underline';
}

const TabsContext = createContext<TabsContextValue | null>(null);

// Tabs props interface
interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  items?: TabItem[];
  defaultTab?: string;
  activeTab?: string;
  onTabChange?: (key: string) => void;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'pills' | 'underline';
  fullWidth?: boolean;
  children?: React.ReactNode;
}

// Main Tabs component
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      items = [],
      defaultTab,
      activeTab: controlledActiveTab,
      onTabChange,
      orientation = 'horizontal',
      variant = 'default',
      fullWidth = false,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const [internalActiveTab, setInternalActiveTab] = useState(
      defaultTab || items[0]?.key || ''
    );

    const activeTab = controlledActiveTab !== undefined ? controlledActiveTab : internalActiveTab;

    const handleTabChange = (key: string) => {
      if (controlledActiveTab === undefined) {
        setInternalActiveTab(key);
      }
      onTabChange?.(key);
    };

    const contextValue: TabsContextValue = {
      activeTab,
      setActiveTab: handleTabChange,
      orientation,
      variant
    };

    return (
      <TabsContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={clsx(
            'flex',
            orientation === 'horizontal' ? 'flex-col' : 'flex-row',
            className
          )}
          {...props}
        >
          {/* Render using items prop or children */}
          {items.length > 0 ? (
            <>
              <TabsList fullWidth={fullWidth}>
                {items.map(item => (
                  <TabsTrigger
                    key={item.key}
                    value={item.key}
                    disabled={item.disabled}
                  >
                    {item.icon && (
                      <span className="mr-2">{item.icon}</span>
                    )}
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 px-1.5 py-0.5 text-xs bg-gray-200 text-gray-700 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>
              <div className="flex-1">
                {items.map(item => (
                  <TabsContent key={item.key} value={item.key}>
                    {item.content}
                  </TabsContent>
                ))}
              </div>
            </>
          ) : (
            children
          )}
        </div>
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = 'Tabs';

// Tabs List component
interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
}

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, fullWidth = false, ...props }, ref) => {
    const context = useContext(TabsContext);
    
    if (!context) {
      throw new Error('TabsList must be used within Tabs');
    }

    const { orientation, variant } = context;

    const getVariantClasses = () => {
      switch (variant) {
        case 'pills':
          return 'bg-gray-100 p-1 rounded-lg';
        case 'underline':
          return 'border-b border-gray-200';
        case 'default':
        default:
          return 'border-b border-gray-200';
      }
    };

    return (
      <div
        ref={ref}
        className={clsx(
          'flex',
          orientation === 'horizontal' 
            ? 'flex-row' 
            : 'flex-col w-48 min-w-48',
          fullWidth && orientation === 'horizontal' && 'w-full',
          getVariantClasses(),
          className
        )}
        role="tablist"
        aria-orientation={orientation}
        {...props}
      />
    );
  }
);

TabsList.displayName = 'TabsList';

// Tabs Trigger component
interface TabsTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  value: string;
  disabled?: boolean;
}

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, disabled = false, children, ...props }, ref) => {
    const context = useContext(TabsContext);
    
    if (!context) {
      throw new Error('TabsTrigger must be used within Tabs');
    }

    const { activeTab, setActiveTab, orientation, variant } = context;
    const isActive = activeTab === value;

    const getVariantClasses = () => {
      switch (variant) {
        case 'pills':
          return isActive
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-gray-500 hover:text-gray-700';
        case 'underline':
          return clsx(
            'border-b-2 pb-3',
            isActive
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          );
        case 'default':
        default:
          return clsx(
            'border-b-2 pb-3',
            isActive
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          );
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        className={clsx(
          'flex items-center justify-center px-3 py-2 text-sm font-medium',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-all duration-200',
          orientation === 'horizontal' ? 'flex-1' : 'w-full justify-start',
          variant === 'pills' ? 'rounded-md' : '',
          getVariantClasses(),
          className
        )}
        role="tab"
        aria-selected={isActive}
        aria-controls={`tabpanel-${value}`}
        tabIndex={isActive ? 0 : -1}
        disabled={disabled}
        onClick={() => !disabled && setActiveTab(value)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

TabsTrigger.displayName = 'TabsTrigger';

// Tabs Content component
interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const context = useContext(TabsContext);
    
    if (!context) {
      throw new Error('TabsContent must be used within Tabs');
    }

    const { activeTab } = context;
    const isActive = activeTab === value;

    if (!isActive) return null;

    return (
      <div
        ref={ref}
        className={clsx(
          'mt-4 focus:outline-none',
          className
        )}
        role="tabpanel"
        id={`tabpanel-${value}`}
        aria-labelledby={`tab-${value}`}
        {...props}
      />
    );
  }
);

TabsContent.displayName = 'TabsContent';