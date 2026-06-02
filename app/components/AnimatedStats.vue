<template>
    <div class="stats" ref="statsEl">
        <span v-for="stat in stats" :key="stat.label" class="stat">
            <span class="stat-count fs-h1">{{ Math.round(stat.displayed).toLocaleString() }}{{ stat.suffix ?? '+'
                }}</span>
            {{ stat.label }}
        </span>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statsEl = ref(null);

const props = defineProps({
  stats: {
    type: Array,
    required: true,
  },
});

onMounted(() => {
    ScrollTrigger.create({
        trigger: statsEl.value,
        start: 'top 80%',
        once: true,
        onEnter: () => {
            props.stats.forEach((stat) => {
                gsap.to(stat, {
                    displayed: stat.target,
                    duration: 2,
                    ease: 'power1.in',
                });
            });
        },
    });
});

</script>

<style lang="scss">
.stats {
  display: flex;
  margin-bottom: span(1);
  padding: span(1);
  flex-wrap: wrap;
  justify-content: space-between;
  background-color: $tint-blue;

  .stat {
    display: flex;
    width: 50%;
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: span(1);

    &:nth-last-child(-n + 2) {
      margin-bottom: 0;
    }
  }
}

@include respond-to($tablet) {
  .stats {
    .stat {
      width: 25%;
      align-items: center;

      &:nth-last-child(-n + 4) {
        margin-bottom: 0;
      }
    }
  }
}
</style>