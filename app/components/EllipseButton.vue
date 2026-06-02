<template>
    <button ref="button" class="box fs-cta" @pointerenter="handleEnter" @pointerleave="handleLeave">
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
    gsap.set(fill.value, { 
        xPercent: -50, 
        yPercent: -50, 
        scale: 0
    });
});

function handleEnter(event) {
    const rect = button.value.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // const diameter = Math.sqrt(rect.width ** 2 + rect.height ** 2) * 2.5;
    const width = rect.width * 3;
    const height = rect.height * 4.3;

    gsap.fromTo(
        fill.value,
        { x, y, width, height, xPercent: -50, yPercent: -50, scale: 0 }, 
        { scale: 1, duration: 1.50, ease: 'power3.out' }
    );
}

function handleLeave() {
    gsap.killTweensOf(fill.value);
    gsap.to(fill.value, {
        scale: 0,
        duration: 1,
        ease: 'power3.inOut'
    });
}

</script>

<style lang="scss">

.box {
    position: relative;
    padding: 0 $space-l;
    height: 60px;
    border-color: $turquoise;
    border-width: 3px;
    border-style: solid; 
    align-items: center;
    overflow: hidden;
    background: transparent;
    color: inherit;
    cursor: pointer;
    white-space: nowrap;
}

.ellipse_fill {
    position: absolute;
    border-radius: 50%;
    background: $turquoise;
    transform-origin: center;
}

.ellipse_label {
    position: relative;
    z-index: 1;
}

</style>