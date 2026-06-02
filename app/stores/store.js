import { reactive } from 'vue';

// created once, shared everywhere
const store = reactive({
  accessibility: false,
  scroll_y: 0,
  invert_header: false,
  menu_open: false,
  route_name: 'index',
  site_name: 'Mock Site',
  site_seo_description: 'Mock SEO description',
  site_seo_image: '/images/mock-seo.jpg',
  socials_label: 'Follow Us',
  social_links: [
    { name: 'Instagram', url: 'https://www.instagram.com/coco_digital/' },
    { name: 'Vimeo', url: 'https://vimeo.com/cocomediaco' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/cocodigitalmedia' },
    { name: 'X', url: 'https://x.com' }
  ],
  case_studies: [],
  site_nav: [
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Capabilities', path: '/capabilities' },
    { label: 'Clients & Comrades', path: '/team' },
    { label: 'Connect', path: '/contact' }
  ],

  setAccessibilityOff() { store.accessibility = false; },
  setAccessibilityOn() { store.accessibility = true; },
  setScrollY(val) { store.scroll_y = val; },
  setInvertHeader(bool) { store.invert_header = bool; },
  setMenuOpen(bool) { store.menu_open = bool; },
  setRouteName(val) { store.route_name = val; },
  fetchSiteContent() {}
});

export const useSiteStore = () => store;
