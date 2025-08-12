<template>
  <b-nav-item
    :exact-active-class="$style.sidebarLinkActive"
    :link-classes="[$style.sidebarLink, 'text-light mx-2 p-2 rounded-lg']"
    :to="resolveRoutePath(volume.path)"
  >
    <slot> {{ volume.name }} </slot>
  </b-nav-item>
</template>

<script>
export default {
  // eslint-disable-next-line vue/require-prop-types
  props: ['volume'],

  methods: {
    resolveRoutePath(path) {
      // If the path is not defined, return the default route
      if (!path) {
        return '/';
      }

      if (typeof path === 'string') {
        return path;
      }

    },
  },
}
</script>

<style module>
.sidebarLink {
  margin-top: 2px;
  margin-bottom: 2px;
}

.sidebarLink:hover {
  background-color: hsl(210, 10%, 15%);
}

.sidebarLinkActive {
  background-color: hsl(210, 10%, 12%);
}
</style>
