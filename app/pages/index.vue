<template>
    <div class="page">
      <template v-if="pageData">
        <HomeHero 
          :heroText="pageData.heroText"
          :ellipseButton="pageData.ellipseButton"
          :image="pageData.image"
          :store="pageData.store"
          :mobileImage="pageData.heroImageMobile"
        />
        <AnimatedStats 
          v-if="pageData.stats?.length"
          :stats="pageData.stats"
        />
        <HomeIntro 
          :image="pageData.intro.media[0]"
          :title="pageData.intro.title"
          :copy="pageData.intro.copy"
          :ellipseButton="pageData.intro.ellipseButton"
          :overlap="true"
        />
        <HomeCapabilities 
          :title="pageData.capabilities.title"
          :subtitle="pageData.capabilities.subtitle"
          :button="pageData.capabilities.ellipseButton"
          :richtext="pageData.capabilities.richtext"
          :bgColor="pageData.capabilities.backgroundColor ? pageData.capabilities.backgroundColor.bgid : 'bg-tint-yellow'"
          :images="pageData.capabilities.images"
        />
        <HomeTestimonials
          :quotes="pageData.testimonials.quotes"
          :vBar="pageData.testimonials.verticalBarColor ? pageData.testimonials.verticalBarColor.bgid : 'bg-navy'"
        />
        <CtaCard 
          :backgroundImage="pageData.cta.backgroundImage"
          :title="pageData.cta.title"
          :text="pageData.cta.text"
          :ellipseButton="pageData.cta.ellipseButton"
          :bgColor="pageData.cta.backgroundColor ? pageData.cta.backgroundColor.bgid : 'bg-tint-yellow'"
        />
      </template>
    </div>
</template>

<script setup>
import { useScrollFxBar } from '~/composables/scroll-fx.js';
import { useSanityData } from "~/lib/sanity";

definePageMeta({ ssr: false });

const pageData = useState('pageData', () => null);

onMounted(async () => {
  pageData.value = await useSanityData({ query: '*[_type == "page"]' });
  await nextTick();
  useScrollFxBar();
});
</script>

<style lang="scss"></style>
