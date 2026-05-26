<template>
    <button ref="button" class="ellipse" @pointerenter="handleEnter" @pointerleave="handleLeave">
        <span class="ellipse_fill" ref="fill"></span>
        <span class="ellipse_label">
            <slot />
        </span>
    </button>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';

const button = ref(null)
const fill = ref(null)

onMounted(() => {
    gsap.set(fill.value, { xPercent: -50, yPercent: -50, scale: 0 });
});

function handleEnter(event) {
    const rect = button.value.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    gsap.fromTo(
        fill.value,
        { x, y, xPercent: -50, yPercent: -50, scale: 0 }, 
        { scale: 1, duration: 0.45, ease: 'power3.out' }
    )
}

function handleLeave() {
    gsap.to(fill.value, {
        scale: 0,
        duration: 0.35,
        ease: 'power3.inOut'
    })
}

</script>

<style lang="scss">

.ellipse {
    position: relative;
    width: 160px;
    height: 80px;
    padding-top: 1px;
    border: 4px solid $turquoise;
    border-radius: 50%;
    overflow: hidden;
    background: transparent;
    color: inherit;
    font-weight: bold;
    cursor: pointer;
}

.ellipse_fill {
    position: absolute;
    width: 480px;
    height: 240px;
    border-radius: 50%;
    background: $turquoise;
    transform-origin: center;
}

.ellipse_label {
    position: relative;
    z-index: 1;
}

</style>