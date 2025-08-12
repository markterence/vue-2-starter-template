# Vue 2 app

> ![a][2351] A Vue.js project
> No E2E test config.

## Contents

This project includes a `docs` folder with more details on:

1.  [Setup and development](docs/development.md)
1.  [Languages and technologies](docs/tech.md)
1.  [Routing, layouts, and views](docs/routing.md)
1.  [State management](docs/state.md)
1.  [Linting](docs/linting.md)


## Getting started

```bash

# 1. Install dependencies. Make sure yarn is installed: https://yarnpkg.com/lang/en/docs/install
yarn

# serve with hot reload at localhost:8080
yarn run dev
# or
yarn start

# build for production with minification
yarn run build

# run unit tests
yarn run unit
# or
yarn run test

# run all tests
yarn test

# lint and fix
yarn run lint
```




## Features

- Automatic vuex module registration.
- Automatic global base component registration.
- [vuex](https://github.com/vuejs/vuex) State Management
- [vue-router](https://github.com/vuejs/vue-router)
- [axios](https://github.com/axios/axios) HTTP client
- [Read more here](docs/tech.md).

No E2E test config. Stripped `"@vue/cli-plugin-e2e-cypress": "4.2.x"`. Install in `package.json` if needed.



[2351]: docs/389446922881990660.png
