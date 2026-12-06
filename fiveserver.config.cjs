module.exports = {
  port: 5500,
  host: '127.0.0.1',
  open: false,
  proxy: {
    '/api': 'http://my-portfolio.test/api',
    '/storage': 'http://my-portfolio.test/storage'
  }
};
