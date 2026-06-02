<template>
  <div
    id="mobile-menu"
    :class="{
      'is-open': store.menu_open
    }"
    @click="onWrapperClick"
  >
    <div class="inner" ref="innerRef">
      <div class="content">
        <nav class="nav">
          <NuxtLink
            v-for="item in store.site_nav"
            :key="item.path"
            class="nav-link"
            :to="item.path"
            @click="onClickNavItem"
          >
            <span class="nav-title fs-nav">{{ item.label }}</span>
          </NuxtLink>
        </nav>
        <div class="connect">
          <p class="title fs-t3">Connect with us</p>
          <div class="links">
            <NuxtLink
              v-for="item in store.social_links"
              :key="item.url"
              class="link"
              :to="item.url"
              target="_blank"
              :aria-label="item.name"
            >
              <span class="icon" aria-hidden="true"></span>
            </NuxtLink>
          </div>
        </div>
        <p class="copyright fs-nav">© {{ new Date().getFullYear() }} Coco Media, LLC</p>
        <p class="privacy">
          <NuxtLink class="privacy-link fs-nav" to="/privacy-policy">Privacy Policy</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useSiteStore } from '~/stores/store';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

const route = useRoute();
const store = useSiteStore();
const innerRef = ref(null);

// Mounted
onMounted(() => {
  if (innerRef.value) {
    disableBodyScroll(innerRef.value);
  }
});

// Before Unmount
onBeforeUnmount(() => {
  if (innerRef.value) {
    enableBodyScroll(innerRef.value);
  }
});

function onWrapperClick(e) {
  if (e.target.getAttribute('id') === 'mobile-menu') {
    store.setMenuOpen(false);
  }
}

function onClickNavItem(e) {
  store.setMenuOpen(false);
}
</script>

<style lang="scss">
#mobile-menu {
  background-color: rgba($beige, 0.5);
  height: 100%;
  left: 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;

  &.menu-enter-active,
  &.menu-leave-active {
    transition: opacity $speed-333 $ease-out;

    .inner {
      transition: transform $speed-333 $ease-out;
    }
  }

  &.menu-enter-from, 
  &.menu-leave-to {
    opacity: 0;
    .inner {
      transform: translate3d(span(2), 0, 0);
    }
  }

  .inner {
    background-color: $beige;
    background-image: url('/svgs/diagonal-circle.svg');
    background-position: 100% 60%;
    background-size: span(3) auto;
    background-repeat: no-repeat;
    box-shadow: -20px 0 20px rgba(0, 0, 0, 10%);
    box-sizing: border-box;
    display: flex;
    overflow-x: hidden;
    overflow-y: auto;
    padding: 0 span(1);
    position: absolute;
    right: 0;
    top: 0;
    width: span(10);
    height: 100%;

    .content {
      width: 100%;
      min-height: 100%;
      display: flex;
      flex-direction: column;
    }
    
    .nav {
      padding-top: $space-3xl;
      display: flex;
      flex-direction: column;
      margin-bottom: 40px;
      .nav-link {
        color: $black;
        line-height: 1;
        padding: $space-s 0;
        text-decoration: none;
        transition: color $ease-out $speed-333;
        .nav-title {
          display: inline-block;
          position: relative;
          white-space: nowrap;
          &:before {
            background-color: $black;
            content: '';
            height: 2px;
            opacity: 0;
            margin-top: -2px;
            right: calc(100% + $space-xs);
            top: 50%;
            transform: scaleX(0);
            transform-origin: 0% 50%;
            transition: 
              opacity $ease-out $speed-333,
              transform $ease-out $speed-333
            ;
            width: $space-m;
          }
        }
        @include can-hover {
          &:hover {
            .nav-title {
              &:before {
                opacity: 1;
                transform: scaleX(1);
                transform-origin: 100% 50%;
              }
            }
          }
        }
      }
    }
    .connect {
      margin-bottom: $space-xl;
      .title {
        margin: $space-2xl 0 $space-s;
      }
      .links {
        display: flex;
        margin-left: -$space-xs;
        .link {
          align-items: center;
          box-shadow: 0 2px 0 0 transparent;
          display: flex;
          flex-shrink: 0;
          height: 40px;
          justify-content: center;
          transition: 
            background-color $speed-333 $ease-out,
            box-shadow $speed-333 $ease-out
          ;
          width: 40px;
          overflow: hidden;
          @include can-hover {
            &:hover {
              background-color: $white;
              box-shadow: 0 2px 0 0 $blue;
            }
          }
          &[href*="instagram.com"] { .icon { @include instagram($blue); } }
          &[href*="linkedin.com"] { .icon { @include linkedin($blue); } }
          &[href*="vimeo.com"] { .icon { @include vimeo($blue); } }
          .icon {
            background-position: 50% 100% !important;
            display: inline-block;
            height: 22px;
            width: 22px;
          }
        }
      }
    }
    .copyright {
      color: $black;
      font-size: 12px;
      margin-bottom: $space-s;
      opacity: 0.35;
    }
    .privacy {
      padding-bottom: $space-l;
      .privacy-link {
        color: $black;
        font-size: 12px;
        opacity: 0.35;
        text-transform: uppercase;
        text-decoration: none;
        transition: opacity $ease-out $speed-333;
        @include can-hover {
          &:hover {
            opacity: 1;
          }
        }
      }
    }
  }
}

@include respond-to($tablet) {
  #mobile-menu {
    display: none;
  }
}
</style>
