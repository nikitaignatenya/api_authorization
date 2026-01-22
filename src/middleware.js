async function checkRequest(req, res, next) {
  const { username, mail, password, created_at } = req.body;

  const nameRegex = /^[А-Яа-яA-Za-z -]+$/;
  const regexData = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]) ([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  if (!username) throw new Error('Нет Username');
  if (!nameRegex.test(username)) throw new Error('Username Invalid');
  if (!/^[a-zA-Z0-9\-\_\.]+@[a-z]+\.[a-z]+$/gm.test(mail)) throw new Error('Mail invalid');
  if (passwordRegex.test(password)) throw new Error('Password Invalid');

  if (regexData.test(created_at)) throw new Error('Data invalid');

  next();
}

module.exports = { checkRequest };
