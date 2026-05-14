<template>
  <div class="layout-menu">
    <n-menu :options="menuOptions" :value="activeKey" :default-expanded-keys="expandedKeys"
      @update:value="handleMenuSelect" accordion />
  </div>
</template>

<script lang="ts" setup>
import type { MenuOption } from 'naive-ui'
import type { Component } from 'vue'
import {
  BookOutline as BookIcon,
  HomeOutline as HomeIcon,
  PersonOutline as PersonIcon,
  WineOutline as WineIcon,
  Settings as SettingsIcon,
  Easel as EaselIcon
} from '@vicons/ionicons5'
import { NIcon, useMessage } from 'naive-ui'
import { defineComponent, h, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import adminRoutes from '@/router/modules/admin.route' // 引入你定义的 route
import { generateMenuOptions } from '@/utils/router'
import { useDesignStore } from '@/store/modules/designStore/designStore'

const router = useRouter()
const route = useRoute()
const designStore = useDesignStore()

// 1. 从 adminRoute 的 children 中提取菜单项
const menuOptions = ref<MenuOption[]>(generateMenuOptions(adminRoutes.children || []))

// 2. 当前选中的 key 和默认展开项
const activeKey = ref(route.path) // 当前路径
const expandedKeys = ref<string[]>([])

// 3. 处理菜单点击
function handleMenuSelect(key: string) {
  activeKey.value = key
  router.push(key)
}

// 4. 监听路由变化，保持刷新后菜单高亮

// 5. 查找当前路径的父级路径（用于展开菜单）
function getParentPaths(
  path: string,
  options: MenuOption[],
  parents: string[],
  depth: number
): string[] {
  if (depth > 10) return []
  for (const item of options) {
    if (item.children) {
      if (item.children.some(child => child.key === path)) {
        return [...parents, item.key as string]
      }
      const nested = getParentPaths(path, item.children as MenuOption[], [...parents, item.key as string], depth + 1)
      if (nested.length) return nested
    }
  }
  return []
}
function renderIcon(icon: Component) {
  return () => h(NIcon, null, { default: () => h(icon) })
}

// const menuOptions: MenuOption[] = [
//   {
//     label: '系统管理',
//     key: 'system',
//     icon: renderIcon(SettingsIcon),
//     children: [
//       {
//         label: () =>
//           h(
//             RouterLink,
//             {
//               to: {
//                 name: 'AdminUserList',
//               }
//             },
//             { default: () => '用户管理' }
//           ),
//         key: 'AdminUserList'
//       },
//       {
//         label: () =>
//           h(
//             RouterLink,
//             {
//               to: {
//                 name: 'AdminIp',
//               }
//             },
//             { default: () => 'ip授权' }
//           ),
//         key: 'AdminIp',
//       }
//     ]
//   },
//   {
//     label: 'IOT配置',
//     key: 'system',
//     icon: renderIcon(EaselIcon),
//     children: [
//       {
//         label: () =>
//           h(
//             RouterLink,
//             {
//               to: {
//                 name: 'AdminThing',
//               }
//             },
//             { default: () => '实例管理' }
//           ),
//         key: 'AdminThing'
//       }
//     ]
//   }
// ]

watch(
  () => route.path,
  (newPath) => {
    activeKey.value = newPath
    // @ts-ignore
    expandedKeys.value = getParentPaths(newPath, menuOptions.value,[], 0)
  },
  { immediate: true }
)
</script>
<style lang="scss" scoped>
@import '@/styles/common/mixins/mixins.scss';

.layout-menu {
  height: 100%;
  @include fetch-bg-color('background-color2');

  :deep(.n-menu) {
    @include fetch-bg-color('background-color2');
  }

  :deep(.n-menu-item-content) {
    &:hover {
      @include fetch-bg-color('background-color3');
    }
  }

  :deep(.n-menu-item-content--selected) {
    @include fetch-bg-color('background-color4');
  }
}
</style>