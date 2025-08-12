<template>
  <b-nav-item-dropdown href="" right no-caret>
    <template v-slot:button-content>
      <b-avatar size="36px"></b-avatar>
    </template>
    <b-dropdown-item-button
      class="p-0 p-1"
      link-class="p-0 pl-1"
      @click="signOut"
    >
      Sign Out
    </b-dropdown-item-button>
  </b-nav-item-dropdown>
</template>

<script>
import { authMethods } from '@state/helpers';
export default {
  methods: {
    ...authMethods,

    signOut() {
      this.logOut();
      this.$router.replace('/login')
    }
  }
}
</script>
