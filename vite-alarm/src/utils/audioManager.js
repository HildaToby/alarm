class AudioManager {
  constructor() {
    this.audio = new Audio()
    this.unlocked = false
  }

  /**
   * 🔓 解锁音频（必须用户交互触发）
   */
  unlock() {
    if (this.unlocked) return

    const audio = new Audio()
    audio.src = ''
    audio.play().catch(() => {})
    this.unlocked = true

    console.log('🔓 音频已解锁')
  }

  /**
   * 播放报警音
   */
  playAlarm(url) {
    if (!this.audio) return

    this.audio.src = url
    this.audio.play().catch((err) => {
      console.warn('播放失败:', err)
    })
  }

  /**
   * TTS 播放
   */
  playTTS(text) {
    if (!window.speechSynthesis) return

    // 关键：避免被中断
    speechSynthesis.cancel()

    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    utter.rate = 1

    speechSynthesis.speak(utter)
  }
}

export const audioManager = new AudioManager()