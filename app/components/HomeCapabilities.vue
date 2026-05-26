<template>
    <section class="home-capabilities pad-b pull-fx" :class="{ 'pull=fx': bgColor }">
        <div v-if="bgColor" class="backsplash" :class="[ bgColor ]" />
            <div class="gutter-lg">
                <div class="content">

                </div>
            </div>
    </section>
</template>

<script setup></script>

<style lang="scss">
section.home-capabilities {
    &.pull-fx {
        position: relative;
        padding-top: span(2);
    }

    .backsplash {
        position: absolute;
        top: 0px;
        left: 0px;
        right: 0px;
        bottom: span(3);
    }

    .gutter-lg {
        position: relative;
        
        // .content {
        //     .label
        // }
    }
}

</style>