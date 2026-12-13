type Issue = { path: PropertyKey[]; message: string };

export const formatValidationError = (issues: Issue[]) => {
  const [issue] = issues;
  const field = issue?.path.map(String).join('.') || 'request';
  return `Invalid ${field}: ${issue?.message ?? 'bad value'}`;
};
