import { forwardRef, useState, Children } from 'react';
import type { ImgHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { UserIcon } from 'lucide-react';

// Avatar size types
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

// Avatar props interface
interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'size'> {
  size?: AvatarSize;
  name?: string;
  initials?: string;
  fallback?: React.ReactNode;
  shape?: 'circle' | 'square';
  border?: boolean;
  online?: boolean;
}

// Avatar size styles
const avatarSizes = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-20 h-20 text-2xl'
};

// Status indicator sizes
const statusSizes = {
  xs: 'w-2 h-2',
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5'
};

// Generate initials from name
const generateInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
};

// Generate background color from name
const generateBgColor = (name: string): string => {
  const colors = [
    'bg-red-500',
    'bg-orange-500',
    'bg-amber-500',
    'bg-yellow-500',
    'bg-lime-500',
    'bg-green-500',
    'bg-emerald-500',
    'bg-teal-500',
    'bg-cyan-500',
    'bg-sky-500',
    'bg-blue-500',
    'bg-indigo-500',
    'bg-violet-500',
    'bg-purple-500',
    'bg-fuchsia-500',
    'bg-pink-500',
    'bg-rose-500'
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      size = 'md',
      name,
      initials,
      fallback,
      shape = 'circle',
      border = false,
      online,
      src,
      alt,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);

    const displayInitials = initials || (name ? generateInitials(name) : '');
    const displayName = name || alt || '';
    const bgColor = name ? generateBgColor(name) : 'bg-gray-500';

    const handleImageError = () => {
      setImageError(true);
    };

    const handleImageLoad = () => {
      setImageError(false);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          // Base styles
          'relative inline-flex items-center justify-center flex-shrink-0 overflow-hidden',
          // Size styles
          avatarSizes[size],
          // Shape styles
          shape === 'circle' ? 'rounded-full' : 'rounded-lg',
          // Border styles
          border && 'ring-2 ring-white ring-offset-2',
          // Background for fallback
          (!src || imageError) && bgColor,
          // Text color for initials
          (!src || imageError) && 'text-white font-medium',
          // Custom className
          className
        )}
        title={displayName}
      >
        {/* Image */}
        {src && !imageError && (
          <img
            src={src}
            alt={alt || displayName}
            className={clsx(
              'w-full h-full object-cover',
              shape === 'circle' ? 'rounded-full' : 'rounded-lg'
            )}
            onError={handleImageError}
            onLoad={handleImageLoad}
            {...props}
          />
        )}

        {/* Fallback content */}
        {(!src || imageError) && (
          <>
            {fallback || (
              displayInitials ? (
                <span className="font-medium select-none">
                  {displayInitials}
                </span>
              ) : (
                <UserIcon className="w-1/2 h-1/2" />
              )
            )}
          </>
        )}

        {/* Online status indicator */}
        {online !== undefined && (
          <span
            className={clsx(
              'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
              statusSizes[size],
              online ? 'bg-green-400' : 'bg-gray-400'
            )}
            aria-hidden="true"
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

// Avatar Group Component
interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: AvatarSize;
  className?: string;
}

export const AvatarGroup = ({ 
  children, 
  max, 
  size = 'md', 
  className 
}: AvatarGroupProps) => {
  const avatars = Children.toArray(children);
  const visibleAvatars = max ? avatars.slice(0, max) : avatars;
  const remainingCount = max ? Math.max(0, avatars.length - max) : 0;

  return (
    <div className={clsx('flex -space-x-2', className)}>
      {visibleAvatars}
      {remainingCount > 0 && (
        <div
          className={clsx(
            'relative inline-flex items-center justify-center',
            'bg-gray-500 text-white font-medium rounded-full',
            'ring-2 ring-white',
            avatarSizes[size]
          )}
        >
          <span className="text-xs">+{remainingCount}</span>
        </div>
      )}
    </div>
  );
};