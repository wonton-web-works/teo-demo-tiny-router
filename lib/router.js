const VERBS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

class Router {
  constructor(opts) {
    const options = opts || {};
    this.caseSensitive = options.caseSensitive === true;
    this.routes = [];
  }

  add(method, path, handler) {
    if (!VERBS.includes(method)) {
      throw new Error('Unknown HTTP verb: ' + method);
    }
    if (typeof handler !== 'function') {
      throw new Error('handler must be a function');
    }
    const normalized = this.caseSensitive ? path : path.toLowerCase();
    this.routes.push({ method: method, path: normalized, handler: handler });
  }

  match(method, path) {
    const target = this.caseSensitive ? path : path.toLowerCase();
    const route = this.routes.find(function (r) {
      return r.method === method && r.path === target;
    });
    return route ? route.handler() : null;
  }

  list() {
    return this.routes.map(function (r) {
      return { method: r.method, path: r.path };
    });
  }
}

module.exports = Router;
module.exports.Router = Router;
