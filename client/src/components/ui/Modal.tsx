import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

import { ReactNode } from 'react';

interface ModalProps {
  title: string;
  description?: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: 'default'| 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  default: 'sm:max-w-md',
  xs: 'sm:max-w-[340px]',
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
  xl: 'sm:max-w-xl',
};

export const Modal = ({
  title,
  description,
  isOpen,
  onClose,
  children,
  size = 'default',
}: ModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className={`max-w-[340px] ${sizeClasses[size]} bg-transparent backdrop-blur-md border border-white/20 rounded-xl`}
      >
        <DialogHeader>
          <DialogTitle className='mt-4'>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
