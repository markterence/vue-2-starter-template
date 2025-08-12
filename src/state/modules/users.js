import axios from 'axios'
import { getSavedState, saveState } from '@utils/localstorage';
import { USERS_STORAGE_KEY } from '@/src/constants/storage-keys';

export const state = {
  cached: [],
  cached_users: [],
}

export const getters = {
  getCachedUsers: (state) => state.cached_users,
}

export const mutations = {
  CACHE_USER(state, newUser) {
    state.cached.push(newUser)
  },

  CACHE_USERS(state, users) {
    state.cached_users = users
  }
}

export const actions = {
  // This is automatically run in `src/state/store.js` when the app
  // starts, along with any other actions named `init` in other modules.
  init({ state, commit, dispatch }) {
    // Preload sample customers
    // check local storage for existing users
    const localUsers = getSavedState(USERS_STORAGE_KEY) || [];
    if (localUsers.length > 0) {
      commit('CACHE_USERS', localUsers);
    } else {
      // If no users are found, create a sample user
      const sampleUsers = [{
        id: Date.now(),
        first_name: 'sampleuser',
        last_name: 'sampleuser',
        email: 'customer1@example.com',
      }]
      // Save the sample user to local storage
      saveState(USERS_STORAGE_KEY, sampleUsers);
      commit('CACHE_USERS', sampleUsers);
    }
  },

  fetchUser({ commit, state, rootState }, { username }) {
    // 1. Check if we already have the user as a current user.
    const { currentUser } = rootState.auth
    if (currentUser && currentUser.username === username) {
      return Promise.resolve(currentUser)
    }

    // 2. Check if we've already fetched and cached the user.
    const matchedUser = state.cached.find((user) => user.username === username)
    if (matchedUser) {
      return Promise.resolve(matchedUser)
    }

    // 3. Fetch the user from the API and cache it in case
    //    we need it again in the future.
    return axios.get(`/api/users/${username}`).then((response) => {
      const user = response.data
      commit('CACHE_USER', user)
      return user
    })
  },

  createUserLocal({ commit }, userData) {
    const newUser = { ...userData, id: Date.now() };

    const existingUsers = getSavedState(USERS_STORAGE_KEY) || [];
    existingUsers.push(newUser);
    saveState(USERS_STORAGE_KEY, existingUsers);

    commit('CACHE_USERS', existingUsers);

    return Promise.resolve(newUser);
  },


  fetchUsersLocal({ commit, state }) {
    // Check if we already have cached users
    if (state.cached_users.length > 0) {
      return Promise.resolve(state.cached_users)
    }

    // Get local users from local storage
    const localUsers = getSavedState(USERS_STORAGE_KEY) || [];

    commit('CACHE_USERS', localUsers);
    return localUsers
  },
}
