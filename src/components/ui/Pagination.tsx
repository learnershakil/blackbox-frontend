import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import { Button } from './Button';

// Pagination props interface
interface PaginationProps extends HTMLAttributes<HTMLDivElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showNumbers?: boolean;
  showEllipsis?: boolean;
  siblingCount?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline';
  disabled?: boolean;
}

// Generate pagination range
const generatePaginationRange = (
  currentPage: number,
  totalPages: number,
  siblingCount: number,
  showEllipsis: boolean
) => {
  const range: (number | 'ellipsis')[] = [];
  
  if (totalPages <= 7) {
    // Show all pages if total is small
    for (let i = 1; i <= totalPages; i++) {
      range.push(i);
    }
    return range;
  }

  // Always show first page
  range.push(1);

  // Calculate start and end for middle section
  const leftSiblings = Math.max(currentPage - siblingCount, 2);
  const rightSiblings = Math.min(currentPage + siblingCount, totalPages - 1);

  // Add ellipsis after first page if needed
  if (leftSiblings > 2 && showEllipsis) {
    range.push('ellipsis');
  }

  // Add middle section
  for (let i = leftSiblings; i <= rightSiblings; i++) {
    if (i !== 1 && i !== totalPages) {
      range.push(i);
    }
  }

  // Add ellipsis before last page if needed
  if (rightSiblings < totalPages - 1 && showEllipsis) {
    range.push('ellipsis');
  }

  // Always show last page
  if (totalPages > 1) {
    range.push(totalPages);
  }

  return range;
};

export const Pagination = forwardRef<HTMLDivElement, PaginationProps>(
  (
    {
      currentPage,
      totalPages,
      onPageChange,
      showFirstLast = true,
      showPrevNext = true,
      showNumbers = true,
      showEllipsis = true,
      siblingCount = 1,
      size = 'md',
      variant = 'default',
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const canGoPrev = currentPage > 1;
    const canGoNext = currentPage < totalPages;

    const paginationRange = showNumbers
      ? generatePaginationRange(currentPage, totalPages, siblingCount, showEllipsis)
      : [];

    const buttonSizes = {
      sm: 'sm',
      md: 'md',
      lg: 'lg'
    } as const;

    const getButtonVariant = (isActive: boolean) => {
      if (isActive) {
        return variant === 'outline' ? 'primary' : 'primary';
      }
      return variant === 'outline' ? 'outline' : 'ghost';
    };

    if (totalPages <= 1) {
      return null;
    }

    return (
      <nav
        ref={ref}
        className={clsx('flex items-center justify-center space-x-1', className)}
        aria-label="Pagination"
        {...props}
      >
        {/* First page button */}
        {showFirstLast && (
          <Button
            variant={getButtonVariant(false)}
            size={buttonSizes[size]}
            disabled={disabled || !canGoPrev}
            onClick={() => onPageChange(1)}
            aria-label="Go to first page"
          >
            First
          </Button>
        )}

        {/* Previous page button */}
        {showPrevNext && (
          <Button
            variant={getButtonVariant(false)}
            size={buttonSizes[size]}
            disabled={disabled || !canGoPrev}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Go to previous page"
            leftIcon={<ChevronLeftIcon className="w-4 h-4" />}
          >
            {size === 'sm' ? '' : 'Previous'}
          </Button>
        )}

        {/* Page numbers */}
        {showNumbers && (
          <>
            {paginationRange.map((page, index) => {
              if (page === 'ellipsis') {
                return (
                  <Button
                    key={`ellipsis-${index}`}
                    variant="ghost"
                    size={buttonSizes[size]}
                    disabled
                    aria-label="More pages"
                  >
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                );
              }

              const isActive = page === currentPage;

              return (
                <Button
                  key={page}
                  variant={getButtonVariant(isActive)}
                  size={buttonSizes[size]}
                  disabled={disabled}
                  onClick={() => onPageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {page}
                </Button>
              );
            })}
          </>
        )}

        {/* Next page button */}
        {showPrevNext && (
          <Button
            variant={getButtonVariant(false)}
            size={buttonSizes[size]}
            disabled={disabled || !canGoNext}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Go to next page"
            rightIcon={<ChevronRightIcon className="w-4 h-4" />}
          >
            {size === 'sm' ? '' : 'Next'}
          </Button>
        )}

        {/* Last page button */}
        {showFirstLast && (
          <Button
            variant={getButtonVariant(false)}
            size={buttonSizes[size]}
            disabled={disabled || !canGoNext}
            onClick={() => onPageChange(totalPages)}
            aria-label="Go to last page"
          >
            Last
          </Button>
        )}
      </nav>
    );
  }
);

Pagination.displayName = 'Pagination';

// Simple pagination with just prev/next
interface SimplePaginationProps extends HTMLAttributes<HTMLDivElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showPageInfo?: boolean;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const SimplePagination = forwardRef<HTMLDivElement, SimplePaginationProps>(
  (
    {
      currentPage,
      totalPages,
      onPageChange,
      showPageInfo = true,
      size = 'md',
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const canGoPrev = currentPage > 1;
    const canGoNext = currentPage < totalPages;

    const buttonSizes = {
      sm: 'sm',
      md: 'md',
      lg: 'lg'
    } as const;

    if (totalPages <= 1) {
      return null;
    }

    return (
      <div
        ref={ref}
        className={clsx('flex items-center justify-between', className)}
        {...props}
      >
        <Button
          variant="outline"
          size={buttonSizes[size]}
          disabled={disabled || !canGoPrev}
          onClick={() => onPageChange(currentPage - 1)}
          leftIcon={<ChevronLeftIcon className="w-4 h-4" />}
        >
          Previous
        </Button>

        {showPageInfo && (
          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
        )}

        <Button
          variant="outline"
          size={buttonSizes[size]}
          disabled={disabled || !canGoNext}
          onClick={() => onPageChange(currentPage + 1)}
          rightIcon={<ChevronRightIcon className="w-4 h-4" />}
        >
          Next
        </Button>
      </div>
    );
  }
);

SimplePagination.displayName = 'SimplePagination';