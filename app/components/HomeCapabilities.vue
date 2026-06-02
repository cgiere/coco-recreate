<template>
  <section class="home-capabilities pad-b pull-fx">
    <div v-if="bgColor" class="backsplash" :class="[ bgColor ]"></div>
    <div class="gutter-lg">
      <div class="content">
        <p class="label fs-t1 pre"></p>
        <div class="primary">
          <div class="title">
            <h2 class="pre"> {{ subtitle }} </h2>
            <EllipseButton> Our Clients & Comrades </EllipseButton>
          </div>
          <div class="richtext" :content="richtext">
            <p class="upper-copy"> {{ richtext[0]?.copy }} </p>
            <p class="lower-copy"> {{ richtext[1]?.copy }} </p>
          </div>
        </div>
      </div>
    </div>
    <div class="gutter grid">
      <div v-for="item in images" class="grid-item">
        <div class="image-holder">
          <img :src="item.src" :alt="item.alt" />
        </div>
        <p v-if="item.caption" class="caption fs-t3">{{ item.caption }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  ellipseButton: {
    type: Object
  },
  richtext: {
    type: Array,
    required: true
  },
  bgColor: {
    type: String,
    required: true
  }, 
  images: {
    type: Array,
    required: true
  }
});
</script>

<style lang="scss">
section.home-capabilities {
  &.pull-fx {
    position: relative;
    padding-top: span(1);
  }

  .backsplash {
    position: absolute;
    top: -20px;
    left: 0px;
    right: 0px;
    bottom: span(3);
  }

  .gutter-lg {
    position: relative;

    .content {
      display: flex;
      flex-direction: column;

      .label {
        margin-bottom: $space-m;
        display: flex;
      }

      .primary {
        display: flex;
        flex-direction: column;
        
        // gap: $space-l;

        .title {
          margin-bottom: $space-m;

          h2 {
            margin-bottom: $space-m;
          }
        }
      }
    }
  }

  .gutter {
    flex-direction: column;
    // position: relative;
    margin-top: $space-xl;
    display: flex;
    gap: $space-l;

    .grid-item {
      position: relative;
      width: 100%;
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

  @include respond-to($tablet) {
    .gutter-lg {
      .content {
        .primary {
          flex-direction: row;
          justify-content: space-between;
          .title {
            width: span(4);
          }

          .richtext {
            width: span(5);
          }
        }
      }
    }

    .gutter {
      flex-direction: row;

      .grid-item {
        width: calc(33.33% - #{$space-m});
      }
    }
  }

  @include respond-to($desktop) {
    .backsplash {
      position: absolute;
      top: -20px;
      left: 0px;
      right: 0px;
      bottom: span(1.5);
    }

    .gutter-lg {
      .content {
        .primary {
          flex-direction: row;

          .title {
            width: span(3);
          }

          .richtext {
            width: span(6);
          }
        }
      }
    }

    &.pull-fx {
      margin-top: -$space-2xl;
    }

    .gutter {
      flex-direction: row;

      .grid-item {
        width: calc(33.33% - #{$space-m});
      }
    }
  }
}
</style>
