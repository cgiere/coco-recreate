<template>
    <section class="hero bg-black fg-beige">
        <div class="media-wrapper">
            <div class="media-holder">
                <img :src="image.src" :alt="image.alt" />
            </div>
        </div>
        <div class="gutter-lg">
            <h1>
                <img :src="store.src" :alt="store.alt" />
            </h1>
            <p class="pre">
                {{ hero_copy }}
            </p>
            <EllipseButton> Our Work </EllipseButton>
        </div>
        <ScrollFxHero />
    </section>
</template>

<script setup>

const image = {
    src: '/images/hero.jpg',
    alt: 'Hero image'
}

const store = {
    src: '/images/coco-media-logo.svg',
    alt: 'Coco Media'
}

const hero_copy = "We exist to create value through media. We are powered by comprehensive process, transparent communication, and collaborative excellence.";
</script>

<style lang="scss">
section.hero {
    
    @include respond-to($tablet) {
        padding-top: span(1.5);
    }

    @include respond-to($large-tablet) {
        padding-top: span(1);
    }

    position: relative;
    // padding: 67px 0 span(6);
    // box-sizing: border-box;

    .media-wrapper {
        @include abs-fill;
        overflow: hidden;

        .media-holder {
            @include abs-fill;
            overflow: hidden;

            img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }
    }

    .gutter-lg {
        position: relative;
        padding: $space-2xl 0;

        h1 {
            position: relative;
            width: 206px;
            height: 44px;
            font-size: 0px;
            color: transparent;
            @include flat-logo($beige);
        }

        p {
            width: span(12);
            max-width: 520px;
            margin: $space-m 0 $space-l;
        }
    }

    // @include respond-to($average-desktop) {
    //     padding: 82px 0 span(1);
    // }

    @include respond-to($large-tablet) {
        padding: 82px 0 span(2);

        .gutter-lg {
            h1 {
                width: 320px;
                height: 68px;
            }

            p {
                margin: $space-l 0 40px;
            }
        }
    }
}
</style>
