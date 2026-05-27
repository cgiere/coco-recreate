<template>
    <div class="v-bar" :class="{ '--right-align': rightAlign }">
        <span class="[ background ]" />
    </div>
</template>

<script setup></script>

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
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
    }
}

</style>