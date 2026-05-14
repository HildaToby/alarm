<template>
    <div class="home-container">
        <div class="slider">
            <!-- <ArcMenu :routes="adminRoutes"></ArcMenu> -->
             首页
        </div>
        <div class="main">
            <router-view></router-view>
        </div>
    </div>
</template>
<script setup>
import { adminRoutes } from "../../router";
import ArcMenu from "@/components/ArcMenu/index.vue"
</script>

<style lang="scss">
.home-container {
    display: flex;
    width: 100vw;
    height: 100vh;

    .slider {
        width: 300px;
        background: rgba(0, 0, 0, .5);
    }

    .main {
        margin-left: 20px;
        flex: 1;
        background: rgba(0, 0, 0, .5);
        border-radius: 8px;
    }
}
</style>