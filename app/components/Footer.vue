<template>
  <footer id="footer">
    <img 
      class="logo-repeat"
      src="/svgs/logo-repeat.svg"
      alt=""
    >
    <div class="inner">
      <div class="primary">
        <NuxtLink
          class="logo-link"
          to="/"
          @click.native="onClickNavItem"
        >
          <img
            class="logo-image"
            src="/images/logo-full.svg"
            alt="Coco Media Logo"
          >
        </NuxtLink>
        <nav class="nav">
          <NuxtLink
            v-for="item in store.site_nav"
            class="nav-link"
            :to="item.path"
            @click.native="onClickNavItem"
          >
            <span class="nav-title fs-nav">{{ item.label }}</span>
          </NuxtLink>
        </nav>
        <div class="connect">
          <p class="title fs-t3">{{ store.socials_label }}</p>
          <div class="links">
            <NuxtLink v-for="item in store.social_links" class="link" :to="item.url" target="_blank">
              <span class="icon">{{ item.label }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>
      <div class="secondary fs-cta">
        <p class="copright"><strong>© {{ new Date().getFullYear() }} Coco Media, LLC</strong></p>
        <p class="privacy">
          <NuxtLink class="privacy-link" to="/privacy-policy" @click.native="onClickNavItem"><strong>Privacy Policy</strong></NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useSiteStore } from '~/stores/store';
import { smoothScrollTo } from '~/utils/smooth-scroll-to';

const route = useRoute();
const store = useSiteStore();

function onClickNavItem(e) {
  let path = new URL(e.currentTarget.href).pathname;

  if (route.path === path) {
    smoothScrollTo(0);
  }
}

</script>

<style lang="scss">
#footer {
  background-color: $tint-white;
  border-bottom: $space-m solid $blue;
  box-sizing: border-box;
  display: flex;
  overflow: hidden;
  padding: $space-xl span(1) $space-s;
  position: relative;
  .logo-repeat {
    bottom: -225px;
    opacity: 0.5;
    position: absolute;
    right: -$space-l;
    width: 210px;
  }
  .inner {
    position: relative;
    width: 100%;
    .primary {
      align-items: center;
      display: flex;
      flex-direction: column;
      gap: $space-xl;
      margin-bottom: $space-xl;
      .logo-link {
        width: 140px;
        .logo-image {
          display: flex;
          width: 100%;
        }
      }
      .nav {
        align-items: center;
        display: flex;
        flex-direction: column;
        .nav-link {
          color: $black;
          line-height: 1;
          padding: $space-2xs 0;
          text-decoration: none;
          transition: color $ease-out $speed-333;
          .nav-title {
            display: inline-flex;
            position: relative;
            white-space: nowrap;
            &:before {
              background-color: $black;
              content: '';
              height: 2px;
              opacity: 0;
              margin-top: -2px;
              position: absolute;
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
        .title {
          margin-bottom: $space-2xs;
          text-align: center;
        }
        .links {
          display: flex;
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
              display: flex;
              font-size: 0px;
              color: transparent;
              height: 22px;
              width: 22px;
            }
          }
        }
      }
    }
    .secondary {
      display: flex;
      justify-content: space-between;
      .copyright {
        color: $black;
        opacity: 0.35;
      }
      .privacy {
        .privacy-link {
          color: $black;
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
}

@include respond-to($tablet) {
  #footer {
    padding: $space-3xl span(1) $space-m;
    .logo-repeat {
      bottom: auto;
      right: -$space-xl;
      top: $space-xl;
      width: 280px;
    }
    .inner {
      .primary {
        align-items: flex-start;
        flex-direction: row;
        gap: 0;
        margin-bottom: $space-3xl;
        .logo-link {
          width: span(4);
          .logo-image {
            max-width: 320px;
          }
        }
        .nav {
          align-items: flex-start;
          margin-left: span(1);
          width: span(3);
        }
        .connect {
          margin-left: span(1);
          width: span(3);
          .title {
            text-align: left;
          }
          .links {
            margin-left: -$space-xs;
          }
        }
      }
      .secondary {
        justify-content: flex-start;
        .privacy {
          margin-left: $space-2xl;
        }
      }
    }
  }
}

@include respond-to($desktop) {
  #footer {
    padding: $space-3xl span(1) $space-l;
    .inner {
      .primary {
        .logo-link {
          width: span(3);
        }
        .nav {
          margin-left: span(2);
        }
      } 
    }
  }
}
</style>