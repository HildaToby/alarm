import { useAlarmStore } from '@/store/alarm'

class WSManager {
  constructor() {
    this.ws = null
    this.lockReconnect = false
  }

  connect() {
    // 已连接就不重复创建
    if (this.ws) return

    this.ws = new WebSocket('ws://localhost:3000')

    this.ws.onopen = () => {
      console.log('✅ WebSocket 已连接')
    }

    this.ws.onmessage = (event) => {
      const alarmStore = useAlarmStore()

      try {
        const data = JSON.parse(event.data)

        // 假设结构 { msg: "报警内容" }
        if (data && data.msg) {
          alarmStore.pushAlarm(data.msg)
        }
      } catch (e) {
        console.error('❌ 数据解析失败:', e)
      }
    }

    this.ws.onerror = () => {
      console.log('⚠️ WebSocket 出错')
      this.reconnect()
    }

    this.ws.onclose = () => {
      console.log('❌ WebSocket 关闭')
      this.ws = null
      this.reconnect()
    }
  }

  reconnect() {
    if (this.lockReconnect) return

    this.lockReconnect = true

    setTimeout(() => {
      console.log('🔄 尝试重连...')
      this.connect()
      this.lockReconnect = false
    }, 3000)
  }

  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    } else {
      console.warn('⚠️ WebSocket 未连接')
    }
  }

  close() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }
}

// ✅ 单例导出（关键）
export const wsManager = new WSManager()