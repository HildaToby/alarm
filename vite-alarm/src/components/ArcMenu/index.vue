<template>
  <div
    class="arc-menu"
    @wheel.prevent="onWheel"
  >
    <!-- 弧线 -->
    <svg class="arc-svg" viewBox="0 0 260 900">
      <!-- <path ref="mainPath" class="arc-path" d="M220 60 Q30 450 220 860" /> -->
      <path ref="mainPath" class="arc-path" d="M40 60 Q230 450 40 860" />
      <path class="arc-dash" d="M20 80 Q220 450 20 820" />
    </svg>

    <!-- 节点 -->
    <div class="node-layer">
      <ArcMenuItem
        v-for="(item,index) in visibleNodes"
        :key="item.path"
        :item="item"
        :style="getNodeStyle(index)"
      />
    </div>
  </div>
</template>

<script setup>
import {ref,reactive,computed,onMounted,nextTick} from "vue"
import ArcMenuItem from "./ArcMenuItem.vue"

const props = defineProps({
  routes:Array
})

const mainPath = ref(null)
const pathLength = ref(0)

const visibleCount = 10
const scrollIndex = ref(0)

const isDragging = ref(false)
const startY = ref(0)
const startIndex = ref(0)

const menuList = reactive(
  props.routes.map(i=>({
    ...i,
    expand:false
  }))
)

const visibleNodes = computed(()=>{
  return menuList.slice(
    scrollIndex.value,
    scrollIndex.value + visibleCount
  )
})

const getNodeStyle=(index)=>{

  if(!mainPath.value) return {}

  const percent = index/(visibleCount-1)

  const point = mainPath.value.getPointAtLength(
    pathLength.value * percent
  )

  const scale = 0.7 + percent * 0.6

  return{
    position:"absolute",
    top:point.y+"px",
    left:point.x+"px",
    transform:`translate(-50%,-50%)`
  }
}

const onWheel=(e)=>{

  if(e.deltaY>0){
    scrollIndex.value++
  }else{
    scrollIndex.value--
  }

  scrollIndex.value=Math.max(
    0,
    Math.min(
      scrollIndex.value,
      menuList.length-visibleCount
    )
  )
}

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

  scrollIndex.value=startIndex.value-step

}

const onMouseUp=()=>{
  isDragging.value=false
}

onMounted(async()=>{

  await nextTick()

  if(mainPath.value){
    pathLength.value = mainPath.value.getTotalLength()
  }

})
</script>

<style scoped>

.arc-menu{
  position:relative;
  width:260px;
  height:100%;
  overflow:hidden;
  /* transform:perspective(900px) rotateY(18deg); */
}

/* svg */

.arc-svg{
  position:absolute;
  width:100%;
  height:100%;
}

.arc-path{
  fill:none;
  stroke:#25caff;
  stroke-width:2;
}

.arc-dash{
  fill:none;
  stroke:#ffffff70;
  stroke-width:2;
  stroke-dasharray:8 8;
  animation:dash 10s linear infinite;
}

@keyframes dash{
  to{stroke-dashoffset:-200}
}

.node-layer{
  position:absolute;
  width:100%;
  height:100%;
}

</style>