<template>
    <div class="quotes-carousel-wrapper" :class="{ '--full': full }">
        <ClientOnly>
            <swiper-container ref="swiperRef" loop="true" grab-cursor="true" @swiperslidechange="onSlideChange">
                <swiper-slide v-for="(quote, index) in quotes" class="swiper-slide" :key="index">
                    <div class="inner">
                        <BlockQuote :quote="quote.quote" :name="quote.name" :title="quote.title" />
                    </div>
                </swiper-slide>
            </swiper-container>
        </ClientOnly>
        <div class="controls">
            <button class="prev" @click="slidePrev()">
                <div class="icon" />
            </button>
            <span class="indices fs-small">
                {{ String(state.current_index + 1).padStart(2, '0') }} | {{ String(quotes.length).padStart(2, '0') }}
            </span>
            <button class="next" @click="slideNext()">
                <div class="icon" />
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

const props = defineProps({
  verticalBarColor: {
    type: String,
    required: true
  },
  quotes: {
    type: Array,
    required: true
  }
});

const state = reactive({
    current_index: 0
});

const swiperRef = ref(null);

onMounted(async () => {
    const { register } = await import('swiper/element/bundle');
    register();
});

function onSlideChange() {
    const swiper = swiperRef.value?.swiper;
    if (swiper) {
        state.current_index = swiper.realIndex;
    }
}

function slidePrev() {
    swiperRef.value.swiper.slidePrev();
}

function slideNext() {
    swiperRef.value.swiper.slideNext();
}
</script>

<style lang="scss">
.quotes-carousel-wrapper {
    position: relative;

    swiper-container {
        cursor: grab;
    }

    .swiper-slide {
        position: relative;
        width: 100%;
        display: flex;


        .inner {
            margin: 0 span(1.5);
        }
    }
    
    .controls {
        margin: $space-xl span(1) 0;
        padding-left: span(1);
        display: flex;
        align-items: center;
        flex-wrap: nowrap;

        .prev,
        .next {
            background: none;
            border-radius: 0;
            border: none;
            cursor: pointer;
            height: 32px;
            position: relative;
            width: 32px;
            .icon {
                @include arrow-next($red);
                height: 50%;
                left: 50%;
                position: absolute;
                top: 50%;
                transform: translate3d(-50%, -50%, 0);
                width: 50%;
            }
        }

        .prev {
            margin-left: -9px;

            .icon {
                @include arrow-prev($red);
            }
        }

        .indices {
            line-height: 1;
            margin: 0 $space-s;
        }

        .next {
            .icon {
                @include arrow-next($red);
            }
        }
    }

    @include respond-to($tablet) {
        &.--full {
            .swiper-slide {
                .inner {
                    margin: 0 span(2);
                }
            }

            .controls {
                margin: $space-2xl span(2) 0;
                padding-left: span(1);
            }
        }

        .controls {
            margin: $space-2xl span(1) 0;
        }
    }

    @include respond-to($large-tablet) {
        &.--full {
            .controls {
                margin: $space-3xl span(2) 0;
            }
        }

        .controls {
            margin: $space-3xl span(1) 0;
            padding-left: span(1);
        }
    }
}
</style>