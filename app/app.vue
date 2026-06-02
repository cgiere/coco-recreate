<template>
  <div>
    <Header />
    <Transition name="menu">
      <MobileMenu v-if="store.menu_open" />
    </Transition>
    <div id="mobile-shifter" :class="{ 'is-mobile-menu-open': store.menu_open }">
      <NuxtPage />
      <Footer />
    </div>
    <DevOnly>
      <GridOverlay />
    </DevOnly>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from 'vue';
import { useSiteStore } from '~/stores/store';

const store = useSiteStore();

onMounted(() => {
  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', onScroll, { passive: true });
  onResize();
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  window.removeEventListener('scroll', onScroll);
});

function onResize() {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);

  if (window.innerWidth >= 768 && store.menu_open) {
    store.setMenuOpen(false);
  }
}

function onScroll() {
  const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
  store.setScrollY(scrollY);
  store.setInvertHeader(scrollY > 0);
}
</script>

<style lang="scss">

</style>
