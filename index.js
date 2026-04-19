const Router = require('./lib/router');

function createApp(opts) {
  const options = opts || {};
  const router = new Router({ caseSensitive: options.caseSensitive === true });

  return {
    get: function (path, handler) { router.add('GET', path, handler); },
    post: function (path, handler) { router.add('POST', path, handler); },
    put: function (path, handler) { router.add('PUT', path, handler); },
    delete: function (path, handler) { router.add('DELETE', path, handler); },
    handle: function (method, path) { return router.match(method, path); },
    routes: function () { return router.list(); },
  };
}

module.exports = createApp;
module.exports.createApp = createApp;
