<script>
// import NavBar from '@components/nav-bar.vue'
import HonoSidebar from '@components/HonoSidebar.vue'

export default {
  components: { HonoSidebar },
}
</script>

<template>
  <div>
    <HonoSidebar />

    <slot />
  </div>
</template>
