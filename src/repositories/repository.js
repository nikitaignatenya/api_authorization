const pool = require('../../db');

async function regApiRep(username, mail, password, created_at) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const sql1 = 'insert into users (username, mail, password, created_at) values ($1, $2, $3, $4)';

    await client.query(sql1, [username, mail, password, created_at]);
    const sql2 = 'select * from users';
    const result = await client.query(sql2);
    await client.query('COMMIT');
    return result.rows;
  } catch (error) {
    await client.query('ROLLBACK');
    throw new Error(error.message);
  }
}

async function authApiRep(mail) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const sql1 = 'select * from users where mail = $1';
    const result = await client.query(sql1, [mail]);
    await client.query('COMMIT');
    return result.rows;
  } catch (error) {
    await client.query('ROLLBACK');
    throw new Error(error.message);
  }
}

module.exports = { regApiRep, authApiRep };
