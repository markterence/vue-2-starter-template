import { mapState, mapGetters, mapActions } from 'vuex'
import _ from 'lodash'
export const authComputed = {
  ...mapState('auth', {
    currentUser: (state) => state.currentUser,
  }),
  ...mapGetters('auth', ['loggedIn']),
}

export const authMethods = mapActions('auth', ['logIn', 'logOut', 'passwordLogin'])


export const axiosErrorHandler=(error, errorKey = 'Errors')=>{
	if (!error.response) {
    return ['Something went wrong. Please try again.']
	}

	if (typeof error.response.data === 'object') {
		if(typeof error.response.data[errorKey] === 'object'){
			if (error.response.data[errorKey])
				return  _.flatten(_.toArray(error.response.data[errorKey]));
		}
		else if(error.response.status === 405){
			return ['This function is not yet implemented.'];
		}
		else if(error.response.status === 401){
			return ['Expired Session'];
		}else{
			return _.flatten(_.toArray(error.response.data[errorKey]));
		}
	} else {
		return ['Something went wrong. Please try again.'];
	}
}
