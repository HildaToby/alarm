<template>
  <div class="layout-header">
    <div class="header-left">
      <div class="header-left-title">
      </div>
    </div>
    <div class="header-right">
      <div class="header-right-menu">
        <div class="header-right-menu-item">
          <theme-color-select></theme-color-select>
          <go-theme-select></go-theme-select>
          <go-user-info></go-user-info>
          <!-- <n-button ghost type="primary" @click="goBack" style="margin-left: 10px;">
            <span>
              返回
            </span>
          </n-button> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { GoThemeSelect } from '@/components/GoThemeSelect'
import { setHtmlTheme } from '@/utils'
import { useDesignStore } from '@/store/modules/designStore/designStore'
import { ThemeColorSelect } from '@/components/Pages/ThemeColorSelect'
import { GoUserInfo } from '@/components/GoUserInfo'

const router = useRouter()
const designStore = useDesignStore()

// 初始化主题
setHtmlTheme()
const goBack = () => {
  router.push({
    path: '/project/items'
  })
}
</script>

<style scoped lang="scss">
@import '@/styles/common/mixins/mixins.scss';

.layout-header {
  position: fixed;
  top: 0;
  width: 100%;
  height: 60px;
  @include fetch-bg-color('background-color2');
  @include fetch-theme-custom('box-shadow', 'box-shadow');
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  -webkit-user-select: none;
  user-select: none;
  box-sizing: border-box;
}

.header-left {
  .header-left-title {
    display: flex;
    align-items: center;
    @include fetch-theme('color');

    img {
      height: 36px;
    }

    i {
      margin-left: 10px;
      font-size: 24px;
      font-weight: bold;
      letter-spacing: .1em;
      color: #5DA8C1;
    }
  }
}

.header-right {
  .header-right-menu {
    display: flex;
    justify-content: center;
    align-items: center;

    .header-right-menu-item {
      display: flex;
      align-items: center;
      padding: 0 10px;
      cursor: pointer;

      .header-right-menu-item-user {
        width: 40px;
        height: 40px;
        line-height: 40px;
        background-color: #409eff;
        border-radius: 50%;
        font-size: 16px;
        text-align: center;
        color: #fff;
      }
    }
  }
}
</style>
