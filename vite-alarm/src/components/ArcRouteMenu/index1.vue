<template>
  <div
    class="arc-menu"
    @wheel.prevent="onWheel"
    @mousedown="onMouseDown"
    @mousemove="onMouseMove"
    @mouseup="onMouseUp"
    @mouseleave="onMouseUp"
  >
    <!-- 弧形轨道 -->
    <svg class="arc-svg" viewBox="0 0 260 900">
      <path ref="mainPath" class="arc-path" d="M200 40 Q20 450 200 860" />
      <path class="arc-dash" d="M170 80 Q60 450 170 820" />
    </svg>

    <!-- 节点 -->
    <div class="node-layer">
      <div
        v-for="(item,index) in visibleNodes"
        :key="item.path"
        class="arc-node"
        :class="{active:item.path===activePath}"
        :style="getNodeStyle(index)"
      >
        <div class="node-circle" @click="clickMenu(item)"></div>

        <div class="node-label" @click="clickMenu(item)">
          {{ item?.meta?.title }}
        </div>

        <!-- 子菜单 -->
        <div v-if="item.expand && item.children" class="sub-menu">
          <div
            v-for="child in item.children"
            :key="child.path"
            class="sub-menu-item"
            @click="router.push(child.path)"
          >
            {{ child?.meta?.title }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref,reactive,computed,onMounted,nextTick} from "vue"
import {useRouter,useRoute} from "vue-router"
import { mainRoutes } from "@/router/index"

const props = defineProps({
  routes:{
    type:Array,
    default:()=>[]
  }
})

const router = useRouter()
const route = useRoute()

const mainPath = ref(null)
const pathLength = ref(0)

const visibleCount = 6
const scrollIndex = ref(0)

const isDragging = ref(false)
const startY = ref(0)
const startIndex = ref(0)

const activePath = computed(()=>route.path)

/* 菜单数据 */
const menuList = reactive(
  mainRoutes.map(r=>({
    ...r,
    expand:false
  }))
)

/* 可见菜单 */
const visibleNodes = computed(()=>{

  return menuList.slice(
    scrollIndex.value,
    scrollIndex.value+visibleCount
  )

})

/* 节点位置 */
const getNodeStyle=(index)=>{

  if(!mainPath.value) return {}

  const percent = index/(visibleCount-1)

  const point = mainPath.value.getPointAtLength(
    pathLength.value*percent
  )

  return{
    top:point.y+"px",
    left:point.x+"px"
  }

}

/* 点击菜单 */
const clickMenu=(item)=>{

  if(item.children && item.children.length){

    menuList.forEach(i=>{
      if(i!==item) i.expand=false
    })

    item.expand=!item.expand

  }else{

    router.push(item.path)

  }

}

/* 滚轮滚动 */
const onWheel=(e)=>{

  if(e.deltaY>0){

    scrollIndex.value=Math.min(
      scrollIndex.value+1,
      menuList.length-visibleCount
    )

  }else{

    scrollIndex.value=Math.max(
      scrollIndex.value-1,
      0
    )

  }

}

/* 鼠标拖动 */
const onMouseDown=(e)=>{

  if(e.button!==0) return

  isDragging.value=true

  startY.value=e.clientY

  startIndex.value=scrollIndex.value

}

const onMouseMove=(e)=>{

  if(!isDragging.value) return

  const delta=e.clientY-startY.value

  const step=Math.floor(delta/40)

  scrollIndex.value=Math.max(
    0,
    Math.min(
      startIndex.value-step,
      menuList.length-visibleCount
    )
  )

}

const onMouseUp=()=>{

  isDragging.value=false

}

/* 定位当前路由 */
const locateActive=()=>{

  menuList.forEach(parent=>{

    if(parent.children){

      const child=parent.children.find(
        c=>c.path===route.path
      )

      if(child){

        parent.expand=true

      }

    }

  })

}

/* 初始化 */
onMounted(async()=>{

  await nextTick()

  if(mainPath.value){

    pathLength.value=mainPath.value.getTotalLength()

  }

  locateActive()

})
</script>

<style scoped>

.arc-menu{
  position:relative;
  width:260px;
  height:100%;
  overflow:hidden;
  user-select:none;
}

/* svg */

.arc-svg{
  position:absolute;
  width:100%;
  height:100%;
}

/* 主轨道 */

.arc-path{
  fill:none;
  stroke:#25caff;
  stroke-width:2;
  filter:drop-shadow(0 0 8px #25caff);
}

/* 虚线 */

.arc-dash{
  fill:none;
  stroke:#ffffff70;
  stroke-width:2;
  stroke-dasharray:8 8;
  animation:dashMove 10s linear infinite;
}

@keyframes dashMove{
  to{
    stroke-dashoffset:-200;
  }
}

/* 节点层 */

.node-layer{
  position:absolute;
  width:100%;
  height:100%;
}

/* 节点 */

.arc-node{
  position:absolute;
  display:flex;
  align-items:center;
  transform:translate(-50%,-50%);
  transition:all .35s;
}

/* 圆 */

.node-circle{
  width:42px;
  height:42px;
  border-radius:50%;
  background:linear-gradient(#3de1ff,#007aff);
  box-shadow:0 0 12px #00cfff;
  animation:pulse 2s infinite;
  cursor:pointer;
}

@keyframes pulse{
  0%{box-shadow:0 0 6px #00cfff}
  50%{box-shadow:0 0 18px #00cfff}
  100%{box-shadow:0 0 6px #00cfff}
}

/* 标签 */

.node-label{
  margin-left:14px;
  padding:6px 18px;
  color:white;
  background:rgba(30,110,200,.6);
  border-radius:4px;
  white-space:nowrap;
  cursor:pointer;
}

/* 选中 */

.arc-node.active .node-circle{
  background:linear-gradient(#ffd54f,#ff7a00);
  box-shadow:0 0 14px #ff9800;
}

.arc-node.active .node-label{
  background:linear-gradient(90deg,#ff9800,#ff5a00);
}

/* 子菜单 */

.sub-menu{
  /* position:absolute;
  left:140px;
  top:-10px;
  background:rgba(0,40,80,.9);
  border-radius:6px; */
  padding:6px 0;
  animation:menuFade .25s;
}

.sub-menu-item{
  padding:8px 18px;
  color:white;
  cursor:pointer;
  white-space:nowrap;
}

.sub-menu-item:hover{
  background:#0b6cff;
}

@keyframes menuFade{
  from{
    opacity:0;
    transform:translateX(-10px);
  }
  to{
    opacity:1;
    transform:translateX(0);
  }
}

</style>