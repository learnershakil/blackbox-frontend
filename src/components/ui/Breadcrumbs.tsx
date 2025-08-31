import { forwardRef, Fragment } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { ChevronRightIcon, HomeIcon } from 'lucide-react';

// Breadcrumb item type
interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
}

// Breadcrumbs props interface
interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  showHome?: boolean;
  homeHref?: string;
  onItemClick?: (item: BreadcrumbItem, index: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

// Breadcrumb size styles
const breadcrumbSizes = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base'
};

const iconSizes = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5'
};

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  (
    {
      items,
      separator,
      maxItems = 4,
      showHome = true,
      homeHref = '/',
      onItemClick,
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    // Process items to handle overflow
    const processedItems = [...items];

    if (maxItems && processedItems.length > maxItems) {
      processedItems.splice(1, processedItems.length - maxItems, { 
        label: '...', 
        disabled: true 
      } as BreadcrumbItem);
    }

    const handleItemClick = (
      item: BreadcrumbItem, 
      index: number, 
      event: React.MouseEvent
    ) => {
      if (item.disabled || item.current) {
        event.preventDefault();
        return;
      }
      onItemClick?.(item, index);
    };

    const defaultSeparator = separator || (
      <ChevronRightIcon className={clsx(iconSizes[size], 'text-gray-400')} />
    );

    return (
      <nav
        ref={ref}
        className={clsx('flex items-center space-x-1', className)}
        aria-label="Breadcrumb"
        {...props}
      >
        <ol className="flex items-center space-x-1">
          {/* Home breadcrumb */}
          {showHome && (
            <>
              <li>
                <a
                  href={homeHref}
                  className={clsx(
                    'flex items-center transition-colors hover:text-blue-600',
                    'text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded',
                    breadcrumbSizes[size]
                  )}
                  onClick={(e) => handleItemClick({ label: 'Home', href: homeHref }, -1, e)}
                >
                  <HomeIcon className={clsx(iconSizes[size], 'mr-1')} />
                  <span className="sr-only">Home</span>
                </a>
              </li>
              {processedItems.length > 0 && (
                <li className="flex items-center">
                  {defaultSeparator}
                </li>
              )}
            </>
          )}

          {/* Breadcrumb items */}
          {processedItems.map((item, index) => {
            const isLast = index === processedItems.length - 1;
            const isCurrent = item.current || isLast;
            const isEllipsis = item.label === '...';

            return (
              <Fragment key={index}>
                <li className="flex items-center">
                  {isEllipsis ? (
                    <span
                      className={clsx(
                        'text-gray-400 cursor-default',
                        breadcrumbSizes[size]
                      )}
                    >
                      {item.label}
                    </span>
                  ) : item.href && !isCurrent ? (
                    <a
                      href={item.href}
                      className={clsx(
                        'flex items-center transition-colors',
                        'text-gray-500 hover:text-blue-600',
                        'focus:outline-none focus:ring-2 focus:ring-blue-500 rounded',
                        item.disabled && 'cursor-not-allowed opacity-50',
                        breadcrumbSizes[size]
                      )}
                      onClick={(e) => handleItemClick(item, index, e)}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {item.icon && (
                        <span className={clsx('mr-1', iconSizes[size])}>
                          {item.icon}
                        </span>
                      )}
                      {item.label}
                    </a>
                  ) : (
                    <span
                      className={clsx(
                        'flex items-center',
                        isCurrent 
                          ? 'text-gray-900 font-medium' 
                          : 'text-gray-500 cursor-default',
                        item.disabled && 'opacity-50',
                        breadcrumbSizes[size]
                      )}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {item.icon && (
                        <span className={clsx('mr-1', iconSizes[size])}>
                          {item.icon}
                        </span>
                      )}
                      {item.label}
                    </span>
                  )}
                </li>
                
                {/* Separator */}
                {!isLast && (
                  <li className="flex items-center">
                    {defaultSeparator}
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumbs.displayName = 'Breadcrumbs';

// Simple breadcrumb component with path string
interface SimpleBreadcrumbsProps extends Omit<BreadcrumbsProps, 'items'> {
  path: string; // e.g., "/category/subcategory/product"
  labels?: Record<string, string>; // Custom labels for segments
  basePath?: string;
}

export const SimpleBreadcrumbs = forwardRef<HTMLElement, SimpleBreadcrumbsProps>(
  (
    {
      path,
      labels = {},
      basePath = '',
      ...props
    },
    ref
  ) => {
    // Convert path to breadcrumb items
    const segments = path.split('/').filter(Boolean);
    
    const items: BreadcrumbItem[] = segments.map((segment, index) => {
      const href = basePath + '/' + segments.slice(0, index + 1).join('/');
      const label = labels[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      const isLast = index === segments.length - 1;
      
      return {
        label,
        href: isLast ? undefined : href,
        current: isLast
      };
    });

    return (
      <Breadcrumbs
        ref={ref}
        items={items}
        {...props}
      />
    );
  }
);

SimpleBreadcrumbs.displayName = 'SimpleBreadcrumbs';