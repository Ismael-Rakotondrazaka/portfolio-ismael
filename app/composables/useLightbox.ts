import 'photoswipe/style.css';

import type PhotoSwipeLightbox from 'photoswipe/lightbox';
import type { Ref } from 'vue';

/** Opens any `a[data-pswp-width]` inside the gallery full screen, with zoom and swipe between images. */
export const useLightbox = (gallery: Ref<HTMLElement | null>) => {
  let lightbox: null | PhotoSwipeLightbox = null;

  onMounted(async () => {
    const { default: Lightbox } = await import('photoswipe/lightbox');
    if (!gallery.value) return;
    lightbox = new Lightbox({
      children: 'a[data-pswp-width]',
      gallery: gallery.value,
      pswpModule: () => import('photoswipe'),
    });
    lightbox.init();
  });

  onBeforeUnmount(() => {
    lightbox?.destroy();
    lightbox = null;
  });
};
