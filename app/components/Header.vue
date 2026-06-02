<template>
  <header id="header" :class="{
    'is-invert': store.invert_header || store.menu_open || store.route_name === 'case-studies',
    'is-protect': store.scroll_y > 0,
    'is-mobile-menu-open': store.menu_open,
    'hover-protect': state.hover
  }">
    <div class="inner">
      <NuxtLink
        class="logo-link"
        to="/"
        @click.native="onClickNavItem"
        @mouseenter="onMouseEnterLogo"
        @mouseleave="onMouseLeaveLogo"
      >
        <img class="icon-logo" :src="icon_logo.src" :alt="icon_logo.alt" />
        <img class="icon-full" :src="full_logo.src" :alt="full_logo.alt" />
      </NuxtLink>
      <nav class="nav" v-if="state.links?.length">
        <NuxtLink v-for="(item, index) in state.links"
        class="nav-link"
        :to="item.path"
        @click.native="onClickNavItem"
        @mouseenter="onMouseEnter($event, index)"
        @mouseleave="onMouseLeave($event, index)"
        >
          <span class="nav-title fs-nav">{{ item.label }}</span>
        </NuxtLink>
      </nav>
      <button
        class="menu-toggle"
        @click="onMenuToggleClick"
      >
        <div class="hamburger">
          <div class="line"></div>
          <div class="line"></div>
          <div class="line"></div>
        </div>
        <div class="cross">
          <div class="line"></div>
          <div class="line"></div>
        </div>
      </button>
    </div>
  </header>
</template>

<script setup>
import { useSiteStore } from '~/stores/store';
import { reactive } from 'vue';
import { smoothScrollTo } from '~/utils/smooth-scroll-to';

const store = useSiteStore();
const route = useRoute();

const full_logo = {
  src: '/svgs/logo-full.svg',
  alt: 'Full Logo'
}

const icon_logo = {
  src: '/svgs/logo-icon.svg',
  alt: 'Logo Icon'
}

const state = reactive({
  site_nav: [],
  links: store.site_nav ?? [],
  hover: false,
});

function onMenuToggleClick() {
  if (store.menu_open) {
    store.setMenuOpen(false);
  } else {
    store.setMenuOpen(true);
  }
}

function onClickNavItem(e) {
  let path = new URL(e.currentTarget.href).pathname;

  // Scroll to top after menu closes...
  if (route.path === path) {
    const delay = store.menu_open ? 333 : 0;
    setTimeout(() => {
      smoothScrollTo(0);
    }, delay);
  }

  store.setMenuOpen(false);
}

function getEdge(el, e) {
  let rect = el.getBoundingClientRect(),
      edges = ['top', 'right', 'bottom', 'left'],
      w = rect.width,
      h = rect.height,
      x = (e.clientX - rect.left - (w / 2)) * (w > h ? (h / w) : 1),
      y = (e.clientY - rect.top - (h / 2)) * (h > w ? (w / h) : 1),
      d = Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4,
      edge = edges[d],
      origin_x = Math.round((e.clientX - rect.left) / w * 100) + '%';
    
  if (edge === 'left') {
    origin_x = '0%';
  }
  if (edge === 'right') {
    origin_x = '100%';
  }

  return origin_x;
}

function onMouseEnter(e, index) {
  let target = e.currentTarget, 
      origin_x = getEdge(target, e);
  
  target.style.setProperty('--x', origin_x);
}

function onMouseLeave(e, index) {
  let target = e.currentTarget,
      origin_x = getEdge(target, e);
  
      target.style.setProperty('--x', origin_x);
}

function onMouseEnterLogo() {
  if (store.scroll_y <= 0 && !store.menu_open) {
    state.hover = true;
  }
}

function onMouseLeaveLogo() {
  state.hover = false;
}

</script>

<style lang="scss">
#header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 0 span(1);
  box-sizing: border-box;
  z-index: 500;

  &:before {
    content: '';
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    background-color: $beige;
    opacity: 0;
    transform: translateX(0%) translateY(-100%);
    transition: opacity $ease-out $speed-333, transform $ease-out $speed-333;
  }

  &.is-invert {
    .inner {
      .menu-toggle {
        .hamburger {
          .line {
            &:before,
            &:after {
              background-color: $black;
            }
          }
        }

        .cross {
          .line {
            &:before,
            &:after {
              background-color: $black;
            }
          }
        }
      }
    }
  }

  &.is-protect {
    &:before {
      opacity: 1;
      transform: translateX(0%) translateY(0%);
    }
  }

  &.is-mobile-menu-open {
    .inner {
      .menu-toggle {
        .hamburger {
          opacity: 0;
          transform: scale(0);
          transition-delay: $speed-333;

          .line {
            &:before {
              opacity: 1;
              transform: translateX(100%) translateY(0%);
            }

            &:after {
              opacity: 0;
              transform: translate(100%) translateY(0%);
            }
          }
        }

        .cross {
          opacity: 1;
          transition-delay: $speed-333;

          .line {
            &:before,
            &:after {
              transition-delay: $speed-333;
            }

            &:nth-child(1) {
              &:before {
                opacity: 1;
                transform: rotate(45deg) translateX(0%) translateY(0%);
              }

              &:after {
                opacity: 0;
                transform: rotate(45deg) translateX(100%) translateY(0%);
              }
            }

            &:nth-child(2) {
              &:before {
                opacity: 1;
                transform: rotate(-45deg) translateX(0%) translateY(0%);
              }

              &:after {
                opacity: 0;
                transform: rotate(-45deg) translateX(100%) translateY(0%);
              }
            }
          }
        }
      }
    }
  }

  .inner {
    position: relative;
    height: 67px;
    display: flex;
    align-items: center;

    .logo-link {
      position: relative;
      font-size: 0px;
      width: 30px;
      height: 35px;
      line-height: 0px;
      color: transparent;
      overflow: hidden;
      display: flex;
      align-items: center;
      flex-shrink: 0;

      .icon-logo {
        position: absolute;
        top: 0px;
        left: 0px;
        width: 30px;
        height: 35px;
      }

      .icon-full {
        display: none;
      }
    }

    .nav {
      display: none;
    }

    .menu-toggle {
      position: relative;
      width: 48px;
      height: 48px;
      margin-left: auto;
      margin-right: -15px;
      background: none;
      border: none;
      cursor: pointer;

      .hamburger {
        gap: 2px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: opacity $speed-333 $ease-out, transform $speed-333 $ease-out;

        .line {
          position: relative;
          height: 3px;
          width: 18px;

          &:nth-child(1) {
            &:before,
            &:after {
              transition-delay: 0ms;
            }
          }

          &:nth-child(2) {
            &:before,
            &:after {
              transition-delay: 50ms;
            }
          }

          &:nth-child(3) {
            &:before,
            &:after {
              transition-delay: 100ms;
            }
          }

          &:before,
          &:after {
            content: '';
            position: absolute;
            top: 0px;
            width: 100%;
            height: 100%;
            background-color: $white;
            transition: background-color $speed-333 $ease-out, opacity $speed-333 $ease-out, transform $speed-333 $ease-out;
            will-change: transform;
          }

          &:before {
            opacity: 0;
            left: -100%;
          }

          &:after {
            left: 0%;
          }
        }
      }

      .cross {
        position: absolute;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        opacity: 0;
        transition: opacity $speed-333 $ease-out;

        .line {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 18px;
          height: 3px;
          margin: -1px 0 0 -9px;

          &:nth-child(1) {
            &:before {
              transform: rotate(45deg) translate3d(-100%, 0, 0);
            }

            &:after {
              transform: rotate(45deg);
            }
          }

          &:nth-child(2) {
            &:before {
              transform: rotate(-45deg) translate3d(-100%, 0, 0);
            }

            &:after {
              transform: rotate(-45deg);
            }
          }

          &:before,
          &:after {
            content: '';
            position: absolute;
            top: 0px;
            left: 0px;
            width: 100%;
            height: 100%;
            background-color: $white;
            transition: background-color $speed-333 $ease-out, opacity $speed-333 $ease-out, transform $speed-333 $ease-out;
            will-change: transform;
          }

          &:before {
            opacity: 0;
            top: 0px;
          }

          &:after {
            top: 0px;
          }
        }
      }
    }
  }
}

@include respond-to($tablet) {
  #header {
    &.is-invert {
      .inner {
        .nav {
          .nav-link {
            color: $black;

            .nav-title {
              &:before {
                background-color: $black;
              }
            }
          }
        }
      }
    }
  
    .inner {
      height: 82px;
      .logo-link {
        width: 43px;
        height: 50px;

        .icon-logo {
          width: 43px;
          height: 50px;
        }
        .icon-full {
          width: 160px;
          height: 50px;
        }
      }

      .nav {
        margin-left: auto;
        margin-right: -($space-m);
        display: flex;

        .nav-link {
          height: 36px;
          padding: 0 $space-m;
          color: $beige;
          line-height: 1em;
          text-decoration: none;
          display: flex;
          align-items: center;
          transition: color $ease-out $speed-333;

          .nav-title {
            position: relative;

            &:before {
              content: '';
              position: absolute;
              left: 0px;
              bottom: -$space-xs;
              width: 100%;
              height: 2px;
              background-color: $beige;
              transform: scale(0);
              transform-origin: var(--x) 50%;
              transition: background-color $ease-out $speed-333, transform $ease-out $speed-333;
            }
          }

          @include can-hover {
            &:hover {
              .nav-title {
                &:before {
                  transform: scaleX(1);
                }
              }
            }
          }

          &.router-link-exact-active {
            .nav-title {
              &:before {
                transform: scaleX(1);
              }
            }
          }
        }
      }

      .menu-toggle {
        display: none;
      }
    }
  }
}

@include respond-to($large-tablet) {
  #header {
    .inner {
      .nav {
        margin-right: -($space-l);

        .nav-link {
          padding: 0 $space-l;
        }
      }
    }
  }

  @include can-hover {
    #header {
      &.hover-protect {
        &:before {
          opacity: 1;
          transform: translateX(0%) translateY(0%);
        }

        .inner {
          .nav {
            .nav-link {
              color: $black;

              .nav-title {
                &:before {
                  background-color: $black;
                }
              }
            }
          }
        } 
      }

      .inner {
        .logo-link {
          width: 43px;
          transition: width $speed-333 $ease-out;
          
          &:hover {
            width: 160px;

            .icon-logo {
              opacity: 0;
            }

            .icon-full {
              display: block;
              opacity: 1;
              transform: translateX(0%);
            }
          }
        }
      }
    }
  }
}
</style>
