<template>
    <div class="stats" ref="statsEl">
        <span v-for="stat in animatedStats" :key="stat.label" class="stat">
            <span class="stat-count fs-h1">{{ Math.round(stat.displayed).toLocaleString() }}{{ stat.suffix ?? '+' }}</span>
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

const animatedStats = reactive([
    { label: "Projects",                target: 1000,   displayed: 0 },
    { label: "Assets Delivered",        target: 20000,  displayed: 0 },
    { label: "Happy Client",            target: 175,    displayed: 0 },
    { label: "Television Episodes",     target: 125,    displayed: 0 },
    { label: "Agency Collaborations",   target: 75,     displayed: 0 },
    { label: "Creative Comrades",       target: 2500,   displayed: 0 },
    { label: "Years In Operation",      target: 5,      displayed: 0 }, 
    { label: "Unhappy Clients",         target: 2,      displayed: 0, suffix: ''},
]);

const maxTarget = Math.max(...animatedStats.map(s => s.target));

onMounted(() => {
    ScrollTrigger.create({
        trigger: statsEl.value,
        start: 'top 80%',
        once: true,
        onEnter: () => {
            animatedStats.forEach((stat) => {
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
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    row-gap: 48px;
    align-items: start;
    background-color: $tint-blue;
    margin-bottom: span(1);
    padding: span(1);

    .stat {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 8px;
    }

}

</style>