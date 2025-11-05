import * as bcrypt from 'bcrypt';

export const comparePassword = (
  plainPwd: string,
  hashedPwd: string,
): boolean => {
  return bcrypt.compareSync(plainPwd, hashedPwd);
};

export const hashPassword = (plainText: string): string => {
  return bcrypt.hashSync(plainText, 10);
};
