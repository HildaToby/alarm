import { defineStore } from 'pinia'
import { audioManager } from '@/utils/audioManager'

export const useAlarmStore = defineStore('alarm', {
  state: () => ({
    list: []
  }),

  actions: {
    pushAlarm(msg) {
      console.log('🚨 收到报警:', msg)

      this.list.push(msg)

      // 🔊 播放报警音
      audioManager.playAlarm('/alarm.mp3')

      // 🗣️ 播放语音
      audioManager.playTTS(msg)
    }
  }
})