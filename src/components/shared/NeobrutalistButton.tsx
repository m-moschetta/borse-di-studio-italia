import React from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NeobrutalistButtonProps extends Omit<ButtonProps, 'variant'> {
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
}

const NeobrutalistButton = React.forwardRef<HTMLButtonElement, NeobrutalistButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-[#FFED4E] text-black hover:bg-[#FFED4E] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      secondary: 'bg-white text-black hover:bg-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      danger: 'bg-[#FF006E] text-white hover:bg-[#FF006E] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
      ghost: 'bg-transparent border-0 shadow-none hover:bg-transparent hover:underline',
    };

    const baseStyles = 'border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all rounded-none font-bold active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]';

    return (
      <Button
        ref={ref}
        className={cn(
          variant !== 'ghost' ? baseStyles : '',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

NeobrutalistButton.displayName = 'NeobrutalistButton';

export { NeobrutalistButton };
