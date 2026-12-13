import type { ChangeEvent, FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';

import { paths } from '@/constants/paths';
import { flushAnalytics, track } from '@/lib/analytics';
import { notify } from '@/lib/notifications';
import { useNavigate } from '@/lib/router';
import { selectIsSignedIn, sessionStore } from '@/stores/sessionStore';

import { describeLoginError } from './utils/describeLoginError';
import { toLoginFailureReason } from './utils/toLoginFailureReason';
import { requestLogin } from './tasks/requestLogin';
import { startSession } from './tasks/startSession';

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

  const submitLogin = async () => {
    setIsSubmitting(true);
    try {
      await flushAnalytics();
      const user = await requestLogin(email);
      track({ name: 'login_succeeded', props: {} });
      await startSession(user);
      notify.success('Вы вошли', user.email);
    } catch (reason) {
      track({ name: 'login_failed', props: { reason: toLoginFailureReason(reason) } });
      setError(describeLoginError(reason));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitLogin();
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
