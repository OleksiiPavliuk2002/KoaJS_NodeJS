const Koa = require('koa');
const app = new Koa();
const data = require('./data');

app.use(async ctx => {
  const path = ctx.path;
  const query = ctx.query;

  if (path === '/genre' && ctx.method === 'GET') {
    const genres = [];
    data.forEach(b => { if (!genres.includes(b.genre)) genres.push(b.genre); });
    ctx.body = genres;
    return;
  }

  if (path === '/author' && ctx.method === 'GET') {
    const authors = [];
    data.forEach(b => { if (!authors.includes(b.author)) authors.push(b.author); });
    ctx.body = authors;
    return;
  }

  if (path === '/book' && ctx.method === 'GET') {
    const { filter, type, value } = query;

    if (!filter) {
      ctx.body = data;
      return;
    }

    const numVal = Number(value);
    if (Number.isNaN(numVal)) {
      ctx.body = [];
      return;
    }

    let books = [];
    if (filter === 'year') {
      books = type === 'gte' ? data.filter(b => b.publicationYear >= numVal) : data.filter(b => b.publicationYear <= numVal);
    } else if (filter === 'price') {
      books = type === 'gte' ? data.filter(b => b.price >= numVal) : data.filter(b => b.price <= numVal);
    }

    ctx.body = books;
    return;
  }

  ctx.status = 404;
  ctx.body = 'Not Found';
});

module.exports = app; //need for testing