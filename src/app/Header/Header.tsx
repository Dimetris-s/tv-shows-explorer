import { ChartColumn, LogIn } from 'lucide-react';

import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';

import { FavoritesButton } from './FavoritesButton';
import type { HeaderProps } from './Header.types';
import { UserMenu } from './UserMenu';
import { useHeaderPresenter } from './logic/useHeaderPresenter';

export const Header = (props: HeaderProps) => {
  const {
    isSignedIn,
    canLogIn,
    loginPath,
    analyticsPath,
    isAnalyticsPage,
    handleFavoritesOpen,
    handleLoginClick,
  } = useHeaderPresenter(props);

  return (
    <header className="flex min-h-18 items-center justify-between gap-4 border-b border-border">
      <div className="flex items-center gap-5">
        <Typography variant="h2" as="div">
          TV<span className="text-primary">·</span>Explorer
        </Typography>
        <Link
          to={analyticsPath}
          className={
            isAnalyticsPage
              ? 'h-9 px-3 bg-primary-soft text-primary'
              : 'h-9 px-3 text-muted-foreground'
          }
        >
          <ChartColumn aria-hidden="true" />
          Аналитика
        </Link>
      </div>
      {isSignedIn && (
        <div className="flex min-w-0 items-center gap-2">
          <UserMenu />
          <FavoritesButton onClick={handleFavoritesOpen} />
        </div>
      )}
      {canLogIn && (
        <Link to={loginPath} variant="outline" className="px-3.5" onClick={handleLoginClick}>
          <LogIn aria-hidden="true" />
          Войти
        </Link>
      )}
    </header>
  );
};
