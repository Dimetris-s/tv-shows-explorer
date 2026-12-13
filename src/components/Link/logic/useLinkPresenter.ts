import { cn } from 'cn';
import type { MouseEvent } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { useNavigate } from '@/lib/router';

import type { LinkProps } from '../Link.types';
import { isPlainClick } from './utils/isPlainClick';

export const useLinkPresenter = ({
  to,
  children,
  variant = 'ghost',
  className,
  onClick,
}: LinkProps) => {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!isPlainClick(event)) return;
    event.preventDefault();
    navigate(to);
  };

  return {
    href: to,
    children,
    className: cn(buttonVariants({ variant }), className),
    handleClick,
  };
};
