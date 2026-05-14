<template>
  <div>
    <div v-for="(child, index) in menu" :key="child.path + index">

      <!-- 叶子节点 -->
      <div
        class="sub-menu"
        v-if="!child.children || !child.children.length"
        @click.stop="clickMenu(child)"
      >
        <span>{{ child?.meta?.title }}</span>
      </div>

      <!-- 有子菜单 -->
      <div v-else class="sub-menu-item">

        <div class="sub-menu-title" @click.stop="clickMenu(child)">
          <span>{{ child?.meta?.title }}</span>
          <span class="arrow">
            {{ child.expand ? '▼' : '▶' }} {{ child.children?.length }}
          </span>
        </div>

        <!-- 递归 -->
        <sub-menu
          v-show="child.expand"
          :node="child"
          :menu="child.children"
          :path="child.path"
        />

      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue"

defineOptions({
  name: "SubMenu"
})

const props = defineProps({
  menu: {
    type: Array,
    default: () => []
  },
  path: {
    type: String,
    default: ""
  },
  node: {
    type: Object,
    default: () => ({})
  }
})

const clickMenu = (item) => {
  console.log("clickMenu", item)

  if (item.children && item.children.length) {
    toggleMenu(item)
  } else {
    console.log("跳转", item.path)
    // router.push(item.path)
  }
}

const toggleMenu = (item) => {
  props.menu.forEach((i) => {
    if (i !== item) {
      i.expand = false
    }
  })

  item.expand = !item.expand
}

const initMenu = (list)=>{
  list.forEach(i=>{
    i.expand = false
    if(i.children){
      initMenu(i.children)
    }
  })
}


 initMenu(props.menu)
</script>

<style scoped lang="scss">
.sub-menu {
  margin-left: 47px;
  border-radius: 6px;
  padding: 8px 16px;
  color: #fff;
  cursor: pointer;
}

.sub-menu-item {
  margin-left: 47px;
  color: #fff;
}

.sub-menu-title {
  padding: 8px 16px;
  cursor: pointer;
}

.arrow {
  margin-left: 6px;
}

.sub-menu-title:hover,
.sub-menu:hover {
  background: #0b6cff;
}
</style>