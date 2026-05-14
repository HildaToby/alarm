<script setup>
import { onMounted } from 'vue'
import { audioManager } from '@/utils/audioManager'

onMounted(() => {
  // 👇 用户首次点击解锁音频
  const unlockAudio = () => {
    audioManager.unlock()
    window.removeEventListener('click', unlockAudio)
  }

  window.addEventListener('click', unlockAudio)
})
</script>

<template>
  <router-view></router-view>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
