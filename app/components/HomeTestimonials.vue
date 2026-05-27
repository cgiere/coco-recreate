<template>
    <section class="home-testimonials pad-b" :class="{ 'has-bar': vBar }"> 
        <QuotesCarousel />
        <ScrollFxBar v-if="vBar" :background="vBar"/>
    </section>
</template>

<script setup></script>

<style lang="scss">
section.home-testimonials {
    position: relative;
}
</style>