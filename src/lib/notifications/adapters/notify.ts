import { toast } from 'sonner';

const optionsOf = (description?: string) => (description === undefined ? {} : { description });

export const notify = {
  success: (title: string, description?: string) => toast.success(title, optionsOf(description)),
  info: (title: string, description?: string) => toast.info(title, optionsOf(description)),
  error: (title: string, description?: string) => toast.error(title, optionsOf(description)),
};
