export const sanitizer = (input: string) => {
  return input.trim().replace(/[<>"'`&]/g, '');
};
