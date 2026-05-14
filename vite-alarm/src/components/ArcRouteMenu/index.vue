<template>
  <div class="arc-menu" @wheel.prevent="onWheel">

    <!-- SVG轨道 -->
    <svg class="arc-svg" viewBox="0 0 260 900">

      <path ref="mainPath" class="arc-path" d="M200 40 Q20 450 200 860" />

      <path class="arc-dash" d="M170 80 Q60 450 170 820" />

    </svg>

    <!-- 节点层 -->
    <div class="node-layer">

      <div v-for="(item, index) in visibleNodes" :key="item.path" class="arc-node" :style="getNodeStyle(index)">

        <div class="node-circle"></div>

        <div class="node-label" @click="clickMenu(item, index)">
          {{ item?.meta?.title }}
        </div>

        <!-- 子菜单 -->
        <div v-if="item.expand && item.children" class="sub-menu">

          <div v-for="child in item.children" :key="child.path" class="sub-menu-item" >
            {{ child?.meta?.title }}
          </div>

        </div>

      </div>

    </div>

  </div>
</template>
<script setup>
import { ref, computed, onMounted, nextTick } from "vue"
import { useRouter, useRoute } from "vue-router"
import { mainRoutes } from "@/router/index"
const props = defineProps({
  routes: {
    type: Array,
    default: () => []
  }
})

const router = useRouter()
const route = useRoute()

const mainPath = ref(null)
const pathLength = ref(0)
const pathReady = ref(false)

const scrollIndex = ref(0)
const visibleCount = 12

const activePath = computed(() => route.path)

/* 路由转菜单 */
const menuList = computed(() => {
  const list = []
  mainRoutes.forEach(r => {
    if (r.children) {
      r.children.forEach(c => list.push({
        ...c,
        expand: false
      }))
    } else {
      list.push({
        ...r,
        expand: false
      })
    }
  })
  return list
})

const toggleMenu = (item) => {

  menuList.forEach(i => {

    if (i !== item) {
      i.expand = false
    }

  })

  item.expand = !item.expand

  console.log("菜单状态: ", item.path, item.expand)

}

/* 可见节点 */
const visibleNodes = computed(() => {
  return menuList.value.slice(
    scrollIndex.value,
    scrollIndex.value + visibleCount
  )
})

/* 节点位置 */
const getNodeStyle = (index) => {

  if (!pathReady.value || !mainPath.value) {
    return {
      top: "0px",
      left: "0px"
    }
  }

  const percent = index / (visibleCount - 1)

  const point = mainPath.value.getPointAtLength(
    pathLength.value * percent
  )

  return {
    top: point.y + "px",
    left: point.x + "px"
  }
}

/* 点击菜单 */
const clickMenu = (item) => {
  if (item.children && item.children.length) {
    toggleMenu(item)
  } else {
    // router.push(item.path)
  }
}

/* 滚轮 */
const onWheel = (e) => {

  if (e.deltaY > 0) {

    scrollIndex.value = Math.min(
      scrollIndex.value + 1,
      menuList.value.length - visibleCount
    )

  } else {

    scrollIndex.value = Math.max(
      scrollIndex.value - 1,
      0
    )

  }
}

/* 定位当前路由 */
const locateActive = () => {

  const index = menuList.value.findIndex(
    i => i.path === activePath.value
  )

  if (index !== -1) {

    scrollIndex.value = Math.max(
      index - visibleCount / 2,
      0
    )

  }
}

onMounted(async () => {

  await nextTick()

  if (mainPath.value) {

    pathLength.value = mainPath.value.getTotalLength()

    pathReady.value = true

  }

  locateActive()

})
</script>

<style scoped>
.arc-menu {
  position: relative;
  width: 260px;
  height: 100%;
  overflow: hidden;
}

.sub-menu {

  position: absolute;

  left: 140px;

  top: -10px;

  background: rgba(0, 40, 80, .8);

  border-radius: 6px;

  padding: 6px 0;

  backdrop-filter: blur(6px);
  animation: menuFade .25s;

}

.sub-menu-item {

  padding: 8px 16px;

  color: #fff;

  font-size: 14px;

  cursor: pointer;

  white-space: nowrap;

}

.sub-menu-item:hover {

  background: #0b6cff;

}

/* SVG */

.arc-svg {
  position: absolute;
  width: 100%;
  height: 100%;
}

/* 主轨道 */

.arc-path {

  fill: none;

  stroke: #25caff;

  stroke-width: 2;

  filter: drop-shadow(0 0 8px #25caff);

}

/* 虚线 */

.arc-dash {

  fill: none;

  stroke: #ffffff70;

  stroke-width: 2;

  stroke-dasharray: 8 8;

  animation: dashMove 10s linear infinite;

}

@keyframes dashMove {

  to {
    stroke-dashoffset: -200;
  }

}

/* 节点层 */

.node-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

/* 节点 */

.arc-node {

  position: absolute;

  display: flex;

  align-items: center;

  transform: translate(-50%, -50%);

  transition: all .35s;

  cursor: pointer;

}

/* 圆 */

.node-circle {

  width: 42px;

  height: 42px;

  border-radius: 50%;

  background: linear-gradient(#3de1ff, #007aff);

  box-shadow: 0 0 12px #00cfff;

  animation: pulse 2s infinite;

}

@keyframes pulse {

  0% {
    box-shadow: 0 0 6px #00cfff
  }

  50% {
    box-shadow: 0 0 18px #00cfff
  }

  100% {
    box-shadow: 0 0 6px #00cfff
  }

}

/* 标签 */

.node-label {

  margin-left: 14px;

  padding: 6px 18px;

  color: white;

  background: rgba(30, 110, 200, .6);

  border-radius: 4px;

  font-size: 14px;

  white-space: nowrap;

}

/* 选中 */

.arc-node.active .node-circle {

  background: linear-gradient(#ffd54f, #ff7a00);

  box-shadow: 0 0 14px #ff9800;

}

.arc-node.active .node-label {

  background: linear-gradient(90deg, #ff9800, #ff5a00);

}

/* hover */

.arc-node:hover {

  transform: translate(-50%, -50%) scale(1.1);

}

@keyframes menuFade {

  from {
    opacity: 0;
    transform: translateX(-10px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }

}
</style>