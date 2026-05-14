<template>
  <div class="arc-menu" @mousedown.prevent="startDrag" @wheel.prevent="onWheel" :class="{ dragging: isDragging }">
    <!-- SVG轨道 -->
    <svg class="arc-svg" viewBox="0 0 260 900">
      <path ref="mainPath" class="arc-path" d="M0 230 Q80 450 0 660" />
    </svg>

    <!-- 节点层 -->
    <div class="node-layer">
      <div v-for="(item, index) in visibleNodes" :key="item.path" class="arc-node"
        :class="{ active: item.path === activePath }" :style="getNodeStyle(index,item)">
        <div class="arc-node-menu" @click.stop="clickMenu(item, index)">
          <div class="node-circle">
            <img :src="linkIcon1" alt="">
          </div>
          <div class="node-label">
            {{ item?.meta?.title }}
          </div>
        </div>

        <subMenu :path="item.path" :menu="item.children" :node="item" v-show="item.expand" />
        <!-- 子菜单 -->
        <!-- <div v-if="item.expand && item.children" class="sub-menu">
            <div v-for="child in item.children" :key="child.path" class="sub-menu-item">
              {{ child?.meta?.title }}
            </div>
          </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import subMenu from "./subMenu.vue";
import linkIcon1 from "@/assets/img/link-icon1.png"
import linkIconActive1 from "@/assets/img/link-icon-active1.png"

const props = defineProps({
  routes: {
    type: Array,
    default: () => [],
  },
});

const router = useRouter();
const route = useRoute();

// DOM 元素引用
const mainPath = ref(null);
const pathLength = ref(0);
const pathReady = ref(false);

// 滚动索引
const scrollIndex = ref(0);
const visibleCount = ref(8); // 可见节点数量

// 当前激活路径
const activePath = computed(() => route.path);

const flattenMenu = (list) => {
  const result = []

  const loop = (items, level = 0) => {
    items.forEach((item) => {
      result.push({
        ...item,
        level
      })

      if (item.expand && item.children) {
        loop(item.children, level + 1)
      }
    })
  }

  loop(list)
  return result
}

const addPropsRecursive = (routes) => {
  return routes.map((r) => {
    const newItem = {
      ...r,
      id: crypto.randomUUID(),
      expand: false,
    }

    // 如果有 children，递归处理
    if (r.children && r.children.length) {
      newItem.children = addPropsRecursive(r.children)
    }

    return newItem
  })
}


// 路由转菜单列表
const menuList = computed(() => {
  return addPropsRecursive(props.routes)
});

/* ---------------- 平滑滚动到目标 ---------------- */
const smoothScrollTo = (targetIndex) => {
  const centerIndex = targetIndex - Math.floor(visibleCount.value / 2);
  const finalIndex = Math.max(0, Math.min(centerIndex, maxScroll.value));

  const start = scrollIndex.value;
  const distance = finalIndex - start;
  const duration = 300;

  let startTime = null;

  const animate = (t) => {
    if (!startTime) startTime = t;
    const progress = Math.min((t - startTime) / duration, 1);

    // easeOut
    const ease = 1 - Math.pow(1 - progress, 3);

    scrollIndex.value = Math.round(start + distance * ease);

    if (progress < 1) requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
};

// 切换子菜单展开/收起
const toggleMenu = (target) => {
  const closeAll = (list) => {
    list.forEach((item) => {
      if (item !== target) item.expand = false;
      if (item.children) closeAll(item.children);
    });
  };

  closeAll(menuList.value);
  target.expand = !target.expand;

  nextTick(() => {
    const index = flatMenu.value.findIndex((i) => i.id === target.id);
    if (index !== -1) {
      smoothScrollTo(index);
    }
  });
};


const flatMenu = computed(() => flattenMenu(menuList.value))
// 当前可见的节点
const visibleNodes = computed(() => {
  return flatMenu.value.slice(
    scrollIndex.value,
    scrollIndex.value + visibleCount.value
  );
});

/* ------------------ 最大滚动 ------------------ */
const maxScroll = computed(() =>
  Math.max(0, flatMenu.value.length - visibleCount.value)
);

// 计算节点在弧线上的位置
const getNodeStyle = (index,item) => {
  if (!pathReady.value || !mainPath.value) {
    return { top: "0px", left: "0px" };
  }
  const total = visibleNodes.value.length
  const percent = total <= 1 ? 0 : index / (total - 1)
  const point = mainPath.value.getPointAtLength(
    pathLength.value * percent
  );
  return {
    top: point.y + "px",
    left: point.x + "px",
    transform: `translateX(${item.level * 20}px)`,
    transition: "all 0.4s cubic-bezier(.25,.8,.25,1)",
  };
};

// ----- 鼠标拖动滚动逻辑 -----
const isDragging = ref(false);
const dragStartY = ref(0);
const dragStartScroll = ref(0);
const dragThreshold = 5; // 移动超过5px才视为拖动，否则认为是点击
const lastMouseDown = { x: 0, y: 0 };
const lastMouseUp = { x: 0, y: 0 };

const startDrag = (e) => {
  if (e.button !== 0) return; // 仅左键
  e.preventDefault();
  // 记录按下位置
  lastMouseDown.x = e.clientX;
  lastMouseDown.y = e.clientY;
  // 初始化拖动状态
  isDragging.value = true;
  dragStartY.value = e.clientY;
  dragStartScroll.value = scrollIndex.value;

  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("mouseup", onDragEnd);
};

const onDragMove = (e) => {
  if (!isDragging.value) return;
  e.preventDefault();

  const currentY = e.clientY;
  const deltaY = currentY - dragStartY.value;

  const itemHeight = 30;
  const deltaIndex = Math.round(deltaY / itemHeight);
  let newScroll = dragStartScroll.value - deltaIndex;

  newScroll = Math.max(0, Math.min(newScroll, maxScroll.value));
  scrollIndex.value = newScroll;
};

const onDragEnd = (e) => {
  if (!isDragging.value) return;
  // 记录松开位置
  lastMouseUp.x = e.clientX;
  lastMouseUp.y = e.clientY;

  isDragging.value = false;
  window.removeEventListener("mousemove", onDragMove);
  window.removeEventListener("mouseup", onDragEnd);
};

// 点击菜单项（判断是否为真实点击，排除拖动）
const clickMenu = (item, index) => {
  // 计算按下和松开的距离，若超过阈值则认为是拖动，不触发点击
  const distance = Math.hypot(
    lastMouseUp.x - lastMouseDown.x,
    lastMouseUp.y - lastMouseDown.y
  );
  if (distance > dragThreshold) {
    // 拖动操作，忽略点击
    return;
  }

  if (item.children && item.children.length) {
    toggleMenu(item);
  } else {
    // router.push(item.path); // 如需跳转请取消注释
  }
};

// 定位当前路由到视野中央
const locateActive = () => {
  const index = flatMenu.value.findIndex((i) => i.path === activePath.value);
  if (index !== -1) {
    scrollIndex.value = Math.max(index - visibleCount.value / 2, 0);
  }
};

/* 滚轮 */
const onWheel = (e) => {

  if (e.deltaY > 0) {
    scrollIndex.value = Math.min(
      scrollIndex.value + 1,
      maxScroll.value
    )
  } else {
    scrollIndex.value = Math.max(
      scrollIndex.value - 1,
      0
    )
  }
}

// 初始化：获取路径长度并定位
onMounted(async () => {
  await nextTick();
  if (mainPath.value) {
    pathLength.value = mainPath.value.getTotalLength();
    pathReady.value = true;
  }
  locateActive();
});

watch(() => props.routes, (newData) => {
  console.log("routes---newData", newData)
}, {
  immediate: true,
  deep: true
})
</script>

<style scoped>
.arc-menu {
  position: relative;
  width: 340px;
  height: 100%;
  overflow: hidden;
  user-select: none;
  /* 防止拖动时选中文字 */
  cursor: grab;
  background: url("@/assets/img/arc-menu-bg.png") no-repeat;
  background-size: 100% 100%;
}

.arc-menu.dragging {
  cursor: grabbing;
}

/* 子菜单样式 */
.sub-menu {
  /* position: absolute;
  left: 140px;
  top: -10px;
  background: rgba(0, 40, 80, 0.8); */
  margin-left: 47px;
  border-radius: 6px;
  padding: 6px 0;
  backdrop-filter: blur(6px);
  animation: menuFade 0.25s;
  z-index: 10;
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

/* SVG 轨道 */
.arc-svg {
  position: absolute;
  width: 100%;
  height: 100%;
}

.arc-path {
  fill: none;
  stroke: #25caff;
  stroke-width: 2;
  filter: drop-shadow(0 0 8px #25caff);
}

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

/* 单个节点 */
.arc-node {
  position: absolute;
  /* transform: translateX(-22px); */
  transition: all 0.35s;
  cursor: pointer;
  pointer-events: auto;
  transform: translateX(calc(var(--level, 0) * 20px));
}

.arc-node-menu {
  display: flex;
  align-items: center;
}

/* 圆形 */
.node-circle {
  width: 46px;
  height: 46px;
  border-radius: 50%;

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 6px #00cfff;
  }

  50% {
    box-shadow: 0 0 18px #00cfff;
  }

  100% {
    box-shadow: 0 0 6px #00cfff;
  }
}

/* 标签 */
.node-label {
  margin-left: 14px;
  padding: 6px 18px;
  color: white;
  background: rgba(30, 110, 200, 0.6);
  border-radius: 4px;
  font-size: 14px;
  white-space: nowrap;
  transition: background 0.3s;
}

/* 激活状态 */
.arc-node.active .node-circle {
  background: linear-gradient(#ffd54f, #ff7a00);
  box-shadow: 0 0 14px #ff9800;
}

.arc-node.active .node-label {
  background: linear-gradient(90deg, #ff9800, #ff5a00);
}

/* 悬停放大 */
.arc-node:hover {
  /* transform: translateX(-22px) scale(1.1); */
}

/* 子菜单动画 */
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

/* 可自定义的设计图样式变量，请根据实际设计图调整以下值 */
:root {
  --arc-color-primary: #25caff;
  --arc-color-active: #ff9800;
  --arc-node-size: 42px;
  --arc-label-bg: rgba(30, 110, 200, 0.6);
  --arc-label-active-bg: linear-gradient(90deg, #ff9800, #ff5a00);
}
/* 节点动画 */
.arc-move,
.arc-enter-active,
.arc-leave-active {
  transition: all 0.4s cubic-bezier(.25,.8,.25,1);
}

.arc-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.arc-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

/* 抽屉感（子节点视觉） */
.arc-node {
  position: absolute;
}

/* hover 微动效 */
.arc-node:hover {
  transform: scale(1.05);
}
</style>