<template>
  <b-sidebar
    id="sidebar-1"
    z-index="1"
    :visible="true"
    no-header-close
    bg-variant="dark"
    text-variant="light"
    no-close-on-route-change
    width="240px"
    :body-class="$style.sidebarScrollbar"
  >
    <template v-slot:title>
      <template>
        <div class="shadow">
          <div>
            <!--  -->
          </div>

          <div class="mt-4">
            <!--  -->
          </div>
        </div>
      </template>
    </template>

    <!-- content -->
    <div>
      <b-nav vertical class="my-1">
        <SidebarItemVolumeRouter
          v-for="v in sidebarItems"
          :key="`volume-${v.id}`"
          :volume="v"
        />
      </b-nav>
    </div>
    <template v-slot:footer>
      <SidebarFooter />
    </template>
  </b-sidebar>
</template>

<script>
import SidebarItemVolumeRouter from '@components/SidebarRouter.vue'
import SidebarFooter from '@components/SidebarFooter.vue';
import store from '@state/store';

export default {
  components: {
    SidebarItemVolumeRouter,
    SidebarFooter
  },

  computed: {
    sidebarItems() {
      return store.state.sidebar.staticSidebarItems;
    }
  },
}
</script>

<style module>
.sidebarScrollbar::-webkit-scrollbar-track,
.sidebarScrollbar {
  background: hsl(210, 10%, 18%);
  /* firefox scrollbar */
  scrollbar-width: thin;
  scrollbar-color: gray hsl(210, 10%, 15%);
}
</style>
