import { createRouter, createWebHashHistory } from 'vue-router'
import ParentLayout from "@/views/adminLayout/index.vue"

export const adminRoutes = [
    {
        path: '/system',
        name: 'AdminSystem',
        component: ParentLayout,
        meta: {
            title: '系统管理',
        },
        children: [
            {
                path: '/system/user',
                name: 'AdminUserList',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '用户管理'
                }
            },
            {
                path: '/system/ip',
                name: 'AdminIp',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: 'ip授权'
                }
            },
        ]
    },
    {
        path: '/iot',
        name: 'AdminIOT',
        component: ParentLayout,
        meta: {
            title: 'IOT配置'
        },
        children: [
            {
                path: '/iot/gateway',
                name: 'AdminGateway',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '网关设备'
                }
            },
            {
                path: '/iot/mqtt',
                name: 'AdminMQTT',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '转发MQTT'
                }
            },
            {
                path: '/iot/realtimedata',
                name: 'AdminRealTimeData',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '实时数据'
                }
            },
            {
                path: '/iot/thing',
                name: 'AdminThing',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '实例管理'
                }
            }
        ]
    },
    {
        path: '/video',
        name: 'AdminVideo',
        component: ParentLayout,
        meta: {
            title: '视频监控'
        },
        children: [
            {
                path: '/video/index',
                name: 'AdminVideoIndex',
                component: () => import('@/views/admin/index.vue'),
                meta: {
                    title: '摄像机'
                }
            }
        ]
    },
    {
        path: "/overview",
        meta: { title: "综合概览" }
    },
    {
        path: "/production",
        meta: { title: "生产管理" },
        children: [

            {
                path: "/production/overview",
                meta: { title: "生产概览" }
            },

            {
                path: "/production/device",
                meta: { title: "设备管理" },
                children: [
                    { path: "/device/a", meta: { title: "设备A" } },
                    { path: "/device/b", meta: { title: "设备B" } }
                ]
            }

        ]
    }
]


const RootRoute = [
    {
        path: '/',
        redirect: '/test'
    },
    {
        path: '/test',
        name: 'TEST',
        component: () => import('@/views/home/index.vue'),
        meta: {
            title: 'Test',
        },
    },
    ...adminRoutes
]

const router = createRouter({
    history: createWebHashHistory(''),
    routes: RootRoute,
    strict: true,
})

export default router