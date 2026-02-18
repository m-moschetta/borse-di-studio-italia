import React from 'react';
import { cn } from '@/lib/utils';

interface NeobrutalistCardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const NeobrutalistCard = React.forwardRef<HTMLDivElement, NeobrutalistCardProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

NeobrutalistCard.displayName = 'NeobrutalistCard';

export { NeobrutalistCard };
