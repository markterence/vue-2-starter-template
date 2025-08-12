import appConfig from '@src/app.config'

export function getSavedState(key) {
  const appKey = appConfig.appLocalStorageKey;
  return JSON.parse(window.localStorage.getItem(`${appKey}.${key}`));
}

export function saveState(key, state) {
  const appKey = appConfig.appLocalStorageKey;
  window.localStorage.setItem(`${appKey}.${key}`, JSON.stringify(state))
}
