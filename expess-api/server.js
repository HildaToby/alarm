const express = require('express')
const http = require('http')
const WebSocket = require('ws')

const app = express()
const server = http.createServer(app)

// 创建 WebSocket 服务
const wss = new WebSocket.Server({ server })

// 存储所有连接
const clients = new Set()

wss.on('connection', (ws) => {
  console.log('✅ 客户端已连接')

  clients.add(ws)

  ws.on('close', () => {
    console.log('❌ 客户端断开')
    clients.delete(ws)
  })
})

// 👉 封装一个广播方法
function broadcastAlarm(message) {
  const data = JSON.stringify({
    type: 'alarm',
    msg: message,
    time: new Date().toLocaleString()
  })

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data)
    }
  })

  console.log('🚨 已推送报警:', message)
}


// =========================
// 🔁 模拟定时报警（每10秒）
// =========================
setInterval(() => {
  broadcastAlarm('石门皮带设备异常！请及时检查')
}, 10000)


// =========================
// 🌐 HTTP接口触发报警（可选）
// =========================
app.get('/alarm', (req, res) => {
  const msg = req.query.msg || '手动触发报警！'
  broadcastAlarm(msg)

  res.send({
    success: true,
    msg: '报警已发送'
  })
})


// =========================
// 启动服务
// =========================
const PORT = 3000
server.listen(PORT, () => {
  console.log(`🚀 服务已启动：http://localhost:${PORT}`)
})