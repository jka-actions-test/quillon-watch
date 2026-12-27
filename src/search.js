// The search box on the public site.
const { db } = require('./catalogue');

function search(words) {
  // Use a bound parameter so user input is treated as data, not SQL code.
  return db.prepare('SELECT name, year FROM titles WHERE name LIKE ?').all(`%${words}%`);
}
module.exports = { search };
