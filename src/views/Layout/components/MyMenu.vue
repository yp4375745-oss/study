<script setup>
import { useTabsStore } from '@/stores'
import { storeToRefs } from 'pinia'
import {
  Filter,
  Expand,
  House,
  User,
  Reading,
  Memo,
  EditPen,
  DocumentAdd,
  Switch,
  Check,
  Tickets,
  Setting,
  Fold
} from '@element-plus/icons-vue'

const tabsStore = useTabsStore()
const { isCollapsed } = storeToRefs(tabsStore)
const changeShow = () => {
  tabsStore.setCollapsed()
}
</script>

<template>
  <el-menu
    :default-active="$route.fullPath"
    class="el-menu-vertical-demo"
    :collapse="isCollapsed"
    router
  >
    <el-menu-item index="" @click="changeShow">
      <template #title> {{ isCollapsed ? '展开' : '隐藏' }} </template>
      <el-icon v-if="!isCollapsed"><Fold /></el-icon>
      <el-icon v-else><Expand style="" /></el-icon>
    </el-menu-item>
    <el-menu-item index="/home">
      <el-icon><House /></el-icon>
      <template #title>首页</template>
    </el-menu-item>

    <el-sub-menu index="1">
      <template #title>
        <el-icon><Reading /></el-icon>
        <span>图书管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/booklist">
          <el-icon><Memo /></el-icon>
          <span>图书列表</span>
        </el-menu-item>
        <el-menu-item index="/booklist/add">
          <el-icon><DocumentAdd /></el-icon>
          <span>添加图书</span>
        </el-menu-item>
        <el-menu-item index="/booklist/editor">
          <el-icon><EditPen /></el-icon>
          <span>编辑图书</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-sub-menu>

    <el-menu-item index="/test">
      <el-icon><Filter /></el-icon>
      <template #title>分类管理</template>
    </el-menu-item>

    <el-sub-menu index="2">
      <template #title>
        <el-icon><Switch /></el-icon>
        <span>借阅管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/borrow/list">
          <el-icon><Tickets /></el-icon>
          <span>借阅记录</span>
        </el-menu-item>
        <el-menu-item index="/borrow/return">
          <el-icon><Check /></el-icon>
          <span>归还</span>
        </el-menu-item>
        <el-menu-item index="/borrow/checkout">
          <el-icon><EditPen /></el-icon>
          <span>借书</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-sub-menu>

    <el-menu-item index="/user">
      <el-icon><User /></el-icon>
      <template #title>用户管理</template>
    </el-menu-item>

    <el-menu-item index="/setting">
      <el-icon><Setting /></el-icon>
      <template #title>系统设置</template>
    </el-menu-item>
  </el-menu>
</template>

<style>
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>
