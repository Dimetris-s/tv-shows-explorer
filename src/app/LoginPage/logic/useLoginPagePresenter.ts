import type { ChangeEvent, FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';

import { paths } from '@/constants/paths';
import { notify } from '@/lib/notifications';
import { useNavigate } from '@/lib/router';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import { describeLoginError } from './utils/describeLoginError';
import { logIn } from './tasks/logIn';

export const useLoginPagePresenter = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignedIn = useStore(sessionStore, selectIsSignedIn);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSignedIn) navigate(paths.home, { replace: true });
  }, [isSignedIn, navigate]);

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    logIn(email)
      .then(
        (user) => notify.success('Вы вошли', user.email),
        (reason: unknown) => setError(describeLoginError(reason)),
      )
      .finally(() => setIsSubmitting(false));
  };

  return {
    email,
    error,
    hasError: error !== null,
    isSubmitting,
    submitLabel: isSubmitting ? 'Входим…' : 'Войти',
    homePath: paths.home,
    handleEmailChange,
    handleSubmit,
  };
};
