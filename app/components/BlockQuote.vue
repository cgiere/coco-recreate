<template>
    <div class="block-quote-wrapper">
        <blockquote class="quote">
            <span class="quote-start fs-h1">“</span>
            <p class="quote-text fs-h2">{{ quote }}</p>
            <span class="quote-end fs-h1">”</span>
        </blockquote>
        <cite v-if="name || title" class="source fs-t2">
            <span v-if="name">{{ name }}</span>
            <span v-if="title" class="title">{{ title }}</span>
        </cite>
    </div>
</template>

<script setup>
defineProps({
    quote: String,
    name: String,
    title: String,
});
</script>

<style lang="scss">
.block-quote-wrapper {
    .quote {
        display: flex;
        flex-direction: column;

        .quote-start,
        .quote-end {
            color: $red;
            font-size: 70px;
        }

        .quote-start {
            margin-bottom: -$space-l;
        }

        .quote-text {
            margin-bottom: $space-m;
        }

        .quote-end {
            align-self: flex-end;
            margin-bottom: -$space-m;
        }
    }

    .source {
        display: block;
        margin-left: span(.25);
        font-style: normal;

        span {
            &.title {
                font-family: $avenir-medium;
                text-transform: uppercase;
                font-weight: normal;
            }

            &:nth-child(2) {
                &:before {
                    content: '\00a0_\00a0';
                }
            }
        }
    }

    @include respond-to($tablet) {
        .quote {
            margin-bottom: $space-xl;

            .quote-text {
                width: span(9);
                margin-bottom: -$space-xl;
            }
            .quote-end {
                transform: translateX(#{span(1)});
            }
        }
    }
}
</style>