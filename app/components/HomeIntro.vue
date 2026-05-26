<template>
    <section class="home-intro pad-b overlap" :class="{ 'overlap': overlap }">
        <div class="gutter">
            <div class="media-holder">
                <img :src="image.src" :alt="image.alt" />
            </div>
            <div class="content">
                <h2>{{ title }}</h2>
                <p class="pre">{{ copy }}</p>
                <EllipseButton> Our Capabilities </EllipseButton>
            </div>
        </div>
    </section>
</template>

<script setup>

const image = {
    src: '/images/home-intro.jpg',
    alt: 'Home Intro Image'
}

const title = "We solve creative problems, connecting people and resources.";

const copy = "We see every creative challenge as an opportunity to forge stronger connections between brands and their audiences. By bringing together the right minds, methods, and moments, we help organizations navigate today's complex media landscape with purpose and a lasting return on investment.";

</script>

<style lang="scss">
section.home-intro {
    width: 100%;

    .gutter {
        .media-holder {
            position: relative;
            width: 100%;
            aspect-ratio: 8/7;
            overflow: hidden;
            
            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center center;
            }
        }

        .content {
            h2 {
                margin-top: $space-xl;
            }

            p {
                margin: $space-m 0 $space-l;
            }
        }
    }

    @include respond-to($tablet) {
        &.overlap {
            padding-bottom: 0px;
        }

        .gutter {
            display: flex;
            justify-content: space-between;

            .media-holder {
                width: span(5);
                z-index: 1;
            }

            .content {
                width: span(6);
                padding-bottom: calc(#{span(1)} + #{$space-l});

                h2 {
                    margin-top: $space-m;
                }

                p {
                    margin: $space-m 0 $space-xl;
                }
            }
        }
    }

    @include respond-to($large-tablet) {
        &.overlap {
            padding-bottom: 0px;
        }

        .gutter {
            .content {
                h2 {
                    margin-top: $space-xl;
                    white-space: pre-line;
                }

                p {
                    max-width: 600px;
                    margin: $space-l 0 40px;
                }
            }
        }
    }

    @include respond-to($desktop) {
        .gutter {
            .content {
                width: span(5);
                margin-right: span(1);

                h2 {
                    margin-top: $space-2xl;
                }
            }
        }
    }

    @include respond-to($average-desktop) {
        .gutter {
            .content {
                h2 {
                    margin-top: $space-3xl;
                }
            }
        }
    }
}
</style>