export function describeError(error) {
  const response = error.response;
  if (!response) return { message: 'Cannot reach the server. Please try again.', errors: [] };
  const { message, errors } = response.data || {};
  return {
    message: typeof message === 'string' ? message : 'Something went wrong. Please try again.',
    errors: Array.isArray(errors) ? errors.filter(item => typeof item === 'string') : [],
  };
}
