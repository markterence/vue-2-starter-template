<script>
import store from '@state/store';

export default {

  data() {
    return {
      newUser: {
        first_name: '',
        last_name: '',
        email: '',
      }
    };
  },
  computed: {
    users: {
      get(){
        return store.getters['users/getCachedUsers'];
      },
      set(value) {
        store.commit('users/CACHE_USERS', value);
      }
    }
  },

  methods: {
    createUser() {
      store.dispatch('users/createUserLocal', this.newUser)
        .then(async () => {
          this.newUser = { first_name: '', last_name: '', email: '' };
          this.$bvModal.hide('modal-1');

          this.$bvToast.toast('User created successfully!', {
            title: 'Success',
            variant: 'success',
            solid: true,
          });
        })
        .catch(error => {
          console.error('Error creating user:', error);
        });
    }
  },

  async mounted() {
    // Fetch users from the store
    await store.dispatch('users/fetchUsersLocal');
    console.log('Users fetched:', this.users);
  }

}
</script>

<template>
  <div>
     <b-container fluid>
      <div class="py-3">
        <h3>
          Customers
        </h3>

        <div class="d-flex justify-content-end mb-3">

          <b-button v-b-modal.modal-1>Create</b-button>
        </div>

        <b-table hover :items="users"></b-table>


        <b-modal id="modal-1" title="Create User" hide-footer>
          <b-form @submit.prevent="createUser">
            <b-form-group label="First Name">
              <b-form-input v-model="newUser.first_name" required></b-form-input>
            </b-form-group>
            <b-form-group label="Last Name">
              <b-form-input v-model="newUser.last_name" required></b-form-input>
            </b-form-group>
            <b-form-group label="Email">
              <b-form-input v-model="newUser.email" type="email" required></b-form-input>
            </b-form-group>

            <b-button type="submit" variant="primary">Create</b-button>
          </b-form>
        </b-modal>
      </div>
    </b-container>

  </div>
</template>
