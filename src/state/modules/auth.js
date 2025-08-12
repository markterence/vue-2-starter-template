import axios from 'axios'
import { axiosErrorHandler } from '@state/helpers';
export const state = {
  currentUser: getSavedState('auth.currentUser'),
  user: null,
  errors: null,
  emailError: null,
  passwordError: null,
}

export const mutations = {
  SET_CURRENT_USER(state, newValue) {
    state.currentUser = newValue
    saveState('auth.currentUser', newValue)
    setDefaultAuthHeaders(state)
  },
  SET_USER(state, newValue) {
    state.user = newValue;
  },
  SET_AXIOS_ERROR(state, error) {
    state.errors = axiosErrorHandler(error)
  },
  SET_EMAIL_ERROR(state, message) {
    state.emailError = message
  },
  SET_PASSWORD_ERROR(state, message) {
    state.passwordError = message
  }

}

export const getters = {
  // Whether the user is currently logged in.
  loggedIn(state) {
    return !!state.currentUser
  },
  getUser: state => !!state.user,
  getEmailError: state => state.emailError,
  getPasswordError: state => state.passwordError

}

export const actions = {
  // This is automatically run in `src/state/store.js` when the app
  // starts, along with any other actions named `init` in other modules.
  init({ state, dispatch }) {
    setDefaultAuthHeaders(state)
    dispatch('validate')
  },

  // Logs in the current user.
  logIn({ commit, dispatch, getters }, { username, password } = {}) {
    if (getters.loggedIn) return dispatch('validate')

    return axios
      .post('/api/session', { username, password })
      .then((response) => {
        const user = response.data
        commit('SET_CURRENT_USER', user)
        return user
      })
  },

  // Login implementation II, `username` also stands for `email`
  // (prefer email logins rather than username.)
  passwordLogin({ commit, dispatch, getters }, { username, password } = {}) {
    commit('SET_CURRENT_USER', null)
    return axios
      .post('/api/auth/v2/login', { username, password }).then(response => {
        const user = response.data
        commit('SET_CURRENT_USER', user)
        commit('SET_EMAIL_ERROR', null)
        commit('SET_PASSWORD_ERROR', null)
        return user
    }).catch(error=>{
      const { data } = error.response;

      if (data.email && data.email.length > 0) {
        commit('SET_EMAIL_ERROR', data.email[0])
      } else commit('SET_EMAIL_ERROR', null)
      if (data.password && data.password.length > 0) {
        commit('SET_PASSWORD_ERROR', data.password[0])
      } else commit('SET_PASSWORD_ERROR', null)
    })
  },


  // Logs out the current user.
  logOut({ commit }) {
    commit('SET_CURRENT_USER', null)
  },

  // Validates the current user's token and refreshes it
  // with new data from the API.
  validate({ commit, state }) {
    if (!state.currentUser) return Promise.resolve(null)

    return axios
      .get('/api/session')
      .then((response) => {
        const user = response.data
        commit('SET_CURRENT_USER', user)
        return user
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          commit('SET_CURRENT_USER', null)
        } else {
          console.warn(error)
        }
        return null
      })
  },
}

// ===
// Private helpers
// ===

function getSavedState(key) {
  return JSON.parse(window.localStorage.getItem(key))
}

function saveState(key, state) {
  window.localStorage.setItem(key, JSON.stringify(state))
}

function setDefaultAuthHeaders(state) {
  axios.defaults.headers.common.Authorization = state.currentUser
    ? state.currentUser.token
    : ''
}
