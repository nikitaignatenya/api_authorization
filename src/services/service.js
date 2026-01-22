const bcrypt = require('bcrypt');

const { regApiRep, authApiRep } = require('../repositories/repository');
const saltround = 10;

async function regApi(username, mail, password, created_at) {
  const user = await authApiRep(mail);
  if (user.length) throw new Error('User уже есть');
  const hashPassword = await bcrypt.hash(password, saltround);
  const newUser = await regApiRep(username, mail, hashPassword, created_at);
  return newUser;
}
async function authApi(mail, password) {
  const user = await authApiRep(mail);
  if (!user.length) throw new Error('User не зарегестрирован');
  const hashPassword = user[0].password;
  if (!(await bcrypt.compare(password, hashPassword))) throw new Error('Пароль не совпадает');

  return user;
}

module.exports = { regApi, authApi };
