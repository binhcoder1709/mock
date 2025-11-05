export const extractBearerToken = (token: string): string => {
  return token.split(' ')[1];
};
