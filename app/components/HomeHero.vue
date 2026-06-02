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
        {{ heroText }}
      </p>
      <EllipseButton>{{ ellipseButton.label }}</EllipseButton>
    </div>
    <ScrollFxHero />
  </section>
</template>

<script setup>
const props = defineProps({
  heroText: {
    type: String,
    required: true
  },
  ellipseButton: {
    type: Object
  },
  image: {
    type: Object,
    required: true
  },
  store: {
    type: Object,
    required: true
  },
  mobileImage: {
    type: Object,
    required: false
  }
});
</script>

<style lang="scss">
section.home-hero+section.home-intro {
  padding-top: span(2);

  @include respond-to($tablet) {
    padding-top: span(1.5);
  }

  @include respond-to($large-tablet) {
    padding-top: span(1);
  }
}

section.hero {
  position: relative;
  padding: 67px 0 span(6);
  box-sizing: border-box;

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
      width: span(10);
      max-width: 520px;
      margin: $space-m 0 $space-l;
    }
  }

  @include respond-to($small-tablet) {
    padding: 67px 0 span(4);
  }

  @include respond-to($tablet) {
    padding: 82px 0 span(3);

    .gutter-lg {
      padding: span(1) 0;

      h1 {
        width: 264px;
        height: 56px;
      }

      p {
        width: span(8);
        max-width: 540px;
        margin: $space-m 0 $space-xl;
      }
    }
  }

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

  @include respond-to($average-desktop) {
    padding: 82px 0 span(1);
  }
}
</style>
