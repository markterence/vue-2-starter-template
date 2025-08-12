<script>
import appConfig from '@src/app.config'
import HomeLayout from '@layouts/home.vue'
import HomeNav from '@components/HomeNav.vue'

export default {
  page: {
    title: 'Home',
    meta: [{ name: 'description', content: appConfig.description }],
  },
  components: {
    HomeLayout,
    HomeNav,
   },

   methods: {}
}
</script>

<template>
  <HomeLayout>
      <div :class="$style.content">

       <HomeNav :title="''"/>
        <b-container fluid>
          <div class="py-3">
            <RouterView />
          </div>
        </b-container>
      </div>
  </HomeLayout>
</template>

<style module>
.content {
  margin-left: 240px;
}
</style>
