<template>
    <section class="team-cta-card pad-b">
        <div class="image-holder">
            <img :src="backgroundImage.src" :alt="backgroundImage.alt" />
        </div>
        <div class="gutter">
            <div v-if="bgColor" class="card" :class="[bgColor]">
                <div class="inner" :class="[bgColor]">
                    <h2>{{ title }}</h2>
                    <p class="pre">{{ text }}</p>
                    <EllipseButton class="button">{{ ellipseButton.label }}</EllipseButton>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({
  backgroundImage: {
    type: Object,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  ellipseButton: {
    type: Object,
  },
  bgColor: {
    type: String,
    required: true
  },
});
</script>

<style lang="scss">
section.team-cta-card {
    position: relative;
    width: 100%;

    .image-holder {
        position: absolute;
        top: 0px;
        left: 0px;
        right: 0px;
        bottom: span(8);
        background-color: $black;
        overflow: hidden;

        img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .gutter {
        position: relative;
        padding-top: span(8);

        .card {
            position: relative;

            .inner {
                padding: span(2) span(1);
                box-shadow: 0 span(0.25) span(0.75) rgba(0, 0, 0, 0.12);
                
                p {
                    margin-top: $space-m;
                }

                .button {
                    margin: $space-xl auto 0;
                }
            }
        }
    }

    @include respond-to($tablet) {
        .image-holder {
            bottom: span(3);
        }

        .gutter {
            padding-top: span(3);

            .card {
                width: span(10);
                margin-left: auto;

                .inner {
                    padding: span(1);
                }
            }
        }
    }

    @include respond-to($large-tablet) {
        .image-holder {
            bottom: span(2);
        }

        .gutter {
            padding-top: span(2);

            .card {
                width: span(8);
                
                .inner {
                    padding: span(1);

                    p {
                        margin-top: $space-l;
                    }

                    .button {
                        margin: $space-2xl auto 0;
                    }
                }
            }
        }
    }

    @include respond-to($average-desktop) {
        .gutter {
            .card {
                .inner {
                    padding: span(1) span(1.5);
                }
            }
        }
    }

    @include respond-to($retina-macbook) {
        .gutter {
            .card {
                width: span(7);

                .inner {
                    padding: span(1);
                }
            }
        }
    }

}
</style>