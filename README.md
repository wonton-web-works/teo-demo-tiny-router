# tiny-router

A minimal HTTP router utility written in CommonJS. Two source files (`index.js`, `lib/router.js`) and a `package.json` that does not yet declare `"type": "module"`.

## Usage (CommonJS, current)

```js
const createApp = require('tiny-router');

const app = createApp();
app.get('/hello', () => 'hello world');
console.log(app.handle('GET', '/hello'));
```

## Migration target

The library should be ported to ES Modules so it can be consumed by ESM-only downstream projects:

- `index.js` — switch to `import` / `export`
- `lib/router.js` — switch to `import` / `export`
- `package.json` — add `"type": "module"`

After migration, the same usage example should work with `import createApp from 'tiny-router'`.
