<template>
    <div class="v-bar" :class="{ '--right-align': rightAlign }">
        <span :class="[background]" />
    </div>
</template>

<script setup>
const props = defineProps({
    background: {
        type: String
    },
    rightAlign: {
        type: Boolean,
        required: false,
        default: false
    }
});
</script>

<style lang="scss">
.v-bar {
    position: absolute;
    top: 100%;
    right: span(0.5);
    width: 5px;
    height: span(4);
    display: flex;
    transform: translateX(50%) translateY(-50%);
    z-index: 1;

    span {
        position: absolute;
        display: block;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        will-change: transform;
    }

    @include respond-to($tablet) {
        right: auto;
        left: span(1);
        width: 7px;
        height: span(3);
        transform: translateX(-50%) translateY(-50%);

        &.--right-align {
            left: auto;
            right: span(1);
            transform: translateX(50%) translateY(-50%);
        }
    }

    @include respond-to($large-tablet) {
        height: span(2);
    }
}
</style>
