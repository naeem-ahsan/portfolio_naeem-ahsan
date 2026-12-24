<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { ChapterId, NavigationItem } from '../../data/types';

const props = defineProps<{ chapters: NavigationItem[] }>();
const announcement = ref('');
let abortController: AbortController | undefined;
let mediaQuery: MediaQueryList | undefined;

const chapterIds = new Set(props.chapters.map((chapter) => chapter.id));
const defaultChapter = props.chapters[0]?.id ?? 'home';

function hashTarget() {
  const hash = location.hash.slice(1);
  const alias = hash === 'heading-experience' || hash === 'heading-skills' ? hash.slice(8) : hash;
  return document.getElementById(alias);
}

function chapterFromHash(): ChapterId | null {
  const value = location.hash.slice(1).split('/')[0];
  if (chapterIds.has(value as ChapterId)) return value as ChapterId;
  return (hashTarget()?.closest<HTMLElement>('[data-chapter]')?.dataset.chapter as ChapterId) ?? null;
}

onMounted(() => {
  const deck = document.querySelector<HTMLElement>('#portfolio-deck');
  if (!deck) return;

  abortController = new AbortController();
  const { signal } = abortController;
  mediaQuery = window.matchMedia('(min-width: 64rem)');
  const panels = Array.from(deck.querySelectorAll<HTMLElement>('[data-chapter]'));
  const tabs = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-chapter-tab]'));

  const indexLinks = document.querySelectorAll<HTMLElement>('[data-index-chapter]');

  const setPanelState = (activeId: ChapterId) => {
    deck.dataset.activeChapter = activeId;
    indexLinks.forEach(link => {
      if (link.dataset.indexChapter === activeId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    panels.forEach((panel) => {
      const active = panel.dataset.chapter === activeId;
      panel.dataset.active = String(active);
      const content = panel.querySelector<HTMLElement>('[data-chapter-content]');
      const tab = panel.querySelector<HTMLButtonElement>('[data-chapter-tab]');
      tab?.setAttribute('aria-expanded', String(active));
      if (tab) tab.tabIndex = active ? -1 : 0;
      if (mediaQuery?.matches && content) {
        content.inert = !active;
        content.setAttribute('aria-hidden', String(!active));
      } else if (content) {
        content.inert = false;
        content.removeAttribute('aria-hidden');
      }
    });
  };

  const activate = (id: ChapterId, hash = '#' + id) => {
    setPanelState(id);
    const chapter = props.chapters.find(item => item.id === id);
    announcement.value = chapter ? `${chapter.shortLabel} chapter opened` : '';
    if (location.hash !== hash) history.pushState({ chapter: id }, '', hash);
    window.dispatchEvent(new Event('chapter:history-update'));

    requestAnimationFrame(() => {
      const heading = document.getElementById('heading-' + id);
      const target = hashTarget();
      if (target?.matches('h3[tabindex]')) {
        target.scrollIntoView({ block: 'start' });
        target.focus({ preventScroll: true });
      } else {
        if (mediaQuery?.matches) heading?.closest('[data-chapter-content]')?.scrollTo(0, 0);
        else document.getElementById(id)?.scrollIntoView();
        heading?.focus({ preventScroll: true });
      }
    });
  };

  const syncFromHistory = () => {
    if (location.hash === '#index') return;
    const intro = location.hash === '#introduction';
    if (intro) history.replaceState({ chapter: defaultChapter }, '', '#' + defaultChapter);
    const id = chapterFromHash() ?? defaultChapter;
    setPanelState(id);
    const target = hashTarget();
    if (target?.matches('h3[tabindex]') || intro) {
      requestAnimationFrame(() => target?.scrollIntoView({ block: 'start' }));
    } else if (mediaQuery?.matches && location.hash === '#' + id) {
      document.getElementById('chapter-panel-' + id)?.scrollTo(0, 0);
    }
  };

  // Mobile reading updates the index without rewriting the visitor’s URL.
  let scheduled = false;
  const trackReading = () => {
    if (mediaQuery?.matches || scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (mediaQuery?.matches || document.body.classList.contains('is-scroll-locked')) return;
      const current = panels.findLast(panel => panel.getBoundingClientRect().top <= Math.max(100, innerHeight * 0.3));
      const id = current?.dataset.chapter as ChapterId | undefined;
      if (id && id !== deck.dataset.activeChapter) setPanelState(id);
    });
  };

  const applyMode = () => {
    if (mediaQuery?.matches) deck.dataset.enhanced = 'true';
    else delete deck.dataset.enhanced;
    syncFromHistory();
    trackReading();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.chapterTab as ChapterId;
      activate(id);
    }, { signal });

    tab.addEventListener('keydown', (event) => {
      let nextIndex: number | null = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      const target = tabs[nextIndex];
      const id = target?.dataset.chapterTab as ChapterId | undefined;
      if (id) activate(id);
    }, { signal });
  });

  document.querySelectorAll<HTMLAnchorElement>('a[data-chapter-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = link.dataset.chapterLink as ChapterId;
      if (!chapterIds.has(id)) return;
      event.preventDefault();
      activate(id, link.hash);
    }, { signal });
  });

  window.addEventListener('popstate', syncFromHistory, { signal });
  window.addEventListener('hashchange', syncFromHistory, { signal });
  mediaQuery.addEventListener('change', applyMode, { signal });

  window.addEventListener('scroll', trackReading, { passive: true, signal });
  applyMode();
});

onUnmounted(() => abortController?.abort());
</script>

<template>
  <p class="sr-only" aria-live="polite">{{ announcement }}</p>
</template>
