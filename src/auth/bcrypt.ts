import * as bcrypt from 'bcrypt';

export async function hashPassword(rowPassword, saltRound = 10) {
  const hashedPassword = await bcrypt.hash(rowPassword, saltRound);
  return hashedPassword;
}
