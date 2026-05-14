<template>
    <div class="arc-node" :style="style">

        <div class="node-label" >
            <div @click="toggleMenu">{{ item.meta?.title }}</div>
            <!-- 子菜单 -->
            <div v-if="item.expand && item.children">

                <ArcMenuItem v-for="child in item.children" :key="child.path" :item="child" />

            </div>
        </div>



    </div>
</template>

<script setup>
import { useRouter } from "vue-router"
import { defineProps } from "vue"
import ArcMenuItem from "./ArcMenuItem.vue"

const router = useRouter()

const props = defineProps({
    item: Object,
    style: Object
})

const toggleMenu = () => {

    if (props.item.children) {

        props.item.expand = !props.item.expand

    } else {

        router.push(props.item.path)

    }

}
</script>

<style scoped>
.arc-node {
    display: flex;
    align-items: center;
}

/* 圆 */

.node-circle {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(#3de1ff, #007aff);
    box-shadow: 0 0 12px #00cfff;
    cursor: pointer;
}

/* 标签 */

.node-label {
    margin-left: 14px;
    padding: 6px 18px;
    color: white;
    border-radius: 4px;
    white-space: nowrap;
    cursor: pointer;
}

/* 子菜单 */

.sub-menu {
    position: absolute;
    left: 140px;
    top: -10px;
    background: rgba(0, 40, 80, .9);
    border-radius: 6px;
    padding: 6px 0;
}
</style>