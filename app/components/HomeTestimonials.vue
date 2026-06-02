<template>
  <section class="home-testimonials pad-b" :class="{ 'has-bar': barBackground }">
    <QuotesCarousel :quotes="quotes" />
    <ScrollFxBar v-if="vBar" :background="vBar" />
  </section>
</template>

<script setup>
const props = defineProps({
  quotes: {
    type: Array,
    required: true
  },
  vBar: {
    type: String
  }
});
</script>

<style lang="scss">
section.home-testimonials {
    position: relative;

    .quotes-carousel-wrapper {
        padding: span(0.5) 0;
    }
}
</style>
