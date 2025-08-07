import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const Loader = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'absolute inset-0 z-50 flex items-center justify-center backdrop-blur-sm',
        className
      )}
    >
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
    </div>
  );
};

export default Loader;
