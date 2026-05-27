<template>
    <div class="v-hero-shape"><span /></div>
</template>

<style lang="scss">
.v-hero-shape {
    position: absolute;
    top: 50%;
    right: 0%;
    width: span(3);
    aspect-ratio: 69/141;
    transform: translateY(-50%);

    span {
        @include abs-fill;
        background-image: url('/svgs/diagonal-circle.svg');
        background-repeat: no-repeat;
        background-position: 100% 50%;
        background-size: contain;
        transform: translateY(-50%);
    }

    @include respond-to($tablet) {
        width: span(1.5);
    }
}
</style>