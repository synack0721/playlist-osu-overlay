<template>
  <div
      ref="containerRef"
      class="marquee-container"
      :class="{ 'is-overflowing': isOverflowing }"
  >
    <div ref="contentRef" class="marquee-content">
      <span>{{ text }}</span>
      <span v-if="isOverflowing" class="ml-8">{{ text }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount, watch, nextTick} from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true,
  },
  speed: {
    type: Number,
    default: 15,
  }
});

const containerRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const isOverflowing = ref(false);

let resizeObserver: ResizeObserver | null = null;

const checkOverflow = async () => {
  await nextTick();
  if (!containerRef.value || !contentRef.value) return;

  if (contentRef.value.children[0]) {
    const textWidth = (contentRef.value.children[0] as HTMLElement).offsetWidth;
    const containerWidth = containerRef.value.clientWidth;
    isOverflowing.value = textWidth > containerWidth;

    if (isOverflowing.value) {
      containerRef.value.style.setProperty('--text-width', `${textWidth}px`);
      containerRef.value.style.setProperty('--animation-duration', `${props.speed}s`);
      containerRef.value.style.setProperty('--gap', '2rem');
    }
  }
};

onMounted(() => {
  checkOverflow();
  if (containerRef.value) {
    resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(containerRef.value);
  }
});

onBeforeUnmount(() => {
  if (resizeObserver && containerRef.value) {
    resizeObserver.unobserve(containerRef.value);
  }
});

watch(() => props.text, checkOverflow);
</script>

<style scoped>
.marquee-container {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
}

.marquee-content {
  display: inline-block;
}

.is-overflowing .marquee-content {
  /*noinspection CssUnresolvedCustomProperty*/
  animation: marquee-animation var(--animation-duration, 15s) linear infinite;
}

@keyframes marquee-animation {
  from {
    transform: translateX(0);
  }
  to {
    /*noinspection CssUnresolvedCustomProperty*/
    transform: translateX(calc(-1 * var(--text-width) - var(--gap)));
  }
}

.marquee-container:hover .marquee-content {
  animation-play-state: paused;
}

.ml-8 {
  margin-left: 2rem;
}
</style>
