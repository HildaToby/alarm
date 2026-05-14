const express = require('express');
const httpProxy = require('http-proxy');
const multer = require('multer')
const path = require('path');
var bodyParser = require('body-parser')
const fs = require('fs');
const CryptoEnc = require('./utils/index');
const cors = require('cors');

const realDataKey = '1234567890123456'
const encryptKey = 'Y5MUIOM7BUWI7BQR';
const app = express();
const proxy = httpProxy.createProxyServer();

const port = 3002
app.use(cors());

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// 创建 uploads 目录
const uploadDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir)
}

// 配置存储方式
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    // 保持原始文件名
    cb(null, Date.now() + '-' + file.originalname)
  }
})

// 创建 multer 实例
const upload = multer({ storage: storage })
// app.use((req, res, next) => {
//   res.setHeader("Access-Control-Allow-Origin", "*"); // 允许所有源
//   res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
//   res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   next();
// });

const whiteRouters = [
  '/auth/login',
]
// const targetUrl = 'http://172.17.10.2:8081';
// const targetUrl = 'http://10.10.45.3:8081';
const targetUrl = 'http://192.168.124.75:8081';
const hikUrl = 'http://192.168.0.107:8090/';

let isMockRunning = "false"

// 静态托管上传目录
app.use('/uploads', express.static(uploadDir))

// 将静态目录 qhps 指定为 Express 应用程序的静态资源目录
app.use('/qhps', express.static(path.join(__dirname, 'qhps')));
app.use('/dg_zml', express.static(path.join(__dirname, 'dg_zml')));
app.use('/znps', express.static(path.join(__dirname, 'znps')));
app.use('/sgxdk', express.static(path.join(__dirname, 'sgxdk')));
app.use('/wqgd', express.static(path.join(__dirname, 'wqgd')));
app.use('/ymdn', express.static(path.join(__dirname, 'ymdn')));
app.use('/tianye_zml', express.static(path.join(__dirname, 'tianye_zml')));
app.use('/jmDT', express.static(path.join(__dirname, 'jmDT')));
app.use('/wlddc', express.static(path.join(__dirname, 'wlddc')));
app.use('/jmvideo', express.static(path.join(__dirname, 'jmvideo')));
app.use('/poc', express.static(path.join(__dirname, 'poc')));

// 模拟一个需要认证的路由
// app.use((req, res, next) => {
//   if (whiteRouters.indexOf(req.path) > -1) {
//     next();
//     return
//   }
//   const token = req.headers["authorization"];
//   if (!token) {
//     return res.status(401).json({ code: 401, msg: "登录失效" });
//   }
//   next();
// });

app.use('/hik-api', (req, res) => {
  req.url = req.url.replace(/^\/hik-api/, ''); // 去掉/hik-api
  // proxy.web(req, res, { target: hikUrl });
});


app.use('/api', (req, res) => {
  req.url = req.url.replace(/^\/api/, ''); // 去掉/api
  // proxy.web(req, res, { target: targetUrl });
});

app.use('/prod-api', (req, res) => {
  req.url = req.url.replace(/^\/prod-api/, ''); // 去掉/prod-api
  // proxy.web(req, res, { target: targetUrl });
});

app.use('/perfix', (req, res) => {
  req.url = req.url.replace(/^\/perfix/, ''); // 去掉/perfix
  // proxy.web(req, res, { target: targetUrl });
});


app.use('/tree-api', (req, res) => {
  req.url = req.url.replace(/^\/tree-api/, ''); // 去掉/tree-api
  // proxy.web(req, res, { target: targetUrl });
});

// 处理单文件上传
app.post('/upload', upload.single('file'), (req, res) => {
  console.log('上传的文件信息:', req.file)
  res.json({
    code: 200,
    message: '上传成功',
    data:{
      fileurl:`http://127.0.0.1:${port}/uploads/${req.file.filename}`,
      fileName: req.file.filename
    }
  })
})

app.get('/thing/entity/getAllEntity', (req, res) => {
  let data = {
    "code": 200,
    "msg": null,
    "data": [
      "东沟主斜井皮带",
      "东沟上仓皮带",
      "东沟石门皮带",
      "东沟运输上山皮带"
    ]
  }
  // let data = { "code": 200, "msg": null, "data": ["天业仲华主站", "井下上仓上山", "主平硐机尾", "1500主站", "煤流控制"] }
  // res.json(CryptoEnc.encryptCbc(JSON.stringify(data)))
  res.json(data)
})

app.post('/thing/thing/getPropertiesTreeByProNameAndCategory', (req, res) => {
  let data = {
    "code": 200,
    "msg": null,
    "data": {
      "category": null,
      "treeData": [
        {
          "menuName": "天业仲华主站",
          "thing": "天业仲华主站",
          "label": "天业仲华主站",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "c1",
          "rootNodeThing": "天业仲华主站",
          "children": [
            {
              "menuName": "块煤张力",
              "thing": "天业仲华主站",
              "label": "块煤张力",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1001",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐变频输出电压",
              "thing": "天业仲华主站",
              "label": "主平硐变频输出电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1039",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐变频输出电流",
              "thing": "天业仲华主站",
              "label": "主平硐变频输出电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1040",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐变频直流母线电压",
              "thing": "天业仲华主站",
              "label": "主平硐变频直流母线电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1043",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥电机垂直振动",
              "thing": "天业仲华主站",
              "label": "廊桥电机垂直振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1092",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥变频输出电压",
              "thing": "天业仲华主站",
              "label": "廊桥变频输出电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1047",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥变频输出电流",
              "thing": "天业仲华主站",
              "label": "廊桥变频输出电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1048",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥变频直流母线电压",
              "thing": "天业仲华主站",
              "label": "廊桥变频直流母线电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1051",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "沫煤皮带",
              "thing": "天业仲华主站",
              "label": "沫煤速度值",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1068",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "沫煤滚筒温度",
              "thing": "天业仲华主站",
              "label": "沫煤滚筒温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1070",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "沫煤张力",
              "thing": "天业仲华主站",
              "label": "沫煤张力",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1071",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "地面上仓皮带",
              "thing": "天业仲华主站",
              "label": "廊桥速度值",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1084",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥滚筒温度",
              "thing": "天业仲华主站",
              "label": "廊桥滚筒温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1085",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥张力",
              "thing": "天业仲华主站",
              "label": "廊桥张力",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1086",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥前轴温度",
              "thing": "天业仲华主站",
              "label": "廊桥前轴温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1087",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥后轴温度",
              "thing": "天业仲华主站",
              "label": "廊桥后轴温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1088",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥定子温度",
              "thing": "天业仲华主站",
              "label": "廊桥定子温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1089",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥机油温度",
              "thing": "天业仲华主站",
              "label": "廊桥机油温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1090",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "廊桥电机水平振动",
              "thing": "天业仲华主站",
              "label": "廊桥电机水平振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1093",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐电机垂直振动",
              "thing": "天业仲华主站",
              "label": "主平硐电机垂直振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1114",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐皮带",
              "thing": "天业仲华主站",
              "label": "主平硐速度值",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1106",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐滚筒温度",
              "thing": "天业仲华主站",
              "label": "主平硐滚筒温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1107",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐张力",
              "thing": "天业仲华主站",
              "label": "主平硐张力",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1108",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐前轴温度",
              "thing": "天业仲华主站",
              "label": "主平硐前轴温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1109",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐后轴温度",
              "thing": "天业仲华主站",
              "label": "主平硐后轴温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1110",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐定子温度",
              "thing": "天业仲华主站",
              "label": "主平硐定子温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1111",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐机油温度",
              "thing": "天业仲华主站",
              "label": "主平硐机油温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1112",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "主平硐电机水平振动",
              "thing": "天业仲华主站",
              "label": "主平硐电机水平振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1115",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "块煤皮带",
              "thing": "天业仲华主站",
              "label": "块煤速度值",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1135",
              "rootNodeThing": "天业仲华主站",
              "children": []
            },
            {
              "menuName": "块煤滚筒温度",
              "thing": "天业仲华主站",
              "label": "块煤滚筒温度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "1230",
              "rootNodeThing": "天业仲华主站",
              "children": []
            }
          ]
        },
        {
          "menuName": "井下上仓上山",
          "thing": "井下上仓上山",
          "label": "井下上仓上山",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "c2",
          "rootNodeThing": "井下上仓上山",
          "children": [
            {
              "menuName": "运输上山皮带变频1电流",
              "thing": "井下上仓上山",
              "label": "上山变频1电流",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1217",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "井下上仓皮带",
              "thing": "井下上仓上山",
              "label": "上仓速度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1205",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带滚筒温度",
              "thing": "井下上仓上山",
              "label": "上仓滚筒温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1206",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带",
              "thing": "井下上仓上山",
              "label": "上山速度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1207",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带滚筒温度1",
              "thing": "井下上仓上山",
              "label": "上山滚筒温度1",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1208",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带水平振动",
              "thing": "井下上仓上山",
              "label": "上仓电机水平振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1209",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带垂直振动",
              "thing": "井下上仓上山",
              "label": "上仓电机垂直振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1210",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带前轴温度",
              "thing": "井下上仓上山",
              "label": "上仓电机前轴温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1211",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带后轴温度",
              "thing": "井下上仓上山",
              "label": "上仓电机后轴温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1212",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带定子温度",
              "thing": "井下上仓上山",
              "label": "上仓电机定子温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1214",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "上仓皮带机油温度",
              "thing": "井下上仓上山",
              "label": "上仓电机机油温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1215",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带变频1电压",
              "thing": "井下上仓上山",
              "label": "上山变频1电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1216",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带变频2电压",
              "thing": "井下上仓上山",
              "label": "上山变频2电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1218",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机1水平",
              "thing": "井下上仓上山",
              "label": "上山电机1水平",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1220",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机1垂直",
              "thing": "井下上仓上山",
              "label": "上山电机1垂直",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1221",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机2水平",
              "thing": "井下上仓上山",
              "label": "上山电机2水平",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1222",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机2垂直",
              "thing": "井下上仓上山",
              "label": "上山电机2垂直",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1223",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机1机油温度",
              "thing": "井下上仓上山",
              "label": "上山电机1机油温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1225",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带电机2机油温度",
              "thing": "井下上仓上山",
              "label": "上山电机2机油温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1226",
              "rootNodeThing": "井下上仓上山",
              "children": []
            },
            {
              "menuName": "运输上山皮带变频2电流",
              "thing": "井下上仓上山",
              "label": "上山变频2电流",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "1219",
              "rootNodeThing": "井下上仓上山",
              "children": []
            }
          ]
        }
      ]
    }
  }

  let donggouData = {
    "code": 200,
    "msg": null,
    "data": {
      "category": null,
      "treeData": [
        {
          "menuName": "东沟主斜井皮带",
          "thing": "东沟主斜井皮带",
          "label": "东沟主斜井皮带",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "c1",
          "rootNodeThing": "东沟主斜井皮带",
          "children": [
            {
              "menuName": "皮带张力",
              "thing": "东沟主斜井皮带",
              "label": "皮带张力",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10545",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机2后轴温",
              "thing": "东沟主斜井皮带",
              "label": "电机2后轴温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10546",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机2滚筒温",
              "thing": "东沟主斜井皮带",
              "label": "电机2滚筒温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10554",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机2减速机温",
              "thing": "东沟主斜井皮带",
              "label": "电机2减速机温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10555",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "皮带速度",
              "thing": "东沟主斜井皮带",
              "label": "皮带速度",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10577",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机1电流",
              "thing": "东沟主斜井皮带",
              "label": "电机1电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10588",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机1前轴温",
              "thing": "东沟主斜井皮带",
              "label": "电机1前轴温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10599",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机1后轴温",
              "thing": "东沟主斜井皮带",
              "label": "电机1后轴温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10610",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机1滚筒温",
              "thing": "东沟主斜井皮带",
              "label": "电机1滚筒温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10622",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#电机垂直振动",
              "thing": "东沟主斜井皮带",
              "label": "1#电机垂直振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10628",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#电机水平振动",
              "thing": "东沟主斜井皮带",
              "label": "1#电机水平振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10629",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#电机垂直振动",
              "thing": "东沟主斜井皮带",
              "label": "2#电机垂直振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10630",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#电机水平振动",
              "thing": "东沟主斜井皮带",
              "label": "2#电机水平振动",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10631",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#变频输入电压",
              "thing": "东沟主斜井皮带",
              "label": "1#变频输入电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10632",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机1减速机温",
              "thing": "东沟主斜井皮带",
              "label": "电机1减速机温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10633",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#变频输出电压",
              "thing": "东沟主斜井皮带",
              "label": "1#变频输出电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10634",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#变频输入电流",
              "thing": "东沟主斜井皮带",
              "label": "1#变频输入电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10635",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#变频输出电流",
              "thing": "东沟主斜井皮带",
              "label": "1#变频输出电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10636",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "1#变频输出频率",
              "thing": "东沟主斜井皮带",
              "label": "1#变频输出频率",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10637",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#变频输入电压",
              "thing": "东沟主斜井皮带",
              "label": "2#变频输入电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10638",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#变频输出电压",
              "thing": "东沟主斜井皮带",
              "label": "2#变频输出电压",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10639",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#变频输入电流",
              "thing": "东沟主斜井皮带",
              "label": "2#变频输入电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10640",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#变频输出电流",
              "thing": "东沟主斜井皮带",
              "label": "2#变频输出电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10641",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机2电流",
              "thing": "东沟主斜井皮带",
              "label": "电机2电流",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10642",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "2#变频输出频率",
              "thing": "东沟主斜井皮带",
              "label": "2#变频输出频率",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10643",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            },
            {
              "menuName": "电机2前轴温",
              "thing": "东沟主斜井皮带",
              "label": "电机2前轴温",
              "isLeaf": "true",
              "pid": "c1",
              "cid": "10652",
              "rootNodeThing": "东沟主斜井皮带",
              "children": []
            }
          ]
        },
        {
          "menuName": "东沟上仓皮带",
          "thing": "东沟上仓皮带",
          "label": "东沟上仓皮带",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "c2",
          "rootNodeThing": "东沟上仓皮带",
          "children": [
            {
              "menuName": "皮带张力",
              "thing": "东沟上仓皮带",
              "label": "皮带张力",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10090",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机2后轴温",
              "thing": "东沟上仓皮带",
              "label": "电机2后轴温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10091",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机2滚筒温",
              "thing": "东沟上仓皮带",
              "label": "电机2滚筒温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10102",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机2减速机温",
              "thing": "东沟上仓皮带",
              "label": "电机2减速机温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10113",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "皮带速度",
              "thing": "东沟上仓皮带",
              "label": "皮带速度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10194",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机1前轴温",
              "thing": "东沟上仓皮带",
              "label": "电机1前轴温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10216",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机1后轴温",
              "thing": "东沟上仓皮带",
              "label": "电机1后轴温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10227",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机1滚筒温",
              "thing": "东沟上仓皮带",
              "label": "电机1滚筒温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10239",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "1#电机垂直振动",
              "thing": "东沟上仓皮带",
              "label": "1#电机垂直振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10245",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "1#电机水平振动",
              "thing": "东沟上仓皮带",
              "label": "1#电机水平振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10246",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "2#电机垂直振动",
              "thing": "东沟上仓皮带",
              "label": "2#电机垂直振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10247",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "2#电机水平振动",
              "thing": "东沟上仓皮带",
              "label": "2#电机水平振动",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10248",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出转速",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出转速",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10249",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机1减速机温",
              "thing": "东沟上仓皮带",
              "label": "电机1减速机温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10250",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出频率",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出频率",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10251",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出电流",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出电流",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10252",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出转矩",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出转矩",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10253",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出功率",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出功率",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10254",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频整流电压",
              "thing": "东沟上仓皮带",
              "label": "一号变频整流电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10255",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输入电压",
              "thing": "东沟上仓皮带",
              "label": "一号变频输入电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10256",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频输出电压",
              "thing": "东沟上仓皮带",
              "label": "一号变频输出电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10257",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频IGBT温度",
              "thing": "东沟上仓皮带",
              "label": "一号变频IGBT温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10258",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "一号变频给定转速",
              "thing": "东沟上仓皮带",
              "label": "一号变频给定转速",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10259",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出转速",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出转速",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10260",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机2电流",
              "thing": "东沟上仓皮带",
              "label": "电机2电流",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10261",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出频率",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出频率",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10262",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出电流",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出电流",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10263",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出转矩",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出转矩",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10264",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出功率",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出功率",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10265",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频整流电压",
              "thing": "东沟上仓皮带",
              "label": "二号变频整流电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10266",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输入电压",
              "thing": "东沟上仓皮带",
              "label": "二号变频输入电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10267",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频输出电压",
              "thing": "东沟上仓皮带",
              "label": "二号变频输出电压",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10268",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频IGBT温度",
              "thing": "东沟上仓皮带",
              "label": "二号变频IGBT温度",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10269",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "二号变频给定转速",
              "thing": "东沟上仓皮带",
              "label": "二号变频给定转速",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10270",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            },
            {
              "menuName": "电机2前轴温",
              "thing": "东沟上仓皮带",
              "label": "电机2前轴温",
              "isLeaf": "true",
              "pid": "c2",
              "cid": "10272",
              "rootNodeThing": "东沟上仓皮带",
              "children": []
            }
          ]
        },
        {
          "menuName": "东沟石门皮带",
          "thing": "东沟石门皮带",
          "label": "东沟石门皮带",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "758f0f4402ae47a29f15be0c17b6c088",
          "rootNodeThing": "东沟石门皮带",
          "children": [
            {
              "menuName": "皮带张力",
              "thing": "东沟石门皮带",
              "label": "皮带张力",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10283",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机2后轴温",
              "thing": "东沟石门皮带",
              "label": "电机2后轴温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10284",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机2滚筒温",
              "thing": "东沟石门皮带",
              "label": "电机2滚筒温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10292",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机2减速机温",
              "thing": "东沟石门皮带",
              "label": "电机2减速机温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10293",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "皮带速度",
              "thing": "东沟石门皮带",
              "label": "皮带速度",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10315",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机1电流",
              "thing": "东沟石门皮带",
              "label": "电机1电流",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10326",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机1前轴温",
              "thing": "东沟石门皮带",
              "label": "电机1前轴温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10337",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机1后轴温",
              "thing": "东沟石门皮带",
              "label": "电机1后轴温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10348",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机1滚筒温",
              "thing": "东沟石门皮带",
              "label": "电机1滚筒温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10360",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#电机垂直振动",
              "thing": "东沟石门皮带",
              "label": "1#电机垂直振动",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10366",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#电机水平振动",
              "thing": "东沟石门皮带",
              "label": "1#电机水平振动",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10367",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#电机垂直振动",
              "thing": "东沟石门皮带",
              "label": "2#电机垂直振动",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10368",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#电机水平振动",
              "thing": "东沟石门皮带",
              "label": "2#电机水平振动",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10369",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器输出电压",
              "thing": "东沟石门皮带",
              "label": "1#变频器输出电压",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10370",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机1减速机温",
              "thing": "东沟石门皮带",
              "label": "电机1减速机温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10371",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器输出电流",
              "thing": "东沟石门皮带",
              "label": "1#变频器输出电流",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10372",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器输出功率",
              "thing": "东沟石门皮带",
              "label": "1#变频器输出功率",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10373",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器输出电压",
              "thing": "东沟石门皮带",
              "label": "2#变频器输出电压",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10374",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器输出电流",
              "thing": "东沟石门皮带",
              "label": "2#变频器输出电流",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10375",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器输出功率",
              "thing": "东沟石门皮带",
              "label": "2#变频器输出功率",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10376",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器输出转矩",
              "thing": "东沟石门皮带",
              "label": "1#变频器输出转矩",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10377",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器输出频率",
              "thing": "东沟石门皮带",
              "label": "1#变频器输出频率",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10378",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器母线电压",
              "thing": "东沟石门皮带",
              "label": "1#变频器母线电压",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10379",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "1#变频器变频温度",
              "thing": "东沟石门皮带",
              "label": "1#变频器变频温度",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10380",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器输出转矩",
              "thing": "东沟石门皮带",
              "label": "2#变频器输出转矩",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10381",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机2电流",
              "thing": "东沟石门皮带",
              "label": "电机2电流",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10382",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器输出频率",
              "thing": "东沟石门皮带",
              "label": "2#变频器输出频率",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10383",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器母线电压",
              "thing": "东沟石门皮带",
              "label": "2#变频器母线电压",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10384",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "2#变频器变频温度",
              "thing": "东沟石门皮带",
              "label": "2#变频器变频温度",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10385",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            },
            {
              "menuName": "电机2前轴温",
              "thing": "东沟石门皮带",
              "label": "电机2前轴温",
              "isLeaf": "true",
              "pid": "758f0f4402ae47a29f15be0c17b6c088",
              "cid": "10393",
              "rootNodeThing": "东沟石门皮带",
              "children": []
            }
          ]
        },
        {
          "menuName": "东沟运输上山皮带",
          "thing": "东沟运输上山皮带",
          "label": "东沟运输上山皮带",
          "isLeaf": "false",
          "pid": "p0",
          "cid": "a356c698f1424ebe95920e34e454d0d6",
          "rootNodeThing": "东沟运输上山皮带",
          "children": [
            {
              "menuName": "皮带张力",
              "thing": "东沟运输上山皮带",
              "label": "皮带张力",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10404",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机2后轴温",
              "thing": "东沟运输上山皮带",
              "label": "电机2后轴温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10405",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机2滚筒温",
              "thing": "东沟运输上山皮带",
              "label": "电机2滚筒温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10415",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机2减速机温",
              "thing": "东沟运输上山皮带",
              "label": "电机2减速机温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10418",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机2电流",
              "thing": "东沟运输上山皮带",
              "label": "电机2电流",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10507",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "皮带速度",
              "thing": "东沟运输上山皮带",
              "label": "皮带速度",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10440",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机1电流",
              "thing": "东沟运输上山皮带",
              "label": "电机1电流",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10451",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机1前轴温",
              "thing": "东沟运输上山皮带",
              "label": "电机1前轴温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10462",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机1后轴温",
              "thing": "东沟运输上山皮带",
              "label": "电机1后轴温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10473",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机1滚筒温",
              "thing": "东沟运输上山皮带",
              "label": "电机1滚筒温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10485",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机垂直振动",
              "thing": "东沟运输上山皮带",
              "label": "电机垂直振动",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10491",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机水平振动",
              "thing": "东沟运输上山皮带",
              "label": "电机水平振动",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10492",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "输出电压",
              "thing": "东沟运输上山皮带",
              "label": "输出电压",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10493",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "输出电流",
              "thing": "东沟运输上山皮带",
              "label": "输出电流",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10494",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "输出功率",
              "thing": "东沟运输上山皮带",
              "label": "输出功率",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10495",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变运行频率",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变运行频率",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10497",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变母线电压",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变母线电压",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10498",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变输出电流",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变输出电流",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10499",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变输出电压",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变输出电压",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10500",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变模块温度",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变模块温度",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10501",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "变频器逆变输出功率",
              "thing": "东沟运输上山皮带",
              "label": "变频器逆变输出功率",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10502",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            },
            {
              "menuName": "电机2前轴温",
              "thing": "东沟运输上山皮带",
              "label": "电机2前轴温",
              "isLeaf": "true",
              "pid": "a356c698f1424ebe95920e34e454d0d6",
              "cid": "10518",
              "rootNodeThing": "东沟运输上山皮带",
              "children": []
            }
          ]
        }
      ]
    }
  }
  res.json(donggouData)
})

app.get('/thing/thing/getPropertiesTree', (req, res) => {
  let hongyangData = {
    "code": 200,
    "msg": null,
    "data": [
      {
        "menuName": "北山主运系统一部皮带",
        "thing": null,
        "label": null,
        "isLeaf": null,
        "pid": "p0",
        "cid": "bszyybpd1",
        "rootNodeThing": null,
        "children": [
          {
            "menuName": "皮带张力",
            "thing": null,
            "label": null,
            "isLeaf": null,
            "pid": "bszyybpd1",
            "cid": "250208110119",
            "rootNodeThing": null,
            "children": []
          },
          {
            "menuName": "皮带速度",
            "thing": null,
            "label": null,
            "isLeaf": null,
            "pid": "bszyybpd1",
            "cid": "250208110120",
            "rootNodeThing": null,
            "children": []
          },
          {
            "menuName": "块煤张力",
            "thing": "天业仲华主站",
            "label": "块煤张力",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1001",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐变频输出电压",
            "thing": "天业仲华主站",
            "label": "主平硐变频输出电压",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1039",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐变频输出电流",
            "thing": "天业仲华主站",
            "label": "主平硐变频输出电流",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1040",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐变频直流母线电压",
            "thing": "天业仲华主站",
            "label": "主平硐变频直流母线电压",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1043",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥电机垂直振动",
            "thing": "天业仲华主站",
            "label": "廊桥电机垂直振动",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1092",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥变频输出电压",
            "thing": "天业仲华主站",
            "label": "廊桥变频输出电压",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1047",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥变频输出电流",
            "thing": "天业仲华主站",
            "label": "廊桥变频输出电流",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1048",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥变频直流母线电压",
            "thing": "天业仲华主站",
            "label": "廊桥变频直流母线电压",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1051",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "沫煤皮带",
            "thing": "天业仲华主站",
            "label": "沫煤速度值",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1068",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "沫煤滚筒温度",
            "thing": "天业仲华主站",
            "label": "沫煤滚筒温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1070",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "沫煤张力",
            "thing": "天业仲华主站",
            "label": "沫煤张力",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1071",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "地面上仓皮带",
            "thing": "天业仲华主站",
            "label": "廊桥速度值",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1084",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥滚筒温度",
            "thing": "天业仲华主站",
            "label": "廊桥滚筒温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1085",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥张力",
            "thing": "天业仲华主站",
            "label": "廊桥张力",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1086",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥前轴温度",
            "thing": "天业仲华主站",
            "label": "廊桥前轴温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1087",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥后轴温度",
            "thing": "天业仲华主站",
            "label": "廊桥后轴温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1088",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥定子温度",
            "thing": "天业仲华主站",
            "label": "廊桥定子温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1089",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥机油温度",
            "thing": "天业仲华主站",
            "label": "廊桥机油温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1090",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "廊桥电机水平振动",
            "thing": "天业仲华主站",
            "label": "廊桥电机水平振动",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1093",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐电机垂直振动",
            "thing": "天业仲华主站",
            "label": "主平硐电机垂直振动",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1114",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐皮带",
            "thing": "天业仲华主站",
            "label": "主平硐速度值",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1106",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐滚筒温度",
            "thing": "天业仲华主站",
            "label": "主平硐滚筒温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1107",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐张力",
            "thing": "天业仲华主站",
            "label": "主平硐张力",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1108",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐前轴温度",
            "thing": "天业仲华主站",
            "label": "主平硐前轴温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1109",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐后轴温度",
            "thing": "天业仲华主站",
            "label": "主平硐后轴温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1110",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐定子温度",
            "thing": "天业仲华主站",
            "label": "主平硐定子温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1111",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐机油温度",
            "thing": "天业仲华主站",
            "label": "主平硐机油温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1112",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "主平硐电机水平振动",
            "thing": "天业仲华主站",
            "label": "主平硐电机水平振动",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1115",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "块煤皮带",
            "thing": "天业仲华主站",
            "label": "块煤速度值",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1135",
            "rootNodeThing": "天业仲华主站",
            "children": []
          },
          {
            "menuName": "块煤滚筒温度",
            "thing": "天业仲华主站",
            "label": "块煤滚筒温度",
            "isLeaf": "true",
            "pid": "c1",
            "cid": "1230",
            "rootNodeThing": "天业仲华主站",
            "children": []
          }
        ]
      },
      {
        "menuName": "井下上仓上山",
        "thing": "井下上仓上山",
        "label": "井下上仓上山",
        "isLeaf": "false",
        "pid": "p0",
        "cid": "c2",
        "rootNodeThing": "井下上仓上山",
        "children": [
          {
            "menuName": "运输上山皮带变频1电流",
            "thing": "井下上仓上山",
            "label": "上山变频1电流",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1217",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "井下上仓皮带",
            "thing": "井下上仓上山",
            "label": "上仓速度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1205",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带滚筒温度",
            "thing": "井下上仓上山",
            "label": "上仓滚筒温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1206",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带",
            "thing": "井下上仓上山",
            "label": "上山速度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1207",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带滚筒温度1",
            "thing": "井下上仓上山",
            "label": "上山滚筒温度1",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1208",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带水平振动",
            "thing": "井下上仓上山",
            "label": "上仓电机水平振动",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1209",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带垂直振动",
            "thing": "井下上仓上山",
            "label": "上仓电机垂直振动",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1210",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带前轴温度",
            "thing": "井下上仓上山",
            "label": "上仓电机前轴温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1211",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带后轴温度",
            "thing": "井下上仓上山",
            "label": "上仓电机后轴温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1212",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带定子温度",
            "thing": "井下上仓上山",
            "label": "上仓电机定子温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1214",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "上仓皮带机油温度",
            "thing": "井下上仓上山",
            "label": "上仓电机机油温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1215",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带变频1电压",
            "thing": "井下上仓上山",
            "label": "上山变频1电压",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1216",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带变频2电压",
            "thing": "井下上仓上山",
            "label": "上山变频2电压",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1218",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机1水平",
            "thing": "井下上仓上山",
            "label": "上山电机1水平",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1220",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机1垂直",
            "thing": "井下上仓上山",
            "label": "上山电机1垂直",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1221",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机2水平",
            "thing": "井下上仓上山",
            "label": "上山电机2水平",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1222",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机2垂直",
            "thing": "井下上仓上山",
            "label": "上山电机2垂直",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1223",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机1机油温度",
            "thing": "井下上仓上山",
            "label": "上山电机1机油温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1225",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带电机2机油温度",
            "thing": "井下上仓上山",
            "label": "上山电机2机油温度",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1226",
            "rootNodeThing": "井下上仓上山",
            "children": []
          },
          {
            "menuName": "运输上山皮带变频2电流",
            "thing": "井下上仓上山",
            "label": "上山变频2电流",
            "isLeaf": "true",
            "pid": "c2",
            "cid": "1219",
            "rootNodeThing": "井下上仓上山",
            "children": []
          }
        ]
      }
    ]
  }

  res.json(hongyangData)
})

// app.get('/thing/entity/getAllEntity', (req, res) => {
//   fs.readFile('./mock/temp.json', 'utf8', (err, data) => {
//     if (err) {
//       console.error(err);
//       res.status(500).send('Error reading file');
//       return;
//     }
//     res.status(200).send(JSON.parse(data));
//   });
// })

app.get('/coal/device/getTempUpper', (req, res) => {
  let mockUrls = {
    '振': './mock/temp1.json',
    '温': './mock/temp.json',
    '电流': './mock/temp2.json',
    '电压': './mock/temp3.json',
    '频率': './mock/temp4.json',
  }

  fs.readFile(mockUrls[req.query.type], 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading file');
      return;
    }
    res.status(200).send(JSON.parse(data));
  });
})

app.post('/auth/login', (req, res) => {
  var data = req.body;
  if (data.cs) {
    let body = JSON.parse(CryptoEnc.decryptCbc(data.cs));
    res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify({
      code: 200,
      msg: '登录成功',
      data: {
        username: body.username,
        access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z',
        token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z'
      }
    })))
  } else {
    res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify({
      code: 200,
      msg: '登录成功',
      data: {
        access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z',
        token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z'
      }
    })))
  }
})

app.post("/dataMonitor/sysUser/login", (req, res) => {
  var data = req.body;
  if (data.cs) {
    let body = JSON.parse(CryptoEnc.decryptCbc(data.cs));
    res.json(CryptoEnc.encryptCbc(JSON.stringify({
      code: 200,
      msg: '登录成功',
      data: {
        username: body.username,
        access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z',
        token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z'
      }
    })))
  } else {
    // res.json(CryptoEnc.encryptCbc(JSON.stringify({
    //   code: 200,
    //   msg: '登录成功',
    //   data: {
    //     access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z',
    //     token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z'
    //   }
    // })))

    res.json({
      code: 200,
      msg: '登录成功',
      data: {
        user: {
          cnName: data.loginName
        },
        access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z',
        token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTY1MjY3NjY5NywiZXhwIjoxNjUyNzY5Mjk3fQ.8-q-3_7Z-7ZKYZ8K9e6Z'
      }
    })
  }
})

app.get('/system/user/getInfo', (req, res) => {
  let result = {
    "msg": "操作成功",
    "code": 200,
    "permissions": [
      "*:*:*"
    ],
    "roles": [
      "admin"
    ],
    "user": {
      "searchValue": null,
      "createBy": "admin",
      "createTime": "2022-03-10 15:16:07",
      "updateBy": null,
      "updateTime": null,
      "remark": "管理员",
      "params": {},
      "userId": "1",
      "deptId": "995747321495760896",
      "userName": "admin",
      "nickName": "管理员",
      "email": "admin@163.com",
      "phonenumber": "13111111111",
      "sex": "1",
      "avatar": "",
      "password": "$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2",
      "status": "0",
      "delFlag": "0",
      "loginIp": "127.0.0.1",
      "loginDate": "2022-03-10T15:16:07.000+08:00",
      "dept": {
        "searchValue": null,
        "createBy": null,
        "createTime": null,
        "updateBy": null,
        "updateTime": null,
        "remark": null,
        "params": {},
        "deptId": "995747321495760896",
        "parentId": "0",
        "ancestors": null,
        "deptName": "总部",
        "orderNum": 1,
        "leader": null,
        "phone": null,
        "email": null,
        "status": "0",
        "delFlag": null,
        "parentName": null,
        "phoneNumber": null,
        "companyAddress": null,
        "companyIllustrate": null,
        "picUrl": null,
        "children": []
      },
      "roles": [
        {
          "searchValue": null,
          "createBy": null,
          "createTime": null,
          "updateBy": null,
          "updateTime": null,
          "remark": null,
          "params": {},
          "roleId": "1",
          "roleName": "超级管理员",
          "roleKey": "admin",
          "roleSort": "1",
          "dataScope": "1",
          "menuCheckStrictly": false,
          "deptCheckStrictly": false,
          "status": "0",
          "delFlag": null,
          "flag": false,
          "menuIds": null,
          "deptIds": null,
          "admin": true
        }
      ],
      "roleIds": null,
      "postIds": null,
      "roleId": null,
      "deptName": null,
      "workNum": null,
      "admin": true
    }
  }
  // res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(result)))

  res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(result)))
})

// app.post('/message/issued/getControlLog', (req, res) => {
//   console.log("req.body----getControlLog", req.body)
//   fs.readFile('./mock/log1.json', 'utf8', (err, data) => {
//     if (err) {
//       console.error(err);
//       res.status(500).send('Error reading file');
//       return;
//     }
//     res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(JSON.parse(data))));
//   })
// })

app.post('/message/redisData/getRealData2', (req, res) => {
  // res.json({
  //   "code": 200,
  //   "msg": null,
  //   "data": "Q7+is42ZeZZ/pVzhpVRoZ5WM3A3b+TCbtZvNhcwiMFkrvdDyi8N7NzS26/6pSAOV3tz0eWDCsiVT+Z4Iza3s8ldSBikS7cx+0EUgg87F6dzpjB0IUAeY0W84hDWOTm0tohJQHu+FwLtWaYM9QhEq+iRxCNdfOtb/RjWaB1rF8YQbZ8kDGqTSFFhnFTqgfJcCNBRPCsktt3ZhvgYsPfntwPl3SWlWLlSgqokpEjLDZQhDkGnjg7vSBE6eQp+h7Bhixk/U9T7Z03YctGd03nAwx8voc/tge5WGCB+ti6SOhYriepRkE/7gVtzb1b+xpNYnIz5Dq5hGGmmnXNSU6Rs3L3w4Z+GqSLkmWKoEbZ28xrD4oR5PgqxuozveKCOjLGi/4rxMJYsjbExY9N4l4ggFC9GV+8hUYbTFeLie7Y9dqZCAPrp0cO3ilN/SaouMwehsV1IGKRLtzH7QRSCDzsXp3OmMHQhQB5jRbziENY5ObS2iElAe74XAu1Zpgz1CESr6JHEI11861v9GNZoHWsXxhHZyj0JdTAEe0aLwjESW42e2qazj2Ei8aE3Tubz/Iwegb71i5HhN45NFTBhbG4PcnJfdDQzE/UGVNprxgFbkOaHZ1xeUWedKxVoqp6skwg/2h7rB34PvHTnSc3mmEQWZy4EQSprRLyzh/Gics/u0JlVXtrFposXXbixuKcd8YK4nLlBaw+yP+LVe1u7zgC4BWMcQHngWlorPBpAMTOJe7WSzgdQD139mRP5vTNiJa7mwitTRyywQZiZ7l6ZjpEXVAPc3r3Wvw2fgnFvjv3gy+YYNxKvZGQ3n8JyXxs7Eoa2bt109c9rLcETmYYGD4TQ7RYKwbBGYjKcofA6k84cg7A4wQa30daQzHQQ/+TEHYM7fO34VvXwndba17qPocSvrEtzLWApEMXFiUmDnKygICAuWlnfU6zXkqRcGnAOxAYHCEeLi0/w9PeCtX469zH+9Dd/D5neULZEgci3G2MbdWKhDEd5jwZYQhiwk7ZFDCTLqJ327M9CJAJ4hOCxc9YFVty3XWXSIy6JCgo976yv1XAunSicPUeDJqEkYrRe0CLly5nZKbTzDJQ/K0LVhqA9nM4QwrFVB1+KmJLH5DQMuYXc3J591VhbY8ooS2OlWVUpldEpvKIfxJqSG5GuSPYnL2hYZgYfapxtzglvj0zOTe+14Eia5nUsAAkyfWW+nRCMuWrtMoJXRg1PEQ73ZyNLLPPKCQX5yHbQccMHnvBfu+U0uKwtn4ZESbcxW10IzFAyCqol7XdQbZlsFDJceAqkNUeNMvIFJp+ZXFV0ODsTWE+Pl7TitUdBLIRHQK4LLalaBGF5G+E3w403R9PP4Hnaz9zJY4opG8rSGluUMMWnuAy0n3muHJgMo5J5xgfBO6wNSzjI8vLAKfXStE2yAuGng4UmzwjrTPlJvh3iMQgrqmJwYxeZqGSG5I/AM3jS3ZEsokpbFHynQjAQVBxrvyxXtOGSfSEwn+wTqdfId3/J8xiM7gKk5Nx07BkvRxHvJZi9LshoSKJJQFwoojEoPP+bMs7Xqf01zLEv+oWTuvPyWCgkBqYSiITh0t6hSSIGr2o9Cy+hz+2B7lYYIH62LpI6FiuJ6lGQT/uBW3NvVv7Gk1ifeVzkUloXnrT2WKArDN9UKkxMxEmCL55LvQqvrnAp7UKLGfP6JfxCmTqetSKcaFKWegrRthxnRV/cFLlK7lmo53uSk1KlEaDTkaYiIRUGJ5bIaEiiSUBcKKIxKDz/mzLNwBWolV0bc0Batpu4XxPm8AamEoiE4dLeoUkiBq9qPQsvoc/tge5WGCB+ti6SOhYriepRkE/7gVtzb1b+xpNYn3lc5FJaF5609ligKwzfVCpMTMRJgi+eS70Kr65wKe1Cixnz+iX8Qpk6nrUinGhSlLiE8Mx1lRwR2lDnT7qvz+9WikBXngePLW4tkHpPxgNSHXkU5hOnQmYIWuLLZ8d/K22jV6K6yJygEKJvaY30VjKGzcq1C3Qs514ePaWYvcZQn3muHJgMo5J5xgfBO6wNSzjI8vLAKfXStE2yAuGng4ThSs57dv1HMQJ55owRChXIYw0vB/XCiumLfRVPALlGlFnAwqesG1jsh/02fhyLinQ=="
  // })
  console.log("req.body---getRealData2", req.body)
  // let decryptThingName = CryptoEnc.decryptCbc(req.body.thingName, realDataKey)
  // let thingData = JSON.parse(req.body.thingName)
  let thingData = req.body.thingName
  console.log("thingData", thingData)
  thingData = thingData.map(item => {
    if (item.type === '状态灯') {
      item.value = Math.random() > 0.5 ? 1 : 0
    } else if (item.type === '刀闸2') {
      item.value = Math.random() > 0.5 ? 1 : 0
    }

    if (item.attribute === '上仓皮带皮带返回') {
      item.value = isMockRunning
    } else if (item.attribute === '上仓皮带皮带总故障') {
      item.value = 'false'
    } else if (item.type === '滑轮') {
      item.value = isMockRunning
    } else if (/故障/.test(item.attribute)) {
      item.value = 'false'
    } else if (item.attribute === '实际控制模式') {
      item.value = 6
    } else {
      // item.value = ""
      item.value = parseInt(Math.random() * 100)
    }

    if (/电压/.test(item.attribute)) {
      item.value = Math.random() * 10070
    }

    if (/振动/.test(item.attribute)) {
      item.value = Math.random() * 1
    }

    return item
  })

  let result = {
    "code": 200,
    "msg": null,
    "data": thingData
  }

  res.status(200).send(result)
  // res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(result), encryptKey))
  // res.json({
  //   "code": 200,
  //   "msg": null,
  //   "data": "P9qe/N3M3mCSlXmM9Jh3YoDbQ7Hl4earMHjqqTpd5hZoIH++4AnafwBA44IosJuShWWAG4sJ0uWq16mGEEccfZ0dwwAhDFs9fs2G+s5xrMArWdrz7lxaMcyOXlz5XR2tdlnudvpea+L3ZJdhfp63RUP7w15sTBXp/uegqecbWNhGDYh+DAzPte2JxLdShckSwZdyzUrIUw2TTyecihewonZw836qAziTqeMdTFCIABrGBnS8Q3XATEAgWtpWiKVbN3M2hCNjIwArGl0g6taB0oVlgBuLCdLlqtephhBHHH3fX1KvUtX/kknrPTNjn+tsK1na8+5cWjHMjl5c+V0drXZZ7nb6Xmvi92SXYX6et0VD+8NebEwV6f7noKnnG1jYRg2IfgwMz7XticS3UoXJEsGXcs1KyFMNk08nnIoXsKJ2cPN+qgM4k6njHUxQiAAaoSdJKZPR7elj3ZR4T0bXnpfuAaK0nEY8mq2C2UjBMUiFZYAbiwnS5arXqYYQRxx9319Sr1LV/5JJ6z0zY5/rbCtZ2vPuXFoxzI5eXPldHa12We52+l5r4vdkl2F+nrdFQ/vDXmxMFen+56Cp5xtY2EYNiH4MDM+17YnEt1KFyRLBl3LNSshTDZNPJ5yKF7CidnDzfqoDOJOp4x1MUIgAGpmk7b5w4LVQSEj/kni6B3EV5BIiLKrU8xWWH0BHFupuhWWAG4sJ0uWq16mGEEccfWB3GagBaT5lbo2ewuFmuWUrWdrz7lxaMcyOXlz5XR2tdlnudvpea+L3ZJdhfp63RUP7w15sTBXp/uegqecbWNhGDYh+DAzPte2JxLdShckSwZdyzUrIUw2TTyecihewooqaFb9emHiCMvC9T0tXGCA="
  // })

  // {"id":72,"type":"模拟量文本","attribute":"井下煤仓_物位值","thing":"东沟运输上山皮带","formula":"井下煤仓_物位值","value":34}
})

app.post('/message/redisData/getRealData3', (req, res) => {
  // res.json({
  //   "code": 200,
  //   "msg": null,
  //   "data": "Q7+is42ZeZZ/pVzhpVRoZ5WM3A3b+TCbtZvNhcwiMFkrvdDyi8N7NzS26/6pSAOV3tz0eWDCsiVT+Z4Iza3s8ldSBikS7cx+0EUgg87F6dzpjB0IUAeY0W84hDWOTm0tohJQHu+FwLtWaYM9QhEq+iRxCNdfOtb/RjWaB1rF8YQbZ8kDGqTSFFhnFTqgfJcCNBRPCsktt3ZhvgYsPfntwPl3SWlWLlSgqokpEjLDZQhDkGnjg7vSBE6eQp+h7Bhixk/U9T7Z03YctGd03nAwx8voc/tge5WGCB+ti6SOhYriepRkE/7gVtzb1b+xpNYnIz5Dq5hGGmmnXNSU6Rs3L3w4Z+GqSLkmWKoEbZ28xrD4oR5PgqxuozveKCOjLGi/4rxMJYsjbExY9N4l4ggFC9GV+8hUYbTFeLie7Y9dqZCAPrp0cO3ilN/SaouMwehsV1IGKRLtzH7QRSCDzsXp3OmMHQhQB5jRbziENY5ObS2iElAe74XAu1Zpgz1CESr6JHEI11861v9GNZoHWsXxhHZyj0JdTAEe0aLwjESW42e2qazj2Ei8aE3Tubz/Iwegb71i5HhN45NFTBhbG4PcnJfdDQzE/UGVNprxgFbkOaHZ1xeUWedKxVoqp6skwg/2h7rB34PvHTnSc3mmEQWZy4EQSprRLyzh/Gics/u0JlVXtrFposXXbixuKcd8YK4nLlBaw+yP+LVe1u7zgC4BWMcQHngWlorPBpAMTOJe7WSzgdQD139mRP5vTNiJa7mwitTRyywQZiZ7l6ZjpEXVAPc3r3Wvw2fgnFvjv3gy+YYNxKvZGQ3n8JyXxs7Eoa2bt109c9rLcETmYYGD4TQ7RYKwbBGYjKcofA6k84cg7A4wQa30daQzHQQ/+TEHYM7fO34VvXwndba17qPocSvrEtzLWApEMXFiUmDnKygICAuWlnfU6zXkqRcGnAOxAYHCEeLi0/w9PeCtX469zH+9Dd/D5neULZEgci3G2MbdWKhDEd5jwZYQhiwk7ZFDCTLqJ327M9CJAJ4hOCxc9YFVty3XWXSIy6JCgo976yv1XAunSicPUeDJqEkYrRe0CLly5nZKbTzDJQ/K0LVhqA9nM4QwrFVB1+KmJLH5DQMuYXc3J591VhbY8ooS2OlWVUpldEpvKIfxJqSG5GuSPYnL2hYZgYfapxtzglvj0zOTe+14Eia5nUsAAkyfWW+nRCMuWrtMoJXRg1PEQ73ZyNLLPPKCQX5yHbQccMHnvBfu+U0uKwtn4ZESbcxW10IzFAyCqol7XdQbZlsFDJceAqkNUeNMvIFJp+ZXFV0ODsTWE+Pl7TitUdBLIRHQK4LLalaBGF5G+E3w403R9PP4Hnaz9zJY4opG8rSGluUMMWnuAy0n3muHJgMo5J5xgfBO6wNSzjI8vLAKfXStE2yAuGng4UmzwjrTPlJvh3iMQgrqmJwYxeZqGSG5I/AM3jS3ZEsokpbFHynQjAQVBxrvyxXtOGSfSEwn+wTqdfId3/J8xiM7gKk5Nx07BkvRxHvJZi9LshoSKJJQFwoojEoPP+bMs7Xqf01zLEv+oWTuvPyWCgkBqYSiITh0t6hSSIGr2o9Cy+hz+2B7lYYIH62LpI6FiuJ6lGQT/uBW3NvVv7Gk1ifeVzkUloXnrT2WKArDN9UKkxMxEmCL55LvQqvrnAp7UKLGfP6JfxCmTqetSKcaFKWegrRthxnRV/cFLlK7lmo53uSk1KlEaDTkaYiIRUGJ5bIaEiiSUBcKKIxKDz/mzLNwBWolV0bc0Batpu4XxPm8AamEoiE4dLeoUkiBq9qPQsvoc/tge5WGCB+ti6SOhYriepRkE/7gVtzb1b+xpNYn3lc5FJaF5609ligKwzfVCpMTMRJgi+eS70Kr65wKe1Cixnz+iX8Qpk6nrUinGhSlLiE8Mx1lRwR2lDnT7qvz+9WikBXngePLW4tkHpPxgNSHXkU5hOnQmYIWuLLZ8d/K22jV6K6yJygEKJvaY30VjKGzcq1C3Qs514ePaWYvcZQn3muHJgMo5J5xgfBO6wNSzjI8vLAKfXStE2yAuGng4ThSs57dv1HMQJ55owRChXIYw0vB/XCiumLfRVPALlGlFnAwqesG1jsh/02fhyLinQ=="
  // })
  console.log("req.body---getRealData3", req.body)
  let decryptThingName = CryptoEnc.decryptCbc(req.body.thingName, realDataKey)
  let thingData = JSON.parse(decryptThingName)
  console.log("thingData", thingData)
  thingData.map(item => {
    if (item.type === '状态灯') {
      item.value = Math.random() > 0.5 ? 1 : 0
    } else if (item.type === '刀闸2') {
      item.value = Math.random() > 0.5 ? 1 : 0
    }

    if (item.attribute === '上仓皮带皮带返回') {
      item.value = isMockRunning
    } else if (item.attribute === '上仓皮带皮带总故障') {
      item.value = 'false'
    } else if (item.type === '滑轮') {
      item.value = isMockRunning
    } else if (/故障/.test(item.attribute)) {
      item.value = 'false'
    } else if (item.attribute === '实际控制模式') {
      item.value = 6
    } else if (/断路器运行反馈/.test(item.attribute)) {
      item.value = 1
    } else {
      // item.value = ""
      item.value = parseInt(Math.random() * 100)
    }

    if (/电压/.test(item.attribute)) {
      item.value = Math.random() * 10070
    }

    if (/振动/.test(item.attribute)) {
      item.value = Math.random() * 1
    }

    return item
  })

  let result = {
    "code": 200,
    "msg": null,
    "data": CryptoEnc.encryptCbc(JSON.stringify(thingData), realDataKey)
  }
  res.json(result)
  // res.json({
  //   "code": 200,
  //   "msg": null,
  //   "data": "P9qe/N3M3mCSlXmM9Jh3YoDbQ7Hl4earMHjqqTpd5hZoIH++4AnafwBA44IosJuShWWAG4sJ0uWq16mGEEccfZ0dwwAhDFs9fs2G+s5xrMArWdrz7lxaMcyOXlz5XR2tdlnudvpea+L3ZJdhfp63RUP7w15sTBXp/uegqecbWNhGDYh+DAzPte2JxLdShckSwZdyzUrIUw2TTyecihewonZw836qAziTqeMdTFCIABrGBnS8Q3XATEAgWtpWiKVbN3M2hCNjIwArGl0g6taB0oVlgBuLCdLlqtephhBHHH3fX1KvUtX/kknrPTNjn+tsK1na8+5cWjHMjl5c+V0drXZZ7nb6Xmvi92SXYX6et0VD+8NebEwV6f7noKnnG1jYRg2IfgwMz7XticS3UoXJEsGXcs1KyFMNk08nnIoXsKJ2cPN+qgM4k6njHUxQiAAaoSdJKZPR7elj3ZR4T0bXnpfuAaK0nEY8mq2C2UjBMUiFZYAbiwnS5arXqYYQRxx9319Sr1LV/5JJ6z0zY5/rbCtZ2vPuXFoxzI5eXPldHa12We52+l5r4vdkl2F+nrdFQ/vDXmxMFen+56Cp5xtY2EYNiH4MDM+17YnEt1KFyRLBl3LNSshTDZNPJ5yKF7CidnDzfqoDOJOp4x1MUIgAGpmk7b5w4LVQSEj/kni6B3EV5BIiLKrU8xWWH0BHFupuhWWAG4sJ0uWq16mGEEccfWB3GagBaT5lbo2ewuFmuWUrWdrz7lxaMcyOXlz5XR2tdlnudvpea+L3ZJdhfp63RUP7w15sTBXp/uegqecbWNhGDYh+DAzPte2JxLdShckSwZdyzUrIUw2TTyecihewooqaFb9emHiCMvC9T0tXGCA="
  // })
})

app.get("/message/issued/action", (req, res) => {
  if (isMockRunning === 'true') {
    isMockRunning = 'false'
  } else if (isMockRunning === 'false') {
    isMockRunning = 'true'
  }
  res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": null,
    "data": null
  })))
  // res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(), encryptKey))
})

app.get("/message/issued/action2", (req, res) => {
  if (isMockRunning === 'true') {
    isMockRunning = 'false'
  } else if (isMockRunning === 'false') {
    isMockRunning = 'true'
  }
  res.json({
    "code": 200,
    "msg": null,
    "data": null
  })
  // res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(), encryptKey))
})

// app.post('/message/historicalData/getReportHistoryData', (req, res) => {
//   let reqData = req.body;
//   console.log('reqData', reqData);
//   let mockUrl = reqData.systemName === '天业仲华主站' ? './mock/history1.json' : './mock/history2.json'
//   fs.readFile(mockUrl, 'utf8', (err, data) => {
//     if (err) {
//       console.error(err);
//       res.status(500).send('Error reading file');
//       return;
//     }
//     res.status(200).send(CryptoEnc.encryptCbc(JSON.stringify(JSON.parse(data))));
//   })
// })

app.get('/message/device/page', (req, res) => {

  let data = [
    {
      "thingName": "东沟上仓皮带",
      "dateTime": "2024-10-27",
      "deviceType": "三班制",
      "durationRunTime": "0.92",
      "durationStopTime": "2758.31",
      "deviceClasses": "八点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-27 09:15:54",
      "updateTime": "2024-10-27 09:16:49"
    },
    {
      "thingName": "生产控制",
      "dateTime": "2024-10-26",
      "deviceType": "三班制",
      "durationRunTime": "0.17",
      "durationStopTime": "1753.53",
      "deviceClasses": "四点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "螺旋筛运行状态",
      "createTime": "2024-10-26 16:33:04",
      "updateTime": "2024-10-26 16:33:14"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-26",
      "deviceType": "三班制",
      "durationRunTime": "17.68",
      "durationStopTime": "27.20",
      "deviceClasses": "零点班",
      "proportion": "0.04",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-26 01:43:43",
      "updateTime": "2024-10-26 02:01:24"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-26",
      "deviceType": "三班制",
      "durationRunTime": "523.49",
      "durationStopTime": "2.08",
      "deviceClasses": "零点班",
      "proportion": "1.09",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 16:33:01",
      "updateTime": "2024-10-26 01:16:30"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "14.18",
      "durationStopTime": "15.02",
      "deviceClasses": "四点班",
      "proportion": "0.03",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 16:16:44",
      "updateTime": "2024-10-25 16:30:55"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "0.33",
      "durationStopTime": "1.73",
      "deviceClasses": "四点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 16:01:22",
      "updateTime": "2024-10-25 16:01:42"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "0.33",
      "durationStopTime": "4.42",
      "deviceClasses": "八点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 15:59:17",
      "updateTime": "2024-10-25 15:59:37"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "0.33",
      "durationStopTime": "0.68",
      "deviceClasses": "八点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 15:54:31",
      "updateTime": "2024-10-25 15:54:51"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "0.33",
      "durationStopTime": "1.18",
      "deviceClasses": "八点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 15:53:29",
      "updateTime": "2024-10-25 15:53:49"
    },
    {
      "thingName": "东沟运输上山皮带",
      "dateTime": "2024-10-25",
      "deviceType": "三班制",
      "durationRunTime": "0.33",
      "durationStopTime": "0.43",
      "deviceClasses": "八点班",
      "proportion": "0.00",
      "pageNo": null,
      "pageSize": null,
      "pointName": "皮带运行",
      "createTime": "2024-10-25 15:51:57",
      "updateTime": "2024-10-25 15:52:17"
    }
  ]

  let resultData = []
  console.log('thingName', req)
  if (req.body.thingName) {
    resultData = data.filter(item => item.thingName === req.body.thingName)
  } else {
    resultData = data
  }
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": resultData,
      "total": 95,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 10
    }
  })
})

app.post('/log/alarm', (req, res) => {
  res.status(200).json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "1927166855416762369",
          "thingName": "北山集中水泵",
          "propertyName": "泵1_总故障",
          "alarmValue": "1",
          "thresholdValue": "1",
          "alarmStartTime": "2025-05-27 08:55:58",
          "alarmEndTime": "2025-05-27 09:32:13",
          "alarmSecondsDuration": "36分钟",
          "createTime": "2025-05-27 08:55:58",
          "systemName": "北山集中水泵",
          "status": "未确认",
          "subUnit": null
        },
        {
          "id": "1927166855819415554",
          "thingName": "北山集中水泵",
          "propertyName": "泵3_总故障",
          "alarmValue": "1",
          "thresholdValue": "1",
          "alarmStartTime": "2025-05-27 08:55:58",
          "alarmEndTime": "2025-05-27 09:32:13",
          "alarmSecondsDuration": "36分钟",
          "createTime": "2025-05-27 08:55:58",
          "systemName": "北山集中水泵",
          "status": "未确认",
          "subUnit": null
        }
      ],
      "total": 38,
      "size": 10,
      "current": 1,
      "orders": [
        {
          "column": "create_time",
          "asc": false
        }
      ],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 4
    }
  })
  // res.json({
  //   "code": 200,
  //   "msg": null,
  //   "data": {
  //     "records": [
  //       {
  //         "id": "1914211198337339393",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_故障停机",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:48",
  //         "alarmEndTime": "2025-04-21 14:55:06",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:48",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211198442196993",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_拉线保护",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:48",
  //         "alarmEndTime": "2025-04-21 14:55:06",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:48",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211181488820225",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_PLC柜急停",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:44",
  //         "alarmEndTime": "2025-04-21 14:57:59",
  //         "alarmSecondsDuration": "3分钟",
  //         "createTime": "2025-04-21 14:54:44",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211039033479169",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_拉线保护",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:10",
  //         "alarmEndTime": "2025-04-21 14:54:47",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:10",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211038957981697",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_故障停机",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:10",
  //         "alarmEndTime": "2025-04-21 14:54:47",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:10",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211026362486786",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_故障停机",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:07",
  //         "alarmEndTime": "2025-04-21 14:54:08",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:07",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914211026450567169",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_拉线保护",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:54:07",
  //         "alarmEndTime": "2025-04-21 14:54:08",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:54:07",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914210971836534786",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_故障停机",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:53:54",
  //         "alarmEndTime": "2025-04-21 14:54:06",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:53:54",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914210971912032257",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_拉线保护",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:53:54",
  //         "alarmEndTime": "2025-04-21 14:54:06",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:53:54",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1914210833424502785",
  //         "thingName": "东沟运输上山皮带",
  //         "propertyName": "报警_运输上山皮带_故障停机",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2025-04-21 14:53:21",
  //         "alarmEndTime": "2025-04-21 14:53:53",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2025-04-21 14:53:21",
  //         "systemName": "东沟运输上山皮带",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862424685436112898",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "主平硐烟雾故障",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2024-11-29 17:13:41",
  //         "alarmEndTime": "2024-11-29 17:13:42",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 17:13:41",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862400534092615682",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "块煤皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 15:37:43",
  //         "alarmEndTime": "2024-11-29 15:37:52",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 15:37:43",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862400534063255553",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "主平硐皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 15:37:43",
  //         "alarmEndTime": "2024-11-29 15:37:52",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 15:37:43",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862388798098673666",
  //         "thingName": "井下上仓上山",
  //         "propertyName": "上山堆煤",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2024-11-29 14:51:05",
  //         "alarmEndTime": "2024-11-29 14:51:08",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 14:51:05",
  //         "systemName": "井下上仓上山",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862388554640297986",
  //         "thingName": "井下上仓上山",
  //         "propertyName": "上仓备妥信号",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 14:50:07",
  //         "alarmEndTime": "2024-11-29 14:50:11",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 14:50:07",
  //         "systemName": "井下上仓上山",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862386503566921730",
  //         "thingName": "井下上仓上山",
  //         "propertyName": "上山烟雾",
  //         "alarmValue": "1",
  //         "thresholdValue": "1",
  //         "alarmStartTime": "2024-11-29 14:41:58",
  //         "alarmEndTime": "2024-11-29 14:42:02",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 14:41:58",
  //         "systemName": "井下上仓上山",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862386378337587202",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "块煤皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 14:41:28",
  //         "alarmEndTime": "2024-11-29 14:41:41",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 14:41:28",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862386378304032770",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "主平硐皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 14:41:28",
  //         "alarmEndTime": "2024-11-29 14:41:41",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 14:41:28",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862371115349217282",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "主平硐皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 13:40:49",
  //         "alarmEndTime": "2024-11-29 13:41:01",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 13:40:49",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       },
  //       {
  //         "id": "1862371115382771714",
  //         "thingName": "天业仲华主站",
  //         "propertyName": "块煤皮带备妥",
  //         "alarmValue": "0",
  //         "thresholdValue": "0",
  //         "alarmStartTime": "2024-11-29 13:40:49",
  //         "alarmEndTime": "2024-11-29 13:41:01",
  //         "alarmSecondsDuration": "0分钟",
  //         "createTime": "2024-11-29 13:40:49",
  //         "systemName": "天业仲华主站",
  //         "status": "未确认",
  //         "subUnit": "机修队"
  //       }
  //     ],
  //     "total": 12129,
  //     "size": 10,
  //     "current": 1,
  //     "orders": [
  //       {
  //         "column": "create_time",
  //         "asc": false
  //       }
  //     ],
  //     "optimizeCountSql": true,
  //     "searchCount": true,
  //     "countId": null,
  //     "maxLimit": null,
  //     "pages": 1213
  //   }
  // })
})

app.post('/dataParseAndUpload/basicInfoConfig/queryCoalMineInfo', (req, res) => {
  var data = req.body;
  let body = CryptoEnc.decryptCbc(data.cs);
  console.log('body', body)
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "records": [
        {
          "id": "b1a22469275e11038d82a0305d8d97b8",
          "code": "11013",
          "name": "煤矿名称",
          "createTime": "2024-11-04 17:35:54",
          "updateTime": "2024-11-04 17:54:32",
          "operator": "",
          "describe": "煤矿描述21313"
        },
        {
          "id": "ccfa944cdb125d6c6c73741872bee012",
          "code": "11012",
          "name": "测试煤矿2",
          "createTime": "2024-11-04 16:00:00",
          "updateTime": null,
          "operator": null,
          "describe": "测试煤矿2"
        },
        {
          "id": "0163d6951773d401d8c1e47642307915",
          "code": "11011",
          "name": "测试煤矿1",
          "createTime": "2024-11-04 15:00:00",
          "updateTime": "2024-11-05 15:20:27",
          "operator": "",
          "describe": "测试煤矿1"
        }
      ],
      "total": 3,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })))
})

app.post('/dataParseAndUpload/basicInfoConfig/querySystemInfo', (req, res) => {
  var data = req.body;
  let body = CryptoEnc.decryptCbc(data.cs);
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "records": [
        {
          "id": "7efce83bddc786326534d3f7b99361ea",
          "sysCode": "3100",
          "sysName": "主井提升系统",
          "createTime": "2024-11-07 15:23:00",
          "updateTime": "2024-11-07 15:23:43",
          "operator": "",
          "describe": "主井罐笼提升机系统",
          "dataType": "CDD1Y11,FZ1DY22,S1BXX33",
          "systemModel": "PXL07-A",
          "systemManufacturer": "淮南万泰电子科技",
          "validityPeriodOfSafetyLabel": "2028-06",
          "approvalNumOfPeople": "40"
        },
        {
          "id": "10002",
          "sysCode": "03",
          "sysName": "井下作业人员管理系统",
          "createTime": "2024-11-04 17:10:00",
          "updateTime": null,
          "operator": null,
          "describe": null,
          "dataType": "RYJZ,RYSS,RYQY,JZSS,RYXX",
          "systemModel": "",
          "systemManufacturer": "",
          "validityPeriodOfSafetyLabel": null,
          "approvalNumOfPeople": null
        },
        {
          "id": "10001",
          "sysCode": "01",
          "sysName": "煤矿安全监控系统",
          "createTime": "2024-11-04 17:00:00",
          "updateTime": null,
          "operator": null,
          "describe": null,
          "dataType": "CDDY,CDSS,FZDY,FZSS,TJSJ,YCBJ",
          "systemModel": "KJ70X",
          "systemManufacturer": "江苏三恒科技股份有限公司",
          "validityPeriodOfSafetyLabel": null,
          "approvalNumOfPeople": null
        }
      ],
      "total": 3,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })))
})


app.post('/dataParseAndUpload/ftpConfiguration/query', (req, res) => {
  var data = req.body;
  let body = CryptoEnc.decryptCbc(data.cs);
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "records": [
        {
          "id": "22a32e8614cb8b0e824b39cd3210355d",
          "describe": "冀陇矿业-测试上传",
          "ip": "192.168.2.101",
          "port": "21",
          "username": "ftpUser",
          "password": "jlky2024",
          "uploadPath": "/base",
          "createTime": "2024-10-31 14:25:25",
          "updateTime": "",
          "operator": "admin",
          "isConnection": "1",
          "dataType": "RYJZ,CDDY,CDSS,FZDY,FZSS,TJSJ,YCBJ,RYXX,RYSS,JZSS,RYQY",
          "isUpload": true
        }
      ],
      "total": 1,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })))
})


app.post('/dataParseAndUpload/dataDisPlay/getDataUploadLog', (req, res) => {
  var data = req.body;
  let body = CryptoEnc.decryptCbc(data.cs);
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "5d760d0ac5fc4865072a0f8a68393d1b",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144130.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:41:30",
          "operator": ""
        },
        {
          "id": "68e3dc1e4d17574709c207d3eedd0ff9",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144115.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:41:15",
          "operator": ""
        },
        {
          "id": "b7e2898827f62a75795afcd8793658d8",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144100.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:41:00",
          "operator": ""
        },
        {
          "id": "9e8d491f59bf46721047283b666e2cf7",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144045.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:40:45",
          "operator": ""
        },
        {
          "id": "f4d6f72c367e7bb577f699e75a9072c6",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144030.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:40:30",
          "operator": ""
        },
        {
          "id": "100a594727a0d8b3a8d846094ad6312f",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144015.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:40:15",
          "operator": ""
        },
        {
          "id": "631f2c91130330d864741d7296971abb",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108144000.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:40:00",
          "operator": ""
        },
        {
          "id": "b83fcad9928b289746630f3bacd86895",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108143945.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:39:45",
          "operator": ""
        },
        {
          "id": "5075e795bd59fa7481d30cc1c4c9e2ce",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108143930.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:39:30",
          "operator": ""
        },
        {
          "id": "779bd9352e43bcd189a130c837e8596e",
          "fileName": "http://192.168.2.101:9527/filePath/CDSS/20241108/11013_CDSS_20241108143915.txt",
          "dataType": "CDSS",
          "status": "1",
          "createTime": "2024-11-08 14:39:15",
          "operator": ""
        }
      ],
      "total": 3850,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 385
    }
  })))
})

// 基础数据

app.post('/dataParseAndUpload/dataDisPlay/basicDataPage', (req, res) => {
  var data = req.body;
  let body = JSON.parse(CryptoEnc.decryptCbc(data.cs));
  let dataType = body.dataType;
  let records = []
  if (dataType == 'RYJZ') { //人员定位
    records = [
      {
        "id": "735f0eaf43b3467b8350fe371e6e212c",
        "stationCode": "111110035000081",
        "stationName": "四中段",
        "x": "1538",
        "y": "1496",
        "z": "0",
        "addressDesc": "四中段",
        "isUpload": "0"
      },
      {
        "id": "9871031a855a4579b38348bab8e37eb5",
        "stationCode": "111110034000078",
        "stationName": "平硐",
        "x": "5387",
        "y": "2321",
        "z": "0",
        "addressDesc": "平硐",
        "isUpload": "1"
      },
      {
        "id": "cdef7c8bc1894c0d8487eb7694ace9e0",
        "stationCode": "111110033000080",
        "stationName": "井口",
        "x": "8794",
        "y": "769",
        "z": "0",
        "addressDesc": "井口",
        "isUpload": "0"
      },
      {
        "id": "1359670adb3247c285a7fc2cc020313c",
        "stationCode": "111110032000075",
        "stationName": "三中段",
        "x": "2570",
        "y": "1743",
        "z": "0",
        "addressDesc": "三中段",
        "isUpload": "0"
      },
      {
        "id": "fa92675c94964138919b2b86125f11d1",
        "stationCode": "111110031000077",
        "stationName": "二中段",
        "x": "3647",
        "y": "2163",
        "z": "0",
        "addressDesc": "二中段",
        "isUpload": "0"
      },
      {
        "id": "dd4933148b8643b680ed0b98b9c57a5a",
        "stationCode": "111110030000079",
        "stationName": "一中段",
        "x": "4741",
        "y": "2308",
        "z": "0",
        "addressDesc": "一中段",
        "isUpload": "0"
      }
    ]
  } else if (dataType === 'CDDY') { //安全检测
    records = [
      {
        "id": "19b5208816474564b32d8210fe7d7204",
        "pointCode": "1111101DT400100002",
        "sysCode": "01",
        "staCode": "1111100002",
        "sensorType": "4001",
        "pointType": "DT",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "4中段",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-10-27 09:35:43",
        "isUpload": "0",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "724d633e7b914b32a81a82ed2b18840d",
        "pointCode": "1111101DT400100001",
        "sysCode": "01",
        "staCode": "1111100001",
        "sensorType": "4001",
        "pointType": "DT",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "地面机房",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-08-23 07:57:20",
        "isUpload": "0",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "a2ddd89b607e4036897e049e48402e9a",
        "pointCode": "1111101DT400100004",
        "sysCode": "01",
        "staCode": "1111100004",
        "sensorType": "4001",
        "pointType": "DT",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "2中段",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-08-23 07:57:20",
        "isUpload": "0",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "f319ef4400f544488ccedb38b9b61f47",
        "pointCode": "1111101DT400100005",
        "sysCode": "01",
        "staCode": "1111100005",
        "sensorType": "4001",
        "pointType": "DT",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "1中段",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-07-01 00:58:38",
        "isUpload": "1",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "9c61aeb5c1c443e18abfcd98ed5ba80d",
        "pointCode": "1111101DT400100003",
        "sysCode": "01",
        "staCode": "1111100003",
        "sensorType": "4001",
        "pointType": "DT",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "3中段",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-03-06 10:31:42",
        "isUpload": "0",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "0e804fa886bb4290b4058fe5fa1c3f20",
        "pointCode": "1111101MN0002004A02",
        "sysCode": "01",
        "staCode": "1111100004",
        "sensorType": "0002",
        "pointType": "MN",
        "pointUnit": "m/s",
        "alarmMax": "10",
        "removeAlarmMax": "9",
        "alarmMin": "0",
        "removeAlarmMin": "0.1",
        "outageMax": "0",
        "replyMax": "0",
        "outageMin": "0",
        "replyMin": "0",
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "总回风风速",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-03-05 13:55:21",
        "isUpload": "0",
        "lrange": "0",
        "hrange": "15"
      },
      {
        "id": "6ce98e2b9b50477b97c57a78fff53991",
        "pointCode": "1111101KG1004004D03",
        "sysCode": "01",
        "staCode": "1111100004",
        "sensorType": "1004",
        "pointType": "KG",
        "pointUnit": null,
        "alarmMax": null,
        "removeAlarmMax": null,
        "alarmMin": null,
        "removeAlarmMin": null,
        "outageMax": null,
        "replyMax": null,
        "outageMin": null,
        "replyMin": null,
        "cddyStart": "开",
        "cddyEnd": "关",
        "sensorPosition": "后山风机开停",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2024-03-05 13:51:23",
        "isUpload": "0",
        "lrange": null,
        "hrange": null
      },
      {
        "id": "65fda8086daa4b068b698269bd95b474",
        "pointCode": "1111101MN0002004A11",
        "sysCode": "01",
        "staCode": "1111100004",
        "sensorType": "0002",
        "pointType": "MN",
        "pointUnit": "m/s",
        "alarmMax": "10",
        "removeAlarmMax": "9",
        "alarmMin": "0",
        "removeAlarmMin": "0.1",
        "outageMax": "0",
        "replyMax": "0",
        "outageMin": "0",
        "replyMin": "0",
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "2中段风速",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2023-07-23 18:27:38",
        "isUpload": "0",
        "lrange": "0",
        "hrange": "15"
      },
      {
        "id": "69c0bd5e38dc4ed2840449db92df124e",
        "pointCode": "1111101MN0003003A03",
        "sysCode": "01",
        "staCode": "1111100003",
        "sensorType": "0003",
        "pointType": "MN",
        "pointUnit": "℃",
        "alarmMax": "0",
        "removeAlarmMax": "0",
        "alarmMin": "0",
        "removeAlarmMin": "0",
        "outageMax": "0",
        "replyMax": "0",
        "outageMin": "0",
        "replyMin": "0",
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "3中段温度",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2023-07-23 18:11:00",
        "isUpload": "0",
        "lrange": "-5",
        "hrange": "100"
      },
      {
        "id": "5dfa72a4778f49e29393363c0a7ea083",
        "pointCode": "1111101MN0013005A13",
        "sysCode": "01",
        "staCode": "1111100005",
        "sensorType": "0013",
        "pointType": "MN",
        "pointUnit": "%",
        "alarmMax": "1",
        "removeAlarmMax": "0.9",
        "alarmMin": "0",
        "removeAlarmMin": "0",
        "outageMax": "0",
        "replyMax": "0",
        "outageMin": "0",
        "replyMin": "0",
        "cddyStart": null,
        "cddyEnd": null,
        "sensorPosition": "1中段二氧化碳",
        "x": null,
        "y": null,
        "z": null,
        "sensorAssociation": null,
        "dataTime": "2023-07-22 15:47:55",
        "isUpload": "0",
        "lrange": "0",
        "hrange": "5"
      }
    ]
  }
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": null,
    "data": {
      records,
      "total": 6,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })))
})

// 人员定位-实时数据
app.post('/dataParseAndUpload/dataDisPlay/realDataPage', (req, res) => {
  var data = req.body;
  let body = JSON.parse(CryptoEnc.decryptCbc(data.cs));
  console.log('body', body)
  let dataType = body.dataType;
  console.log('dataType', dataType)
  let records = []
  if (dataType == 'JZSS') { //人员定位-实时数据
    records = [
      {
        "id": "1e390d7efbf04f3f80869f006e74f939",
        "stationCode": "111110032000075",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "三中段"
      },
      {
        "id": "1c313bede7d449af9008b23448be96fc",
        "stationCode": "111110031000077",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "二中段"
      },
      {
        "id": "d3a84b75380944d79c0d1b3c1ea28b7c",
        "stationCode": "111110034000078",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "平硐"
      },
      {
        "id": "61cfc59c93a149199efc359cd9380ea1",
        "stationCode": "111110030000079",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "一中段"
      },
      {
        "id": "03fa3751582c496288223aa900dcd80d",
        "stationCode": "111110033000080",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "井口"
      },
      {
        "id": "bb581b17eedd424694e6c9415678791f",
        "stationCode": "111110035000081",
        "stationRunStatus": "0",
        "stationPowerStatus": "1",
        "dataTime": "2024-10-25 18:49:51",
        "stationName": "四中段"
      }
    ]
  } else if (dataType === 'CDSS') { //安全检测-实时数据
    records = [
      {
        "id": "044035cc9c4844bc9dc7d6c9bf109cbf",
        "pointCode": "1111101MN0002001A01",
        "sensorTypeName": "风速",
        "sensorPosition": "主井通道",
        "pointValue": "0.11",
        "pointUnit": "m/s",
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "74faca4a2aa1442f896457bcf752cf3a",
        "pointCode": "1111101KG1004001D02",
        "sensorTypeName": "设备开停",
        "sensorPosition": "空压机房一号空压机",
        "pointValue": "2",
        "pointUnit": null,
        "pointStatus": "128",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "d23f2de9de784cfd85b597abd82d3258",
        "pointCode": "1111101KG1004001D03",
        "sensorTypeName": "设备开停",
        "sensorPosition": "空压机房二号空压机",
        "pointValue": "0",
        "pointUnit": null,
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "6af6f2ada6044bf38f9a847b7538eb56",
        "pointCode": "1111101MN0009001A05",
        "sensorTypeName": "硫化氢",
        "sensorPosition": "主井通道",
        "pointValue": "0.00",
        "pointUnit": "ppm",
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "55c525213c774d788661f73732581ddc",
        "pointCode": "1111101MN0007002A01",
        "sensorTypeName": "水池水位",
        "sensorPosition": "5中段水仓",
        "pointValue": "2.86",
        "pointUnit": "m",
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "e6227f9ea5a24fc29c384dc56e7a3fd9",
        "pointCode": "1111101KG1004002D02",
        "sensorTypeName": "设备开停",
        "sensorPosition": "5中段水仓1#号水泵开停",
        "pointValue": "1",
        "pointUnit": null,
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "efbad6c08c344e9b9cb673a63711b305",
        "pointCode": "1111101KG1004002D03",
        "sensorTypeName": "设备开停",
        "sensorPosition": "5中段水仓2#号水泵开停",
        "pointValue": "0",
        "pointUnit": null,
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "a90ad2f7967c4165920e77652044bb00",
        "pointCode": "1111101KG1004002D04",
        "sensorTypeName": "设备开停",
        "sensorPosition": "5中段水仓3#号水泵开停",
        "pointValue": "0",
        "pointUnit": null,
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "348aff30c6b94295af993de712d272c9",
        "pointCode": "1111101MN0013002A09",
        "sensorTypeName": "二氧化碳",
        "sensorPosition": "4中段二氧化碳",
        "pointValue": "0.05",
        "pointUnit": "%",
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      },
      {
        "id": "06b56b5e4d71467986ef0152db655d8d",
        "pointCode": "1111101MN0002002A10",
        "sensorTypeName": "风速",
        "sensorPosition": "4中段风速",
        "pointValue": "0.15",
        "pointUnit": "m/s",
        "pointStatus": "0",
        "dataTime": "2024-10-31 18:16:38"
      }
    ]
  }
  res.json(CryptoEnc.encryptCbc(JSON.stringify({
    "code": 200,
    "msg": null,
    "data": {
      records,
      "total": 6,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })))
})

// 查询场景投入配置
app.post('/ai/aiSceneInputConfiguration/selectConfigurationBaseInfo', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "dbe042088de947c693757565d4f5b4ab",
          "device": "主平硐皮带",
          "resource": "主平硐皮带中部",
          "type": "异物",
          "inputTime": null,
          "outputTime": null,
          "status": "0",
          "createTime": "2024-11-11 11:22:28",
          "updateTime": null,
          "operator": "admin"
        },
        {
          "id": "9fa74457520d4b5a8200677bb9090e97",
          "device": "块煤皮带",
          "resource": "地面煤仓上口",
          "type": "火焰",
          "inputTime": "2024-09-24 13:42:11",
          "outputTime": "2024-09-25 12:29:43",
          "status": "0",
          "createTime": "2024-09-24 13:41:51",
          "updateTime": "2024-09-24 13:42:26",
          "operator": ""
        },
        {
          "id": "1dad9aebda304e2dbee0ba0f084149d1",
          "device": "地面上仓皮带",
          "resource": "地面走廊皮带机头",
          "type": "抽烟",
          "inputTime": "2024-09-24 14:44:18",
          "outputTime": "2024-09-25 12:29:45",
          "status": "0",
          "createTime": "2024-09-24 11:24:10",
          "updateTime": null,
          "operator": ""
        },
        {
          "id": "5014173c34424ace9f2b108416d4f233",
          "device": "地面上仓皮带",
          "resource": "地面走廊皮带机头",
          "type": "行人闯入",
          "inputTime": "2024-09-24 15:15:18",
          "outputTime": "2024-09-25 12:29:47",
          "status": "0",
          "createTime": "2024-09-23 15:58:51",
          "updateTime": "2024-09-24 15:00:15",
          "operator": ""
        },
        {
          "id": "c8eb19dfef2e436da5e1b70df269eb33",
          "device": "地面上仓皮带",
          "resource": "地面走廊皮带机头",
          "type": "火焰",
          "inputTime": "2024-09-24 09:54:57",
          "outputTime": "2024-09-24 15:43:38",
          "status": "0",
          "createTime": "2024-09-23 15:58:41",
          "updateTime": "2024-09-24 15:00:03",
          "operator": ""
        },
        {
          "id": "8ca501116c224e68a1b45df2884a79e0",
          "device": "振动筛",
          "resource": "地面煤仓振动筛",
          "type": "安全帽",
          "inputTime": "2024-09-24 15:45:39",
          "outputTime": "2024-09-24 15:45:43",
          "status": "0",
          "createTime": "2024-09-23 15:58:20",
          "updateTime": null,
          "operator": ""
        },
        {
          "id": "5785fc4516244e4783cb52d48e82f946",
          "device": "振动筛",
          "resource": "地面煤仓振动筛",
          "type": "行人闯入",
          "inputTime": "2024-09-24 15:43:34",
          "outputTime": "2024-09-25 12:29:50",
          "status": "0",
          "createTime": "2024-09-23 15:57:43",
          "updateTime": "2024-09-24 13:41:02",
          "operator": ""
        }
      ],
      "total": 7,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})
// AI报警联动列表-获取设备列表
app.get('/ai/aiSceneInputConfiguration/getDeviceList', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "id": "1001",
        "deviceName": "振动筛"
      },
      {
        "id": "1002",
        "deviceName": "地面上仓皮带"
      },
      {
        "id": "1004",
        "deviceName": "主平硐皮带"
      },
      {
        "id": "1005",
        "deviceName": "井下上仓皮带"
      },
      {
        "id": "1006",
        "deviceName": "运输上山皮带"
      },
      {
        "id": "1007",
        "deviceName": "沫煤皮带"
      },
      {
        "id": "1003",
        "deviceName": "块煤皮带"
      },
      {
        "id": "1008",
        "deviceName": "603皮带运顺"
      },
      {
        "id": "1009",
        "deviceName": "11B603运顺皮带"
      }
    ]
  })
})

app.get('/ai/alarmInfo/getEventTypeList', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      "烟雾报警",
      "安全",
      "传送带跑偏识别",
      "传送带异物识别",
      "火焰报警",
      "行人闯入",
      "运输上山50米大块煤",
      "抽烟",
      "传送带载人、跨越识别",
      "上仓斜巷150米大块煤"
    ]
  })
})

app.post('/ai/alarmInfo/list', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "abd4d886a18d11efa31f0242ac140011",
          "createTime": "2024-11-13 15:10:17",
          "createUser": null,
          "updateTime": null,
          "updateUser": null,
          "alarmName": "主平硐皮带机头-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "未确认",
          "alarmDescription": "主平硐皮带机头发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113150531_450262_109_25_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "acdaf5e0a18c11ef8d9c0242ac140011",
          "createTime": "2024-11-13 15:03:10",
          "createUser": null,
          "updateTime": null,
          "updateUser": null,
          "alarmName": "运输上山900米-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "未确认",
          "alarmDescription": "运输上山900米发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113145823_634129_109_91_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "5e2bbe5aa18911ef8a810242ac140011",
          "createTime": "2024-11-13 14:39:29",
          "createUser": null,
          "updateTime": null,
          "updateUser": null,
          "alarmName": "地面走廊皮带中部-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "未确认",
          "alarmDescription": "地面走廊皮带中部发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113143443_249954_109_29_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "de82535ea18711efb3c50242ac140011",
          "createTime": "2024-11-13 14:28:45",
          "createUser": null,
          "updateTime": null,
          "updateUser": null,
          "alarmName": "主平硐皮带机头-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "未确认",
          "alarmDescription": "主平硐皮带机头发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113142359_470636_109_25_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "00e3a450a11c11ef82e70242ac140011",
          "createTime": "2024-11-13 01:36:38",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "地面走廊皮带中部-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "地面走廊皮带中部发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113013151_514973_109_29_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "bd88505ea11911ef82e70242ac140011",
          "createTime": "2024-11-13 01:20:26",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "地面走廊皮带机头-行人闯入",
          "eventType": "行人闯入",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "地面走廊皮带机头发生行人闯入告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113011539_451624_4_30_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "05baf0a4a11811ef9df60242ac140011",
          "createTime": "2024-11-13 01:08:08",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "地面走廊皮带中部-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "地面走廊皮带中部发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113010321_707901_109_29_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "777b89d6a11511ef91de0242ac140011",
          "createTime": "2024-11-13 00:49:51",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "地面走廊皮带中部-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "地面走廊皮带中部发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113004503_985302_109_29_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "cf331bc0a11111ef840e0242ac140011",
          "createTime": "2024-11-13 00:23:40",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "主平硐皮带机头-传送带异物识别",
          "eventType": "传送带异物识别",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "主平硐皮带机头发生传送带异物识别告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113001853_95536_109_25_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        },
        {
          "id": "29440ecca11111ef94990242ac140011",
          "createTime": "2024-11-13 00:19:01",
          "createUser": null,
          "updateTime": "2024-11-13 04:16:14",
          "updateUser": null,
          "alarmName": "上仓皮带机头-行人闯入",
          "eventType": "行人闯入",
          "alarmType": "实时告警",
          "alarmLevel": "3",
          "alarmStatus": "已确认",
          "alarmDescription": "上仓皮带机头发生行人闯入告警",
          "alarmImages": "http://172.17.10.5:8081/files/picture/20241113/20241113001414_729799_4_117_alarm.jpg",
          "alarmVideo": null,
          "confirmReason": null,
          "dateTime": "2024-11-13",
          "sceneInput": null
        }
      ],
      "total": 1044,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 105
    }
  })
})

app.get('/ai/aiSceneInputConfiguration/getBingingRelationshipForDeviceAndEventResource', (req, res) => {
  res.json({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "运输上山600米": "运输上山皮带",
      "IPCamera 05": "井下上仓皮带",
      "IPCamera 04": "井下上仓皮带",
      "上仓皮带机头": "井下上仓皮带",
      "11B603运顺皮带机尾": "11B603运顺皮带",
      "地面走廊皮带中部": "地面上仓皮带",
      "主平硐皮带机尾": "主平硐皮带",
      "运输上山三号风门": "运输上山皮带",
      "运输上山七号风门": "运输上山皮带",
      "皮带中部": "主平硐皮带",
      "IPCamera 03": "地面上仓皮带",
      "运输上山400米": "运输上山皮带",
      "地面走廊皮带机尾": "地面上仓皮带",
      "运输上山250米": "运输上山皮带",
      "运输上山中部驱动": "运输上山皮带",
      "主平硐皮带机头": "主平硐皮带",
      "主平硐一号风门": "主平硐皮带",
      "地面煤仓振动筛": "振动筛",
      "地面走廊皮带机头": "地面上仓皮带",
      "主平硐皮带中部": "主平硐皮带",
      "地面走廊皮带机头后方": "地面上仓皮带",
      "上仓斜巷150米": "井下上仓皮带",
      "运输上山900米": "运输上山皮带",
      "运输上山510米": "运输上山皮带",
      "运输上山700米": "运输上山皮带",
      "运输上山50米": "运输上山皮带",
      "运输上山1000米": "运输上山皮带",
      "运输上山机尾1050米": "运输上山皮带",
      "运输上山五号风门": "运输上山皮带",
      "运输上山140米": "运输上山皮带",
      "中部驱动机尾": "运输上山皮带",
      "上仓皮带机尾": "井下上仓皮带",
      "603皮带运顺机头": "603皮带运顺",
      "地面煤仓上口": "块煤皮带"
    }
  })
})

app.get('/ai/aiSceneInputConfiguration/getResourceListByDeviceId', (req, res) => {
  res.json({
    "code": 200,
    "msg": "查询成功！",
    "data": [
      {
        "id": "1001",
        "resource": "地面煤仓振动筛",
        "deviceId": "1001"
      }
    ]
  })
})

app.get('/ai/aiSceneInputConfiguration/getTypeListByResourceId', (req, res) => {
  res.json({
    "code": 200,
    "msg": "查询成功！",
    "data": [
      {
        "id": "1024",
        "type": "抽烟",
        "resourceId": "1007"
      },
      {
        "id": "1025",
        "type": "烟雾",
        "resourceId": "1007"
      },
      {
        "id": "1026",
        "type": "火焰",
        "resourceId": "1007"
      },
      {
        "id": "1027",
        "type": "安全帽",
        "resourceId": "1007"
      },
      {
        "id": "1028",
        "type": "异物",
        "resourceId": "1007"
      },
      {
        "id": "1029",
        "type": "传送带载人、跨越",
        "resourceId": "1007"
      }
    ]
  })
})

app.get('/video_codes', (req, res) => {
  let mockUrl = './mock/camera1.json'
  fs.readFile(mockUrl, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading file');
      return;
    }

    let regionIndexCode = '57bf8e92d82a41cb8c27633cb6d8c1f6'
    let regions = JSON.parse(data).data.list.filter(item => item.regionIndexCode === regionIndexCode)
    res.status(200).send({
      "code": "0",
      "msg": "success",
      "data": {
        "total": 471,
        "pageNo": 1,
        "pageSize": 1000,
        "list": regions
      }
    });
  });
})


app.get('/coal/wireData/page', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "1f0761eff686ca0d8a083c49304f1b58",
          "name": "矿用钢绳芯输送带无损检测系统报告_202412051717.pdf",
          "fileName": "202412051717.pdf",
          "url": "http://10.10.45.90/report/202412051717.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-12-05 17:17:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "687de2e85f5e93973c073045e99fb1bb",
          "name": "矿用钢绳芯输送带无损检测系统报告_202406291401.pdf",
          "fileName": "202406291401.pdf",
          "url": "http://10.10.45.90/report/202406291401.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-06-29 14:01:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "038e9e2bdf6ca6305d5c2b520f9735e2",
          "name": "矿用钢绳芯输送带无损检测系统报告_202405231732.pdf",
          "fileName": "202405231732.pdf",
          "url": "http://10.10.45.90/report/202405231732.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-05-23 17:32:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "78d1da8332e8ce593a4c76b6d13fcae9",
          "name": "矿用钢绳芯输送带无损检测系统报告_202404160929.pdf",
          "fileName": "202404160929.pdf",
          "url": "http://10.10.45.90/report/202404160929.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-04-16 09:29:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "81adc057d5013352f6aee8797f374100",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403311140.pdf",
          "fileName": "202403311140.pdf",
          "url": "http://10.10.45.90/report/202403311140.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-31 11:40:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "659ec2fd20dc015f0b270ffdc692c4b0",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403311111.pdf",
          "fileName": "202403311111.pdf",
          "url": "http://10.10.45.90/report/202403311111.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-31 11:11:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "6e03001dec41249cf421602892186728",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403311044.pdf",
          "fileName": "202403311044.pdf",
          "url": "http://10.10.45.90/report/202403311044.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-31 10:44:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "bcf32adf6b8cc1e2c7b8bdba508707bd",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403270255.pdf",
          "fileName": "202403270255.pdf",
          "url": "http://10.10.45.90/report/202403270255.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-27 02:55:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "d21be96842e9d02dff77d8fb985731a4",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403270237.pdf",
          "fileName": "202403270237.pdf",
          "url": "http://10.10.45.90/report/202403270237.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-27 02:37:00",
          "synTime": "2024-12-06 12:14:35"
        },
        {
          "id": "96a8c90854118438be10232eaa8625b6",
          "name": "矿用钢绳芯输送带无损检测系统报告_202403260353.pdf",
          "fileName": "202403260353.pdf",
          "url": "http://10.10.45.90/report/202403260353.pdf",
          "beltName": "东沟煤矿运输上山皮带",
          "dataTime": "2024-03-26 03:53:00",
          "synTime": "2024-12-06 12:14:35"
        }
      ],
      "total": 100,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})

app.get('/system/menu/getRouters', (req, res) => {
  // res.json({
  //   "msg": "操作成功",
  //   "code": 200,
  //   "data": [
  //     {
  //       path: '/index',
  //       name: 'index',
  //       component: "Layout",
  //       meta: { title: '首页' },
  //       redirect: '/index',
  //       children: [
  //         {
  //           name: 'index',
  //           path: '/index',
  //           meta: { title: '首页', normal: true },
  //           component: "home/index"
  //         },
  //       ]
  //     },
  //     {
  //       path: '/ws',
  //       name: 'ws',
  //       component: "Layout",
  //       meta: { title: '瓦斯监测' },
  //       redirect: '/ws/wszl',
  //       children: [
  //         {
  //           name: 'wszl',
  //           path: 'wszl',
  //           meta: { title: '总览', normal: true },
  //           component: "ws/index"
  //         },
  //         {
  //           name: 'wsSsjlb',
  //           path: 'wsSsjlb',
  //           meta: { title: '实时数据列表', normal: true },
  //           component: "ws/realTimeData"
  //         },
  //         {
  //           name: 'wsLssjlb',
  //           path: 'wsLssjlb',
  //           meta: { title: '历史数据列表', normal: true },
  //           component: "ws/historyData"
  //         },
  //         {
  //           name: "wsSsqx",
  //           path: "wsSsqx",
  //           meta: { title: "实时曲线", normal: true },
  //           component: "ws/realTimeCurve",
  //         },
  //         {
  //           name: "wsLsqx",
  //           path: "wsLsqx",
  //           meta: { title: "历史曲线", normal: true },
  //           component: "ws/historyCurve",
  //         },
  //         {
  //           name: 'wsYjld',
  //           path: 'wsYjld',
  //           meta: { title: '瓦斯超限应急联动', normal: false },
  //           component: "empty"
  //         },
  //       ]
  //     },
  //     {
  //       path: '/sw',
  //       name: 'sw',
  //       component: "Layout",
  //       meta: { title: '水文监测' },
  //       redirect: '/sw/swzl',
  //       children: [
  //         {
  //           name: 'swzl',
  //           path: 'swzl',
  //           meta: { title: '总览', normal: true },
  //           component: "sw/index"
  //         },
  //         {
  //           name: 'swSsjlb',
  //           path: 'swSsjlb',
  //           meta: { title: '实时数据列表', normal: true },
  //           component: "sw/realTimeData"
  //         },
  //         {
  //           name: 'swLssjlb',
  //           path: 'swLssjlb',
  //           meta: { title: '历史数据列表', normal: true },
  //           component: "sw/historyData"
  //         },
  //         {
  //           name: "swSsqx",
  //           path: "swSsqx",
  //           meta: { title: "实时曲线", normal: true },
  //           component: "sw/realTimeCurve",
  //         },
  //         {
  //           name: "swLsqx",
  //           path: "swLsqx",
  //           meta: { title: "历史曲线", normal: true },
  //           component: "sw/historyCurve",
  //         },
  //         {
  //           name: 'swfzsz',
  //           path: 'swfzsz',
  //           meta: { title: '阈值设置', normal: true },
  //           component: "sw/thresholdSetting"
  //         },
  //         // {
  //         //   name: 'tfs',
  //         //   path: 'tfs',
  //         //   meta: { title: '探放水管理' },
  //         //   redirect: '/sw/tfs/zksj',
  //         //   children: [
  //         //     {
  //         //       name: 'zksj',
  //         //       path: 'zksj',
  //         //       meta: { title: '钻孔设计', normal: true },
  //         //       component: "sw/zksj"
  //         //     },
  //         //     {
  //         //       name: "dzhs",
  //         //       path: "dzhs",
  //         //       meta: { title: "打钻核实",  normal: true },
  //         //       component: "sw/dzhs"
  //         //     },
  //         //     {
  //         //       name: "dzsh",
  //         //       path: "dzsh",
  //         //       meta: { title: "打钻审核",  normal: true },
  //         //       component: "sw/dzsh"
  //         //     },
  //         //     {
  //         //       name: "sjbb",
  //         //       path: "sjbb",
  //         //       meta: { title: "数据报表",  normal: true },
  //         //       component: "sw/dataReport"
  //         //     }
  //         //   ]
  //         // },
  //       ]
  //     },
  //     {
  //       path: '/hz',
  //       name: 'hz',
  //       component: "Layout",
  //       meta: { title: '火灾监测' },
  //       redirect: '/hz/hzzl',
  //       children: [
  //         {
  //           name: 'hzzl',
  //           path: 'hzzl',
  //           meta: { title: '总览', normal: true },
  //           component: "hz/index"
  //         },
  //         {
  //           name: 'hzSsjlb',
  //           path: 'hzSsjlb',
  //           meta: { title: '实时数据列表', normal: true },
  //           component: "hz/realTimeData"
  //         },
  //         {
  //           name: 'hzLssjlb',
  //           path: 'hzLssjlb',
  //           meta: { title: '历史数据列表', normal: true },
  //           component: "hz/historyData"
  //         },
  //         {
  //           name: "hzSsqx",
  //           path: "hzSsqx",
  //           meta: { title: "实时曲线", normal: true },
  //           component: "hz/realTimeCurve",
  //         },
  //         {
  //           name: "hzLsqx",
  //           path: "hzLsqx",
  //           meta: { title: "历史曲线", normal: true },
  //           component: "hz/historyCurve",
  //         },
  //         {
  //           name: 'hzBjlb',
  //           path: 'hzBjlb',
  //           meta: { title: '报警列表', normal: true },
  //           component: "hz/alarmList"
  //         }
  //       ]
  //     },
  //     {
  //       path: '/fc',
  //       name: 'fc',
  //       component: "Layout",
  //       meta: { title: '粉尘' },
  //       redirect: '/fc/fczl',
  //       children: [
  //         {
  //           name: 'fczl',
  //           path: 'fczl',
  //           meta: { title: '总览', normal: true },
  //           component: "fc/index"
  //         },
  //         {
  //           name: 'fcSsjlb',
  //           path: 'fcSsjlb',
  //           meta: { title: '实时数据列表', normal: true },
  //           component: "fc/realTimeData"
  //         },
  //         {
  //           name: 'fcLssjlb',
  //           path: 'fcLssjlb',
  //           meta: { title: '历史数据列表', normal: true },
  //           component: "fc/historyData"
  //         },
  //         {
  //           name: "fcSsqx",
  //           path: "fcSsqx",
  //           meta: { title: "实时曲线", normal: true },
  //           component: "fc/realTimeCurve",
  //         },
  //         {
  //           name: "fcLsqx",
  //           path: "fcLsqx",
  //           meta: { title: "历史曲线", normal: true },
  //           component: "fc/historyCurve",
  //         },
  //         {
  //           name: 'fcBjlb',
  //           path: 'fcBjlb',
  //           meta: { title: '报警列表', normal: true },
  //           component: "fc/alarmList"
  //         }
  //       ]
  //     },
  //     {
  //       path: '/db',
  //       name: 'db',
  //       component: "Layout",
  //       meta: { title: '矿压监测' },
  //       redirect: '/db/dbzl',
  //       children: [
  //         {
  //           name: 'dbzl',
  //           path: 'dbzl',
  //           meta: { title: '总览', normal: true },
  //           component: "db/index"
  //         },
  //         {
  //           name: 'dbMgjc',
  //           path: 'dbMgjc',
  //           meta: { title: '锚杆阻力', normal: true },
  //           component: "db/mgjc"
  //         },
  //         {
  //           name: 'dbLczxjc',
  //           path: 'dbLczxjc',
  //           meta: { title: '顶板离层', normal: true },
  //           component: "db/lczxjc"
  //         }
  //       ]
  //     },
  //     {
  //       path: '/zhfz',
  //       name: 'zhfz',
  //       component: "Layout",
  //       meta: { title: '灾害防治' },
  //       redirect: '/zhfz/zhfzZl',
  //       children: [
  //         {
  //           name: 'zhfzZl',
  //           path: 'zhfzZl',
  //           meta: { title: '总览', normal: true },
  //           component: "zhfz/index"
  //         },
  //         {
  //           name: 'zhfzFzsz',
  //           path: 'zhfzFzsz',
  //           meta: { title: '阈值设置', normal: true },
  //           component: "zhfz/yzsz"
  //         }
  //       ]
  //     },
  //     {
  //       path: '/emergency',
  //       name: 'Emergency',
  //       component: "Layout",
  //       meta: { title: '应急管理' },
  //       redirect: '/emergency/manage',
  //       children: [
  //         {
  //           name: 'EmergencyManage',
  //           path: 'manage',
  //           meta: { title: '应急报警', normal: true },
  //           component: "emergency/manage"
  //         },
  //         {
  //           name: 'EmergencyAccept',
  //           path: 'accept',
  //           meta: { title: '执行反馈', normal: true },
  //           component: "emergency/accept"
  //         },
  //         {
  //           name: 'EmergencyMaterialData',
  //           path: 'material_data',
  //           meta: { title: '物资管理', normal: true },
  //           component: "emergency/materialData"
  //         },
  //         {
  //           name: 'EmergencyMaterialStore',
  //           path: 'material_store',
  //           meta: { title: '物资使用记录', normal: true },
  //           component: "emergency/materialStore"
  //         }
  //       ]
  //     },
  //     {
  //       path: '/accident',
  //       name: 'AccidentRescue',
  //       component: "Layout",
  //       meta: { title: '应急救援' },
  //       redirect: '/person',
  //       children: [
  //         {
  //           name: 'AccidentPerson',
  //           path: 'person',
  //           meta: { title: '应急救援人员', normal: true },
  //           component: "accident/person"
  //         },
  //         {
  //           name: 'AccidentPlan',
  //           path: 'plan',
  //           meta: { title: '处置方案', normal: true },
  //           component: "accident/plan"
  //         }
  //       ]
  //     }
  //   ]
  //   // [
  //   //   {
  //   //     path: "/home",
  //   //     name: "Home",
  //   //     meta: {
  //   //       title: "图表",
  //   //       icon: `Setting`,
  //   //     },
  //   //     component:"home/charts.vue"
  //   //   },
  //   //   {
  //   //     path: "/system",
  //   //     name: "System",
  //   //     meta: {
  //   //       title: "系统设置",
  //   //       icon: `Setting`,
  //   //     },
  //   //     children: [
  //   //       {
  //   //         path: "/system/user",
  //   //         name: "SystemUser",
  //   //         component: "system/index.vue",
  //   //         meta: {
  //   //           title: "用户管理"
  //   //         },
  //   //         hidden: false, //是否在菜单中隐藏
  //   //       },
  //   //       {
  //   //         path: "/system/dict",
  //   //         name: "SystemDict",
  //   //         component: "system/dict.vue",
  //   //         meta: {
  //   //           title: "数据字典",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/system/factor",
  //   //         name: "SystemFactor",
  //   //         component: "system/factor.vue",
  //   //         meta: {
  //   //           title: "排放因子",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/system/role",
  //   //         name: "SystemRole",
  //   //         component: "system/role.vue",
  //   //         meta: {
  //   //           title: "角色管理",
  //   //         },
  //   //       },
  //   //     ]
  //   //   },
  //   //   {
  //   //     path: "/device",
  //   //     name: "Device",
  //   //     meta: {
  //   //       title: "设备管理",
  //   //       icon: `Box`,
  //   //     },
  //   //     children: [
  //   //       {
  //   //         path: "/device/records",
  //   //         name: "Records",
  //   //         component: "device/records/index.vue",
  //   //         meta: {
  //   //           title: "设备档案",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/device/factor",
  //   //         name: "DeviceFactor",
  //   //         component: "device/factor/index.vue",
  //   //         meta: {
  //   //           title: "因子设置",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/device/verify",
  //   //         name: "DeviceVerify",
  //   //         component: "device/verify/index.vue",
  //   //         meta: {
  //   //           title: "校验记录",
  //   //         },
  //   //       }
  //   //     ]
  //   //   },
  //   //   {
  //   //     path: "/monitor",
  //   //     name: "Monitor",
  //   //     meta: {
  //   //       title: "监测数据",
  //   //       icon: `Monitor`,
  //   //     },
  //   //     children: [
  //   //       {
  //   //         path: "/monitor/realdata",
  //   //         name: "MonitorRealdata",
  //   //         component: "monitor/realdata/index.vue",
  //   //         meta: {
  //   //           title: "实时数据",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/monitor/minutedata",
  //   //         name: "MonitorMinutedata",
  //   //         component: "monitor/minutedata/index.vue",
  //   //         meta: {
  //   //           title: "分钟数据",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/monitor/hourdata",
  //   //         name: "MonitorHourdata",
  //   //         component: "monitor/hourdata/index.vue",
  //   //         meta: {
  //   //           title: "小时数据",
  //   //         },
  //   //       },
  //   //       {
  //   //         path: "/monitor/daydata",
  //   //         name: "MonitorDaydata",
  //   //         component: "monitor/daydata/index.vue",
  //   //         meta: {
  //   //           title: "日数据",
  //   //         },
  //   //       }
  //   //     ]
  //   //   },
  //   //   {
  //   //     path: "/warning",
  //   //     name: "Warning",
  //   //     meta: {
  //   //       title: "预警管理",
  //   //       icon: `Stopwatch`,
  //   //     },
  //   //     children: [
  //   //       {
  //   //         path: "/warning/overproof",
  //   //         name: "WarningOverproof",
  //   //         component: "warning/overproof/index.vue",
  //   //         meta: {
  //   //           title: "超标超限",
  //   //         },
  //   //       }
  //   //     ]
  //   //   },
  //   //   {
  //   //     path: "/document",
  //   //     name: "Document",
  //   //     meta: {
  //   //       title: "文档管理",
  //   //       icon: `Document`,
  //   //     },
  //   //     hidden:true,
  //   //     children: [
  //   //       {
  //   //         path: "/document/file",
  //   //         name: "DocumentFile",
  //   //         component: "document/file/index.vue",
  //   //         meta: {
  //   //           title: "文件档案",
  //   //         },
  //   //       }
  //   //     ]
  //   //   },
  //   //   {
  //   //     path: "/report",
  //   //     name: "Report",
  //   //     meta: {
  //   //       title: "报表管理",
  //   //       icon: `DataAnalysis`,
  //   //     },
  //   //     children: [
  //   //       {
  //   //         path: "/report/daydata",
  //   //         name: "ReportDaydata",
  //   //         component: "report/daydata/index.vue",
  //   //         meta: {
  //   //           title: "日报表",
  //   //         },
  //   //         hidden:true
  //   //       },
  //   //       {
  //   //         path: "/report/monthdata",
  //   //         name: "ReportMonthdata",
  //   //         component: "report/monthdata/index.vue",
  //   //         meta: {
  //   //           title: "月报表",
  //   //         },
  //   //         hidden:true
  //   //       },
  //   //       {
  //   //         path: "/report/yeardata",
  //   //         name: "ReportYeardata",
  //   //         component: "report/yeardata/index.vue",
  //   //         meta: {
  //   //           title: "年报表",
  //   //         },
  //   //       }
  //   //     ]
  //   //   },


  //   //   // {
  //   //   //   path: "/log",
  //   //   //   name: "Log",
  //   //   //   component: "log/index.vue",
  //   //   //   meta: {
  //   //   //     title: "解析日志",
  //   //   //     icon: `Document`,
  //   //   //   },
  //   //   // },
  //   // ]
  //   // [
  //   // {
  //   //   "name": "/",
  //   //   "path": "//",
  //   //   "hidden": true,
  //   //   "redirect": "noRedirect",
  //   //   "component": ""Layout"",
  //   //   "alwaysShow": true,
  //   //   "meta": {
  //   //     "title": "安全风险管控",
  //   //     "icon": "example",
  //   //     "noCache": false,
  //   //     "link": null
  //   //   },
  //   //   "children": [
  //   //     {
  //   //       "name": "/welcome",
  //   //       "path": "/welcome",
  //   //       "hidden": true,
  //   //       "component": "/welcome",
  //   //       "meta": {
  //   //         "title": "安全生产管理首页",
  //   //         "icon": "#",
  //   //         "noCache": false,
  //   //         "link": null
  //   //       }
  //   //     },
  //   //     {
  //   //       "name": "EmergencyManage",
  //   //       "path": "EmergencyManage",
  //   //       "hidden": false,
  //   //       "redirect": "noRedirect",
  //   //       "component": "ParentView",
  //   //       "alwaysShow": true,
  //   //       "meta": {
  //   //         "title": "应急管理",
  //   //         "icon": "button",
  //   //         "noCache": false,
  //   //         "link": null
  //   //       },
  //   //       "children": [
  //   //         {
  //   //           "name": "/emergency/manage",
  //   //           "path": "/emergency/manage",
  //   //           "hidden": false,
  //   //           "component": "/EmergencyManage/Index",
  //   //           "meta": {
  //   //             "title": "应急报警",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/emergency/Accept",
  //   //           "path": "/emergency/Accept",
  //   //           "hidden": false,
  //   //           "component": "/EmergencyManage/emergencyAccept",
  //   //           "meta": {
  //   //             "title": "执行反馈",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/material/data",
  //   //           "path": "/material/data",
  //   //           "hidden": false,
  //   //           "component": "/EmergencyManage/MaterialData",
  //   //           "meta": {
  //   //             "title": "物资管理",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/material/store",
  //   //           "path": "/material/store",
  //   //           "hidden": false,
  //   //           "component": "/EmergencyManage/MaterialStore",
  //   //           "meta": {
  //   //             "title": "物资使用记录",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         }
  //   //       ]
  //   //     },
  //   //     {
  //   //       "name": "AccidentRescue",
  //   //       "path": "AccidentRescue",
  //   //       "hidden": false,
  //   //       "redirect": "noRedirect",
  //   //       "component": "ParentView",
  //   //       "alwaysShow": true,
  //   //       "meta": {
  //   //         "title": "应急救援",
  //   //         "icon": "log",
  //   //         "noCache": false,
  //   //         "link": null
  //   //       },
  //   //       "children": [
  //   //         {
  //   //           "name": "/person/manage",
  //   //           "path": "/person/manage",
  //   //           "hidden": false,
  //   //           "component": "/AccidentRescue/PersonManage",
  //   //           "meta": {
  //   //             "title": "应急救援人员",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/org/manage",
  //   //           "path": "/org/manage",
  //   //           "hidden": false,
  //   //           "component": "/AccidentRescue/OrgManage",
  //   //           "meta": {
  //   //             "title": "应急机构管理",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/kninsaid/person",
  //   //           "path": "/kninsaid/person",
  //   //           "hidden": false,
  //   //           "component": "/AccidentRescue/KnInsaidPerson",
  //   //           "meta": {
  //   //             "title": "应急救援队",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/shelter/manage",
  //   //           "path": "/shelter/manage",
  //   //           "hidden": false,
  //   //           "component": "/AccidentRescue/ShelterManage",
  //   //           "meta": {
  //   //             "title": "避难场所管理",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         },
  //   //         {
  //   //           "name": "/site/plan",
  //   //           "path": "/site/plan",
  //   //           "hidden": false,
  //   //           "component": "/AccidentRescue/SitePlan",
  //   //           "meta": {
  //   //             "title": "处置方案",
  //   //             "icon": "credit-card",
  //   //             "noCache": false,
  //   //             "link": null
  //   //           }
  //   //         }
  //   //       ]
  //   //     }
  //   //   ]
  //   // }
  //   // ]
  // })
  // res.setHeader('Transfer-Encoding', 'chunked');
  res.setHeader('Content-Type', 'application/json');
  res.json({
    msg: "操作成功",
    code: 200,
    data: [
      {
        path: '/index',
        name: 'index',
        component: "Layout",
        meta: { title: '首页' },
        redirect: '/index',
        children: [
          {
            name: 'index',
            path: '/index',
            meta: { title: '首页', normal: true },
            component: "home/index"
          },
        ]
      },
      {
        path: '/ws',
        name: 'ws',
        component: "Layout",
        meta: { title: '瓦斯监测' },
        redirect: '/ws/wszl',
        children: [
          {
            name: 'wszl',
            path: 'wszl',
            meta: { title: '总览', normal: true },
            component: "ws/index"
          },
          {
            name: 'wsSsjlb',
            path: 'wsSsjlb',
            meta: { title: '实时数据列表', normal: true },
            component: "ws/realTimeData"
          },
          {
            name: 'wsLssjlb',
            path: 'wsLssjlb',
            meta: { title: '历史数据列表', normal: true },
            component: "ws/historyData"
          },
          {
            name: "wsSsqx",
            path: "wsSsqx",
            meta: { title: "实时曲线", normal: true },
            component: "ws/realTimeCurve",
          },
          {
            name: "wsLsqx",
            path: "wsLsqx",
            meta: { title: "历史曲线", normal: true },
            component: "ws/historyCurve",
          },
          {
            name: 'wsYjld',
            path: 'wsYjld',
            meta: { title: '瓦斯超限应急联动', normal: false },
            component: "empty"
          },
        ]
      },
      {
        path: '/sw',
        name: 'sw',
        component: "Layout",
        meta: { title: '水文监测' },
        redirect: '/sw/swzl',
        children: [
          {
            name: 'swzl',
            path: 'swzl',
            meta: { title: '总览', normal: true },
            component: "sw/index"
          },
          {
            name: 'swSsjlb',
            path: 'swSsjlb',
            meta: { title: '实时数据列表', normal: true },
            component: "sw/realTimeData"
          },
          {
            name: 'swLssjlb',
            path: 'swLssjlb',
            meta: { title: '历史数据列表', normal: true },
            component: "sw/historyData"
          },
          {
            name: "swSsqx",
            path: "swSsqx",
            meta: { title: "实时曲线", normal: true },
            component: "sw/realTimeCurve",
          },
          {
            name: "swLsqx",
            path: "swLsqx",
            meta: { title: "历史曲线", normal: true },
            component: "sw/historyCurve",
          },
          {
            name: 'swfzsz',
            path: 'swfzsz',
            meta: { title: '阈值设置', normal: true },
            component: "sw/thresholdSetting"
          }
        ]
      },
      {
        path: '/hz',
        name: 'hz',
        component: "Layout",
        meta: { title: '火灾监测' },
        redirect: '/hz/hzzl',
        children: [
          {
            name: 'hzzl',
            path: 'hzzl',
            meta: { title: '总览', normal: true },
            component: "hz/index"
          },
          {
            name: 'hzSsjlb',
            path: 'hzSsjlb',
            meta: { title: '实时数据列表', normal: true },
            component: "hz/realTimeData"
          },
          {
            name: 'hzLssjlb',
            path: 'hzLssjlb',
            meta: { title: '历史数据列表', normal: true },
            component: "hz/historyData"
          },
          {
            name: "hzSsqx",
            path: "hzSsqx",
            meta: { title: "实时曲线", normal: true },
            component: "hz/realTimeCurve",
          },
          {
            name: "hzLsqx",
            path: "hzLsqx",
            meta: { title: "历史曲线", normal: true },
            component: "hz/historyCurve",
          },
          {
            name: 'hzBjlb',
            path: 'hzBjlb',
            meta: { title: '报警列表', normal: true },
            component: "hz/alarmList"
          }
        ]
      },
      {
        path: '/fc',
        name: 'fc',
        component: "Layout",
        meta: { title: '粉尘' },
        redirect: '/fc/fczl',
        children: [
          {
            name: 'fczl',
            path: 'fczl',
            meta: { title: '总览', normal: true },
            component: "fc/index"
          },
          {
            name: 'fcSsjlb',
            path: 'fcSsjlb',
            meta: { title: '实时数据列表', normal: true },
            component: "fc/realTimeData"
          },
          {
            name: 'fcLssjlb',
            path: 'fcLssjlb',
            meta: { title: '历史数据列表', normal: true },
            component: "fc/historyData"
          },
          {
            name: "fcSsqx",
            path: "fcSsqx",
            meta: { title: "实时曲线", normal: true },
            component: "fc/realTimeCurve",
          },
          {
            name: "fcLsqx",
            path: "fcLsqx",
            meta: { title: "历史曲线", normal: true },
            component: "fc/historyCurve",
          },
          {
            name: 'fcBjlb',
            path: 'fcBjlb',
            meta: { title: '报警列表', normal: true },
            component: "fc/alarmList"
          }
        ]
      },
      {
        path: '/db',
        name: 'db',
        component: "Layout",
        meta: { title: '矿压监测' },
        redirect: '/db/dbzl',
        children: [
          {
            name: 'dbzl',
            path: 'dbzl',
            meta: { title: '总览', normal: true },
            component: "db/index"
          },
          {
            name: 'dbMgjc',
            path: 'dbMgjc',
            meta: { title: '锚杆阻力', normal: true },
            component: "db/mgjc"
          },
          {
            name: 'dbLczxjc',
            path: 'dbLczxjc',
            meta: { title: '顶板离层', normal: true },
            component: "db/lczxjc"
          }
        ]
      },
      {
        path: '/zhfz',
        name: 'zhfz',
        component: "Layout",
        meta: { title: '灾害防治' },
        redirect: '/zhfz/zhfzZl',
        children: [
          {
            name: 'zhfzZl',
            path: 'zhfzZl',
            meta: { title: '总览', normal: true },
            component: "zhfz/index"
          },
          {
            name: 'zhfzFzsz',
            path: 'zhfzFzsz',
            meta: { title: '阈值设置', normal: true },
            component: "zhfz/yzsz"
          }
        ]
      },
      {
        path: '/emergency',
        name: 'Emergency',
        component: "Layout",
        meta: { title: '应急管理' },
        redirect: '/emergency/manage',
        children: [
          {
            name: 'EmergencyManage',
            path: 'manage',
            meta: { title: '应急报警', normal: true },
            component: "emergency/manage"
          },
          {
            name: 'EmergencyAccept',
            path: 'accept',
            meta: { title: '执行反馈', normal: true },
            component: "emergency/accept"
          },
          {
            name: 'EmergencyMaterialData',
            path: 'material_data',
            meta: { title: '物资管理', normal: true },
            component: "emergency/materialData"
          },
          {
            name: 'EmergencyMaterialStore',
            path: 'material_store',
            meta: { title: '物资使用记录', normal: true },
            component: "emergency/materialStore"
          }
        ]
      },
      {
        path: '/accident',
        name: 'AccidentRescue',
        component: "Layout",
        meta: { title: '应急救援' },
        redirect: '/person',
        children: [
          {
            name: 'AccidentPerson',
            path: 'person',
            meta: { title: '应急救援人员', normal: true },
            component: "accident/person"
          },
          {
            name: 'AccidentPlan',
            path: 'plan',
            meta: { title: '处置方案', normal: true },
            component: "accident/plan"
          }
        ]
      }
    ]
  })
  // res.end()
})

app.post('/msda/warningAndAlarm/queryWarningAndAlarmConf', (req, res) => {
  res.json({ "code": 200, "msg": "查询成功！", "data": { "records": [{ "id": "1897621044272967682", "sysModuleName": "瓦斯监测", "pointName": "抽放泵管路负压", "describe": "负压预警报警", "warningRange": "50", "alarmRange": "55", "triggerMode": "above", "switchStatus": "0", "isMemory": "1", "createTime": "2025-03-06 20:11:27", "updateTime": "2025-03-11 11:19:08", "operator": "admin", "identification": "thirdPartyDatabaseParse:乔子梁_安全实时数据_1893960913098264578", "broadcastPush": "", "informationDelivery": "", "matchFields": "监测值" }], "total": 1, "size": 10, "current": 1, "orders": [], "optimizeCountSql": true, "searchCount": true, "countId": null, "maxLimit": null, "pages": 1 } })
})

app.post('/msda/menuStructure/queryMenuStructure', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "menuName": "天台煤矿",
        "menuId": "1892040433269444609",
        "pid": "p0",
        "cid": "048e02423e3c4faeb41cc1a3ce761443",
        "children": [
          {
            "menuName": "人员定位",
            "menuId": "1895318327781433346",
            "pid": "048e02423e3c4faeb41cc1a3ce761443",
            "cid": "bfd12d17cf9f49a2830fbae152f69e0e",
            "children": []
          },
          {
            "menuName": "矿压监测",
            "menuId": "1897502730804727809",
            "pid": "048e02423e3c4faeb41cc1a3ce761443",
            "cid": "47a474179e9544b8ad152d85860e876b",
            "children": []
          },
          {
            "menuName": "安全监测",
            "menuId": "1892112757276446721",
            "pid": "048e02423e3c4faeb41cc1a3ce761443",
            "cid": "bc90a54c52204921839aed2d9d73a306",
            "children": []
          }
        ]
      }
    ]
  })
})


app.post('/msda/ftpFileParse/queryFileDefinitionConf', (req, res) => {
  res.json({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "records": [
        {
          "id": "1907050235392233473",
          "systemId": "0b141eadbe93d5fd664045346979c6ad",
          "fileIdentification": "TJSJ",
          "fileDescription": "统计数据",
          "createTime": "2025-04-01 20:39:42",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1907048323410366466",
          "menuId": "1892112757276446721"
        },
        {
          "id": "1907049687783903234",
          "systemId": "0b141eadbe93d5fd664045346979c6ad",
          "fileIdentification": "FZSS",
          "fileDescription": "分站实时数据",
          "createTime": "2025-04-01 20:37:31",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1907049376746901505",
          "menuId": "1892112757276446721"
        },
        {
          "id": "1907049376746901505",
          "systemId": "0b141eadbe93d5fd664045346979c6ad",
          "fileIdentification": "FZDY",
          "fileDescription": "分站定义",
          "createTime": "2025-04-01 20:36:17",
          "updateTime": null,
          "operator": "admin",
          "dataType": "basicData",
          "relatedFileId": "",
          "menuId": "1892112757276446721"
        },
        {
          "id": "1907048565409124354",
          "systemId": "0b141eadbe93d5fd664045346979c6ad",
          "fileIdentification": "CDSS",
          "fileDescription": "测点实时数据",
          "createTime": "2025-04-01 20:33:03",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1907048323410366466",
          "menuId": "1892112757276446721"
        },
        {
          "id": "1907048323410366466",
          "systemId": "0b141eadbe93d5fd664045346979c6ad",
          "fileIdentification": "CDDY",
          "fileDescription": "测点定义",
          "createTime": "2025-04-01 20:32:06",
          "updateTime": null,
          "operator": "admin",
          "dataType": "basicData",
          "relatedFileId": "",
          "menuId": "1892112757276446721"
        },
        {
          "id": "1905533658234642434",
          "systemId": "e14938d7d21b5f990c627d00a8d43d35",
          "fileIdentification": "ZJSS",
          "fileDescription": "支架阻力实时",
          "createTime": "2025-03-28 16:13:21",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1905532872536645633",
          "menuId": "1897502730804727809"
        },
        {
          "id": "1905532872536645633",
          "systemId": "e14938d7d21b5f990c627d00a8d43d35",
          "fileIdentification": "ZJZL",
          "fileDescription": "支架阻力定义",
          "createTime": "2025-03-28 16:10:14",
          "updateTime": null,
          "operator": "admin",
          "dataType": "basicData",
          "relatedFileId": "",
          "menuId": "1897502730804727809"
        },
        {
          "id": "1905532603807588354",
          "systemId": "e14938d7d21b5f990c627d00a8d43d35",
          "fileIdentification": "WYSS",
          "fileDescription": "巷道位移实时",
          "createTime": "2025-03-28 16:09:10",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1905532177704050690",
          "menuId": "1897502730804727809"
        },
        {
          "id": "1905532177704050690",
          "systemId": "e14938d7d21b5f990c627d00a8d43d35",
          "fileIdentification": "HDWY",
          "fileDescription": "巷道位移定义",
          "createTime": "2025-03-28 16:07:28",
          "updateTime": null,
          "operator": "admin",
          "dataType": "basicData",
          "relatedFileId": "",
          "menuId": "1897502730804727809"
        },
        {
          "id": "1905531004779520002",
          "systemId": "e14938d7d21b5f990c627d00a8d43d35",
          "fileIdentification": "MGSS",
          "fileDescription": "锚杆应力实时数据",
          "createTime": "2025-03-28 16:02:49",
          "updateTime": null,
          "operator": "admin",
          "dataType": "realTimeData",
          "relatedFileId": "1905530677686722562",
          "menuId": "1897502730804727809"
        }
      ],
      "total": 22,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 3
    }
  })
})

app.get('/msda/thirdPartyDatabase/queryTpdParseContentList', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "value": "kv",
        "key": "键值"
      },
      {
        "value": "k",
        "key": "键"
      },
      {
        "value": "v",
        "key": "值"
      }
    ]
  })
})

app.get('/msda/thirdPartyDatabase/getAllDatabaseConfig', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "id": "1892492807003922434",
        "connectionUrl": "jdbc:sqlserver://192.168.10.96:1433;databaseName=kj514;loginTimeout=60",
        "connectionName": "水文监测",
        "username": "sa",
        "password": "123456",
        "createTime": "2025-02-20 16:33:40",
        "updateTime": "2025-03-29 10:10:32",
        "operator": "admin",
        "vendorName": "天台煤矿水文监测",
        "driverClass": "com.microsoft.sqlserver.jdbc.SQLServerDriver",
        "menuId": "1892142320010317825"
      },
      {
        "id": "1892147849961066497",
        "connectionUrl": "jdbc:mysql://192.168.18.254:3306/f2023",
        "connectionName": "火灾束管",
        "username": "root",
        "password": "123456",
        "createTime": "2025-02-19 17:42:56",
        "updateTime": "2025-03-29 10:58:54",
        "operator": "admin",
        "vendorName": "天台煤矿火灾束管",
        "driverClass": "com.mysql.cj.jdbc.Driver",
        "menuId": "1892142320010317825"
      }
    ]
  })
})

app.post('/msda/thirdPartyDatabase/queryDatabaseTableConfig', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "1905820572904853505",
          "configId": "1892492807003922434",
          "tableName": "yuliang",
          "tableComment": "雨量计数据",
          "createTime": "2025-03-29 11:13:27",
          "updateTime": null,
          "operator": "admin",
          "isParse": "1",
          "menuId": "1892416107033317377",
          "truncatedStatement": "order by upsj desc",
          "readTheNumberOfRows": "top (1) "
        },
        {
          "id": "1905805620861210626",
          "configId": "1892492807003922434",
          "tableName": "JiLu",
          "tableComment": "井下分站",
          "createTime": "2025-03-29 10:14:02",
          "updateTime": null,
          "operator": "admin",
          "isParse": "1",
          "menuId": "1892416107033317377",
          "truncatedStatement": "Order by upsj DESC",
          "readTheNumberOfRows": "top (1) "
        }
      ],
      "total": 2,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })

})

app.get('/msda/ftpFileParse/getAllSystemConfig', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "id": "59fcef6c9117b6e5de94e384a51bfa3a",
        "sysCode": "653221019617",
        "sysName": "人员定位",
        "createTime": "2025-02-28 11:12:31",
        "updateTime": "2025-03-31 09:46:27",
        "operator": "admin",
        "describe": "人员定位系统数据解析",
        "systemModel": null,
        "systemManufacturer": "煤矿井下人员精确定位系统",
        "validityPeriodOfSafetyLabel": "2025-02-28",
        "systemIdentifier": "RYDW",
        "filePath": "D:\\package\\ftpFilePath\\rydw",
        "switchStatus": "1",
        "menuId": "1892039242338766849"
      },
      {
        "id": "e14938d7d21b5f990c627d00a8d43d35",
        "sysCode": "653221019617",
        "sysName": "矿压监测",
        "createTime": "2025-03-06 12:20:33",
        "updateTime": "2025-03-28 18:11:26",
        "operator": "admin",
        "describe": "矿压监测系统",
        "systemModel": "KJ2050",
        "systemManufacturer": "矿压监测",
        "validityPeriodOfSafetyLabel": "2027-03-25",
        "systemIdentifier": "KYJC",
        "filePath": "D:\\package\\ftpFilePath\\kyjc",
        "switchStatus": "0",
        "menuId": "1892039242338766849"
      },
      {
        "id": "0b141eadbe93d5fd664045346979c6ad",
        "sysCode": "653221019617",
        "sysName": "安全监测",
        "createTime": "2025-02-19 11:04:03",
        "updateTime": "2025-04-01 20:52:29",
        "operator": "admin",
        "describe": "安全监测",
        "systemModel": "安全监测",
        "systemManufacturer": "安全监测",
        "validityPeriodOfSafetyLabel": "2024-03-05",
        "systemIdentifier": "AQJC",
        "filePath": "D:\\package\\ftpFilePath\\aqjc",
        "switchStatus": "1",
        "menuId": "1892039242338766849"
      }
    ]
  })
})


app.get('/msda/ftpFileParse/getFileDefinitionList', (req, res) => {
  let systemIdentifier = req.query.systemIdentifier
  if (systemIdentifier == 'RYDW') {
    res.json({
      "code": 200,
      "msg": null,
      "data": [
        "RYXX",
        "RYQY",
        "RYJZ",
        "JZSS",
        "RYSS",
        "RYCS",
        "RYCY"
      ]
    })
  } else if (systemIdentifier == 'KYJC') {
    res.json({
      "code": 200,
      "msg": null,
      "data": [
        "ZKYL",
        "ZKSS",
        "DBLC",
        "LCSS",
        "MGYL",
        "MGSS",
        "HDWY",
        "WYSS",
        "ZJZL",
        "ZJSS",
        "JBXX",
        "LCYC",
        "WYYC",
        "ZJYC",
        "MGYC"
      ]
    })
  } else {
    // AQJC
    res.json({
      "code": 200,
      "msg": null,
      "data": [
        "CDSS",
        "CDDY",
        "FZDY",
        "FZSS",
        "TJSJ",
        "YCBJ"
      ]
    })
  }
})

app.get('/msda/ftpFileParse/getBasicDataList', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": []
  })
})

app.post('/message/issued/getControlLog', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "1913607833093984258",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 22:57:15",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1913525474533363714",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 17:29:59",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1913525086568632322",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 17:28:26",
          "thingName": "生产控制",
          "pointName": "首选皮带复位",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1911723521184681985",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-14 18:09:40",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1911722976130682882",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-14 18:07:30",
          "thingName": "生产控制",
          "pointName": "首选皮带上位启动",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1908541103627882497",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-05 23:23:52",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1908466411994927106",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-05 18:27:04",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1908450081400999938",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-05 17:22:11",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1908103187210489858",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-04 18:23:45",
          "thingName": "生产控制",
          "pointName": "首选皮带上位启动",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1908099923228282882",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-04 18:10:47",
          "thingName": "生产控制",
          "pointName": "首选皮带上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1913870347073540097",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-20 16:20:23",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1913607798381924353",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 22:57:06",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投出",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1913606959508541441",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 22:53:46",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1913525510705041409",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 17:30:07",
          "thingName": "生产控制",
          "pointName": "刮板机上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1913525117484847105",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-19 17:28:34",
          "thingName": "生产控制",
          "pointName": "刮板机复位",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        {
          "id": "1913158861296553985",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-18 17:13:11",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1912520343419408385",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-16 22:55:57",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1912430489633345537",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-16 16:58:54",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1911723936357863426",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-14 18:11:19",
          "thingName": "联控调速",
          "pointName": "按钮_刮板机_联控投入",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1911723467103326209",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-14 18:09:27",
          "thingName": "生产控制",
          "pointName": "刮板机上位停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        },
        // {
        //   "id": "",
        //   "operatorUser": null,
        //   "operatorTime": null,
        //   "thingName": null,
        //   "pointName": null,
        //   "value": null,
        //   "operatorName": null,
        //   "operatorIp": null,
        //   "systemName": null
        // },
        {
          "id": "1909999320136470529",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:58:18",
          "thingName": "主站",
          "pointName": "皮带停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909999287475425282",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:58:10",
          "thingName": "主站",
          "pointName": "故障复位",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909997012484935681",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:49:08",
          "thingName": "主站",
          "pointName": "皮带启动",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909996698172182529",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:47:53",
          "thingName": "联控调速",
          "pointName": "设定_煤流控制_主斜井皮带_启动延时",
          "value": null,
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1909992207918092290",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:30:02",
          "thingName": "主站",
          "pointName": "皮带启动",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909991173753720834",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:25:56",
          "thingName": "主站",
          "pointName": "4号分站_皮带停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909991147350577154",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:25:50",
          "thingName": "联控调速",
          "pointName": "按钮_运输上山皮带_联控投出",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "联控调速"
        },
        {
          "id": "1909991100428898306",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:25:38",
          "thingName": "主站",
          "pointName": "4号分站_皮带停止",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "主站"
        },
        {
          "id": "1909988649411858434",
          "operatorUser": "DGKZRY",
          "operatorTime": "2025-04-09 23:15:54",
          "thingName": "生产控制",
          "pointName": "给煤机启动",
          "value": "启动",
          "operatorName": "设备控制",
          "operatorIp": "10.10.45.200",
          "systemName": "生产控制"
        }
      ],
      "total": 5412,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 542
    }
  })
})

app.post('/message/historicalData/getReportHistoryData', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.50",
          "东沟主斜井皮带_电机2滚筒温": "19.43",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "29.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:59:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.50",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:58:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.50",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:57:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.50",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:56:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "39.60",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:55:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.10",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:54:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "18.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.10",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:53:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "18.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "40.10",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:52:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "39.30",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:51:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        },
        {
          "东沟主斜井皮带_1#变频输入电压": "0.00",
          "东沟主斜井皮带_2#变频输入电压": "0.00",
          "东沟主斜井皮带_皮带张力": "39.30",
          "东沟主斜井皮带_电机2滚筒温": "20.10",
          "东沟主斜井皮带_电机2后轴温": "31.00",
          "东沟主斜井皮带_1#变频输出电压": "0.00",
          "东沟主斜井皮带_2#变频输出电压": "0.00",
          "东沟主斜井皮带_2#电机水平振动": "0.00",
          "东沟主斜井皮带_1#变频输出电流": "0.00",
          "东沟主斜井皮带_电机2前轴温": "30.00",
          "东沟主斜井皮带_2#变频输出电流": "0.00",
          "东沟主斜井皮带_1#电机水平振动": "0.00",
          "数据时间": "2025-04-13 23:50:32",
          "东沟主斜井皮带_电机1滚筒温": "21.24",
          "东沟主斜井皮带_电机2减速机温": "19.00",
          "东沟主斜井皮带_皮带速度": "0.00",
          "东沟主斜井皮带_2#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机2电流": "0.00",
          "东沟主斜井皮带_电机1电流": "0.00",
          "东沟主斜井皮带_2#变频输出频率": "0.00",
          "东沟主斜井皮带_1#变频输出频率": "0.00",
          "东沟主斜井皮带_电机1后轴温": "36.00",
          "东沟主斜井皮带_电机1减速机温": "41.00",
          "东沟主斜井皮带_2#变频输入电流": "0.00",
          "东沟主斜井皮带_1#变频输入电流": "0.00",
          "东沟主斜井皮带_1#电机垂直振动": "0.00",
          "东沟主斜井皮带_电机1前轴温": "40.00"
        }
      ],
      "total": 1434,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 144
    }
  })
})

let records = [
  {
    "id": "58da1d00ca6147c2899a807ce3e36e95",
    "device": "石门皮带",
    "resource": "石门皮带2",
    "type": "跑偏",
    "inputTime": null,
    "outputTime": null,
    "status": "1",
    "createTime": "2025-04-16 13:55:34",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "ffb6952066894f128cf1770d05ddccab",
    "device": "煤仓螺旋筛",
    "resource": "地面煤仓螺旋筛",
    "type": "安全帽",
    "inputTime": "2025-04-16 14:03:32",
    "outputTime": "2025-04-16 14:21:35",
    "status": "1",
    "createTime": "2025-04-16 13:42:42",
    "updateTime": null,
    "operator": "DGKZRY",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "fd8eae62d637449daaa323e86475422b",
    "device": "煤仓螺旋筛",
    "resource": "地面煤仓螺旋筛",
    "type": "行人闯入",
    "inputTime": "2025-04-16 13:42:58",
    "outputTime": "2025-04-16 13:48:33",
    "status": "1",
    "createTime": "2025-04-16 13:33:38",
    "updateTime": null,
    "operator": "DGKZRY",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "8e8254a86b684b22840e397b5cc60bb9",
    "device": "上仓皮带",
    "resource": "上仓皮带100米",
    "type": "跑偏",
    "inputTime": "2025-04-16 12:41:48",
    "outputTime": "2025-04-16 12:53:38",
    "status": "0",
    "createTime": "2025-03-12 10:21:33",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "7ab8f3b9635846e0a8db2d772d8347ec",
    "device": "煤仓螺旋筛",
    "resource": "地面煤仓螺旋筛",
    "type": "安全帽",
    "inputTime": null,
    "outputTime": null,
    "status": "0",
    "createTime": "2025-03-12 10:21:13",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "d11238e22e534d8085670f8f45cc43b7",
    "device": "石门皮带",
    "resource": "石门皮带2",
    "type": "烟雾",
    "inputTime": null,
    "outputTime": null,
    "status": "0",
    "createTime": "2025-03-12 10:20:56",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "0b93e64dc4ed46fd9b6ad1ad3b19acd9",
    "device": "主斜井皮带",
    "resource": "主斜井机尾行人过桥处",
    "type": "传送带异物识别",
    "inputTime": null,
    "outputTime": null,
    "status": "0",
    "createTime": "2025-03-10 16:32:24",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  },
  {
    "id": "1d6cda26df47400ba5f8632a4707cddf",
    "device": "运输上山皮带",
    "resource": "皮带上山中部皮带侧",
    "type": "行人闯入",
    "inputTime": null,
    "outputTime": null,
    "status": "0",
    "createTime": "2025-03-10 16:32:00",
    "updateTime": null,
    "operator": "admin",
    "thingName": null,
    "pointName": null
  }
]

app.post('/aiSceneInputConfiguration/selectConfigurationBaseInfo', (req, res) => {

  let recordsFilter = []
  if (req.body.status === '1') {
    recordsFilter = records.filter(val => val.status === '1')
  }
  res.json({
    "code": 200,
    "msg": null,
    "data": {
      records: req.body.status === '1' ? recordsFilter : records,
      "total": 8,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})
app.post('/aiSceneInputConfiguration/aiSceneInputOrOutput', (req, res) => {
  records = records.map(item => {
    if (item.id === req.body.id) {
      item.status = req.body.status
    }
    return item
  })
  res.json({
    "code": 200,
    "msg": "success",
    "data": {
    }
  })
})

app.get('/msda/public/getEntityList', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      "ftpFileParse:火灾束管_SGCDSS_1910231004570759170",
      "ftpFileParse:人员定位_RYSS_1895318426288857089",
      "ftpFileParse:人员定位_JZSS_1895394417170411522",
      "ftpFileParse:人员定位_RYQY_1895389238207410177",
      "ftpFileParse:人员定位_RYJZ_1895394417170411522",
      "ftpFileParse:人员定位_RYCS_1895318426288857089",
      "ftpFileParse:人员定位_RYCY_1895389238207410177",
      "ftpFileParse:安全监测_CDSS_1907048323410366466",
      "ftpFileParse:安全监测_FZSS_1907049376746901505",
      "ftpFileParse:安全监测_TJSJ_1907048323410366466",
      "ftpFileParse:矿压监测_ZKSS_1897502849365118977",
      "ftpFileParse:矿压监测_LCSS_1897535832168009729",
      "ftpFileParse:矿压监测_MGSS_1905530677686722562",
      "ftpFileParse:矿压监测_WYSS_1905532177704050690",
      "ftpFileParse:矿压监测_ZJSS_1905532872536645633",
      "thirdPartyDatabaseParse:天台煤矿_井下分站_1905805620861210626",
      "thirdPartyDatabaseParse:天台煤矿_雨量计数据_1905820572904853505"
    ]
  })
})

app.get('/msda/sysModuleConf/queryAllSysModuleName', (req, res) => {
  res.json({
    "code": 200,
    "msg": null,
    "data": [
      {
        "name": "矿压监测",
        "id": "1887075344884482050"
      },
      {
        "name": "水文监测",
        "id": "1887075219999080449"
      },
      {
        "name": "火灾监测",
        "id": "1887075152479174658"
      },
      {
        "name": "粉尘监测",
        "id": "1876084888142565378"
      },
      {
        "name": "安全监测",
        "id": "1887075271530299394"
      }
    ]
  })
})

app.get('/msda/warningAndAlarm/queryWarningAndAlarmConf', (req, res) => {
  res.json({
    "code": 200,
    "msg": "查询成功！",
    "data": {
      "records": [
        {
          "id": "1899364510111883266",
          "sysModuleName": "矿压监测",
          "pointName": "一采区轨道下山150米",
          "describe": "test",
          "warningRange": "0.0,0.1",
          "alarmRange": "0.1,10.0",
          "triggerMode": "inRange",
          "switchStatus": "0",
          "isMemory": "1",
          "createTime": "2025-03-11 15:39:22",
          "updateTime": "2025-03-11 15:43:19",
          "operator": "admin",
          "identification": "ftpFileParse:矿压监测系统_ZKSS_1897502849365118977",
          "broadcastPush": "",
          "informationDelivery": "",
          "matchFields": null
        },
        {
          "id": "1897619734630903810",
          "sysModuleName": "矿压监测",
          "pointName": "一采区轨道下山150米",
          "describe": "矿压预警报警",
          "warningRange": "0",
          "alarmRange": "1",
          "triggerMode": "above",
          "switchStatus": "0",
          "isMemory": "1",
          "createTime": "2025-03-06 20:06:15",
          "updateTime": "2025-03-06 20:07:09",
          "operator": "admin",
          "identification": "ftpFileParse:矿压监测系统_ZKSS_1897502849365118977",
          "broadcastPush": "",
          "informationDelivery": "",
          "matchFields": "监测值"
        }
      ],
      "total": 2,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})

app.get('/coal/status/getSMStatus', (req, res) => {
  res.json({
    "石门皮带1#球阀": { deviceValue: "0", areaCurrentTem: "12.3" },
    "石门皮带2#球阀": { deviceValue: "1", areaCurrentTem: "12.9" },
    "石门皮带3#球阀": { deviceValue: "-1", areaCurrentTem: "14.3" },
    "石门皮带4#球阀": { deviceValue: "0", areaCurrentTem: "13.5" },
    "石门皮带6#球阀": { deviceValue: "0", areaCurrentTem: "15.2" },
    "石门皮带5#球阀": { deviceValue: "0", areaCurrentTem: "14.9" },
  })
})


app.get('/coal/status/getAreaDeviceStatus', (req, res) => {
  res.json({
    "1分区球阀": { deviceValue: "true", areaCurrentTem: "12.3" },
    "2分区球阀": { deviceValue: "true", areaCurrentTem: "12.9" },
    "3分区球阀": { deviceValue: "true", areaCurrentTem: "14.3" },
    "4分区球阀": { deviceValue: "false", areaCurrentTem: "13.5" },
    "5分区球阀": { deviceValue: "true", areaCurrentTem: "15.2" },
    "6分区球阀": { deviceValue: "true", areaCurrentTem: "14.9" },
    "7分区球阀": { deviceValue: "false", areaCurrentTem: "12.3" },
    "8分区球阀": { deviceValue: "true", areaCurrentTem: "12.9" },
    "9分区球阀": { deviceValue: "true", areaCurrentTem: "14.3" },
    "10分区球阀": { deviceValue: "false", areaCurrentTem: "13.5" },
    "11分区球阀": { deviceValue: "true", areaCurrentTem: "15.2" },
    "12分区球阀": { deviceValue: "true", areaCurrentTem: "14.9" },
    "13分区球阀": { deviceValue: "false", areaCurrentTem: "12.3" },
    "14分区球阀": { deviceValue: "true", areaCurrentTem: "12.9" },
    "15分区球阀": { deviceValue: "false", areaCurrentTem: "14.3" },
    "16分区球阀": { deviceValue: "true", areaCurrentTem: "13.5" },
  })
})

app.post("/log/getHistoryDataByParam", (req, res) => {
  res.status(200).json({
    "code": 200,
    "msg": null,
    "data": {
      "chart": {
        "total": 1,
        "list": [
          {
            "data": [
              {
                "time": "2025-02-25 16:33:58",
                "value": "0.00"
              },
              {
                "time": "2025-02-25 17:33:59",
                "value": "2.40"
              }
            ],
            "point": "北山主运系统一部皮带_皮带速度"
          }
        ],
        "pageNum": 0,
        "pageSize": 0,
        "size": 1,
        "startRow": 1,
        "endRow": 1,
        "pages": 0,
        "prePage": 0,
        "nextPage": 0,
        "isFirstPage": false,
        "isLastPage": true,
        "hasPreviousPage": false,
        "hasNextPage": false,
        "navigatePages": 8,
        "navigatepageNums": [],
        "navigateFirstPage": 0,
        "navigateLastPage": 0
      }
    }
  })
})

app.post("/log/getReportHistoryData", (req, res) => {
  res.status(200).json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "电机2前轴温": "16.33",
          "设定_跑偏报警延时时间": "10.00",
          "电机1电压": "0.00",
          "设定_停车延时时间": "0.00",
          "设定_皮带低速报警速度": "100.00",
          "电机2后轴温": "13.94",
          "设定_滚筒超温延时时间": "10.00",
          "设定_皮带超速报警延时时间": "10.00",
          "电机2功率": "0.00",
          "设定_闸停止延时时间": "20.00",
          "电机1号返回检测延时时间": "50.00",
          "设定_张紧报警延时时间": "10.00",
          "滚筒2温度": "14.15",
          "数据时间": "2025-02-25 18:34:02",
          "设定_张力报警下限": "0.00",
          "设定_拉线报警延时时间": "10.00",
          "电机2频率": "0.00",
          "电机1前轴振动": "0.24",
          "设定_堆煤报警延时时间": "10.00",
          "设定_电机2号启动延时时间": "20.00",
          "设定_上电延时时间": "50.00",
          "设定_纵撕报警延时时间": "10.00",
          "设定_电机4号启动延时时间": "40.00",
          "设定_启车延时时间": "80.00",
          "电机2电流": "0.00",
          "电机2前轴振动": "0.00",
          "设定_滚筒2报警温度": "42.00",
          "烟雾报警洒水时间": "100.00",
          "设定_张力上限报警延时时间": "10.00",
          "电机1后轴振动": "0.00",
          "设定_张力报警上限": "100.00",
          "电机2电压": "0.00",
          "设定_张力下限报警延时时间": "10.00",
          "电机2后轴振动": "0.00",
          "设定_滚筒1报警温度": "42.00",
          "皮带张力": "27.25",
          "电机1功率": "0.00",
          "设定_皮带超速报警速度": "300.00",
          "煤仓煤位": "0.00",
          "滚筒1温度": "9.88",
          "设定_电机超温延时时间": "10.00",
          "电机1前轴温": "17.27",
          "设定_煤仓满仓煤位": "30.00",
          "设定_电机2报警温度": "42.00",
          "设定_电机1报警温度": "42.00",
          "设定_皮带低速报警延时时间": "10.00",
          "设定_满煤报警延时时间": "10.00",
          "电机1频率": "0.00",
          "电机1后轴温": "14.35",
          "设定_电机1启动延时时间": "10.00",
          "电机2号返回检测延时时间": "50.00",
          "设定_电机3号启动延时时间": "30.00",
          "设定_烟雾报警延时时间": "10.00",
          "闸返回检测延时时间": "50.00",
          "皮带速度": "2.40",
          "电机1电流": "0.00",
          "报警_保护_对位站号": "0.00"
        }
      ],
      "total": 3,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})

app.post("/log/getReportHead", (req, res) => {
  res.status(200).json({
    "code": 200,
    "msg": null,
    "data": [
      "电机1前轴温",
      "设定_烟雾报警延时时间",
      "设定_张力报警下限",
      "设定_堆煤报警延时时间",
      "设定_煤仓满仓煤位",
      "电机1后轴温",
      "电机1功率",
      "设定_皮带超速报警速度",
      "设定_电机超温延时时间",
      "设定_停车延时时间",
      "电机1后轴振动",
      "电机2频率",
      "设定_滚筒1报警温度",
      "电机2电流",
      "电机1号返回检测延时时间",
      "设定_张紧报警延时时间",
      "煤仓煤位",
      "设定_滚筒2报警温度",
      "设定_皮带超速报警延时时间",
      "滚筒2温度",
      "报警_保护_对位站号",
      "设定_启车延时时间",
      "烟雾报警洒水时间",
      "设定_电机2报警温度",
      "设定_拉线报警延时时间",
      "电机1电压",
      "电机2号返回检测延时时间",
      "电机2前轴振动",
      "设定_张力下限报警延时时间",
      "设定_电机1报警温度",
      "设定_张力上限报警延时时间",
      "电机2功率",
      "设定_纵撕报警延时时间",
      "设定_上电延时时间",
      "皮带张力",
      "设定_电机2号启动延时时间",
      "设定_满煤报警延时时间",
      "设定_滚筒超温延时时间",
      "设定_电机3号启动延时时间",
      "设定_电机4号启动延时时间",
      "电机1频率",
      "设定_皮带低速报警速度",
      "皮带速度",
      "设定_闸停止延时时间",
      "电机2前轴温",
      "设定_张力报警上限",
      "电机1电流",
      "设定_皮带低速报警延时时间",
      "闸返回检测延时时间",
      "电机2后轴温",
      "滚筒1温度",
      "设定_跑偏报警延时时间",
      "电机2后轴振动",
      "电机1前轴振动",
      "设定_电机1启动延时时间",
      "电机2电压",
      "数据时间"
    ]
  })
})

app.post("/log/getControlLog", (req, res) => {
  res.status(200).json({
    "code": 200,
    "msg": null,
    "data": {
      "records": [
        {
          "id": "1894657886253219841",
          "operatorUser": "admin",
          "operatorTime": "2025-02-26 15:56:55",
          "thingName": "北山集中水泵",
          "pointName": "控制_地面集控方式选择",
          "value": "停止",
          "operatorName": "设备控制",
          "operatorIp": "127.0.0.1",
          "systemName": "北山集中水泵"
        },
        {
          "id": "1894657846340222978",
          "operatorUser": "admin",
          "operatorTime": "2025-02-26 15:56:46",
          "thingName": "北山集中水泵",
          "pointName": "控制_地面集控方式选择",
          "value": "停止",
          "operatorName": "设备控制",
          "operatorIp": "127.0.0.1",
          "systemName": "北山集中水泵"
        }
      ],
      "total": 9,
      "size": 10,
      "current": 1,
      "orders": [],
      "optimizeCountSql": true,
      "searchCount": true,
      "countId": null,
      "maxLimit": null,
      "pages": 1
    }
  })
})
// 捕获所有未匹配的路由
app.use((req, res) => {
  res.status(200).json({ code: 500, msg: "找不到路由" });
});

// 处理 500 错误的中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ code: 500, msg: err.message || "服务器内部错误" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
