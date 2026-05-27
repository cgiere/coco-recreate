<template>
    <section class="home-capabilities pad-b pull-fx">
        <div v-if="bgColor" class="backsplash" :class="[bgColor]"></div>
        <div class="gutter-lg">
            <div class="content">
                <p class="label fs-t1 pre"></p>
                <div class="primary">
                    <div class="title">
                        <h2 class="pre"> {{ subtitle }} </h2>
                        <EllipseButton> Our Clients & Comrades </EllipseButton>
                    </div>
                    <div class="richtext" :content="richtext">
                        <p class="upper-copy"> {{ copyUpper }} </p>
                        <p class="lower-copy"> {{ copyLower }} </p>
                    </div>
                </div>
            </div>
        </div>
        <div class="gutter grid">
            <div v-for="(item, index) in images" class="grid-item">
                <div class="image-holder">
                    <img :src="item.src" :alt="item.alt" />
                </div>
                <p v-if="item.caption" class="caption fs-t3">{{ item.caption }}</p>
            </div>
        </div>
    </section>
</template>

<script setup>
const bgColor = 'bg-tint-yellow';

const subtitle = "We work with the best companies in the world.";

const copyUpper = "We believe in the transformative power of ideas brought to life through media. We explore the intersections of culture, commerce, and connection to make intentional assets that endure.";
const copyLower = "Our approach is built on a deep understanding that the most powerful stories do more than capture attention; they shift perceptions, inspire action, and strengthen relationships.";

const images = [
    {
        src: '/images/team_clients1.jpg',
        alt: 'Client 1 Image'
    },
    {
        src: '/images/team_clients2.jpg',
        alt: 'Client 2 Image'
    },
    {
        src: '/images/team_clients3.jpg',
        alt: 'Client 3 Image'
    }
];

</script>

<style lang="scss">
section.home-capabilities {
    &.pull-fx {
        position: relative;
        padding-top: span(1);
    }

    .backsplash {
        position: absolute;
        top: -85px;
        left: 0px;
        right: 0px;
        bottom: span(1.5);
    }

    .gutter-lg {
        position: relative;

        .content {
            .label {
                margin-bottom: $space-m;
                display: flex;
            }

            .primary {
                display: flex;
                gap: $space-l;

                .title {
                    flex: 2;
                    margin-bottom: $space-m;

                    h2 {
                        margin-bottom: $space-m;
                    }
                }

                .richtext {
                    flex: 3;
                }
            }
        }
    }

    .gutter {
        position: relative;
        margin-top: $space-xl;
        display: flex;
        gap: $space-l;

        .grid-item {
            position: relative;
            width: calc(33.33% - #{$space-m});
            display: flex;
            flex-direction: column;

            &:last-child {
                box-shadow: 0 span(0.25) span(0.75) rgba(0, 0, 0, 0.12);
            }

            .image-holder {
                position: relative;
                width: 100%;
                aspect-ratio: 4/3;
                overflow: hidden;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center center;
                }
            }

            .caption {
                width: 100%;
                padding: 0.5em;
                background-color: $white;
                box-sizing: border-box;
                display: flex;
            }
        }
    }

    @include respond-to($desktop) {
        &.pull-fx {
            margin-top: -$space-2xl;
        }
    }
}
</style>