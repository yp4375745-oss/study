<script setup>
import MyMenu from './components/MyMenu.vue'
import MyTabs from './components/MyTabs.vue'
import { useUserStore } from '@/stores'
import { storeToRefs } from 'pinia'
const userStore = useUserStore()
const { userInfo } = storeToRefs(userStore)
</script>

<template>
  <div class="common-layout" style="">
    <el-row class="row">
      <el-col :span="8" class="log">
        <img
          src="../../assets/images/微信图片_20251024233907_3954_188.png"
          width="40px"
          alt=""
        />
        <span>学生管理系统</span>
      </el-col>
      <el-col
        :span="8"
        style="display: flex; align-items: center; justify-content: center"
      >
        <span>欢迎您:{{ userInfo.userInfo?.name || '未登录用户' }}</span>
      </el-col>
      <el-col :span="8"> </el-col>
    </el-row>
    <el-container style="min-height: 92vh">
      <MyMenu></MyMenu>
      <el-container>
        <el-header style="padding: 0; height: 45px">
          <MyTabs></MyTabs>
        </el-header>
        <div class="router-view-container">
          <router-view />
        </div>
      </el-container>
    </el-container>
  </div>
</template>

<style lang="scss">
/* 全局样式：隐藏滚动条但保留滚动功能 */
::-webkit-scrollbar {
  display: none;
}

body {
  margin: 0;
  padding: 0;
  overflow: hidden;
}
</style>

<style scoped lang="scss">
.row {
  height: 40px;
  font-size: 18px;
  // line-height: 40px;
  padding: 0 20px;
}
.log {
  img,
  span {
    vertical-align: middle;
  }
}

.common-layout {
  height: 100vh;
  overflow: hidden;
}

.router-view-container {
  height: calc(100vh - 85px); /* 减去头部和导航高度 */
  overflow: hidden;
}
</style>
