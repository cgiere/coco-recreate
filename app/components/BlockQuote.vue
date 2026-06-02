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
  margin-left: span(.15);

  .quote {
    display: flex;
    flex-direction: column;

    .quote-start,
    .quote-end {
      color: $red;
      font-size: 70px;
    }

    .quote-start {
      line-height: 1;
      transform: translateY(65px);
    }

    .quote-text {
      margin-bottom: $space-m;
    }

    .quote-end {
      align-self: flex-end;
      margin-bottom: -$space-m;
      margin-right: 10px;
    }
  }

  .source {
    display: block;
    margin-left: span(.30);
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
      margin-left: span(.30);

      .quote-text {
        width: span(9);
        margin-bottom: -$space-xl;
      }

      .quote-end {
        transform: translateX(#{span(1)});
        margin-right: 10px;
      }
    }

    .source {
      margin-left: span(.30);
    }
  }

  @include respond-to($portrait) {
    .quote {
      margin-top: $space-m;
      margin-left: span(.05);

      .quote-text {
        width: span(9);
        margin-bottom: -$space-xl;
      }

      .quote-end {
        transform: translateX(#{span(1)});
        margin-right: 10px;
      }
    }

    .source {
      margin-left: span(.05);
    }
  }
}
</style>