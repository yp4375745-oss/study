<script setup>
import { useTabsStore } from '@/stores'
import { storeToRefs } from 'pinia'
import {
  Filter,
  Expand,
  House,
  User,
  Reading,
  Switch,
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

    <!-- <el-sub-menu index="1">
      <template #title>
        <el-icon><Reading /></el-icon>
        <span>教师管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/booklist">
          <el-icon><Memo /></el-icon>
          <span>教师列表</span>
        </el-menu-item>
        <el-menu-item index="/booklist/add">
          <el-icon><DocumentAdd /></el-icon>
          <span>添加教师</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-sub-menu> -->

    <el-menu-item index="/teacher">
      <el-icon><Reading /></el-icon>
      <template #title>教师管理</template>
    </el-menu-item>
    <el-menu-item index="/student">
      <el-icon><Filter /></el-icon>
      <template #title>学生管理</template>
    </el-menu-item>

    <el-sub-menu index="1">
      <template #title>
        <el-icon><Switch /></el-icon>
        <span>成绩管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/score">
          <el-icon><Tickets /></el-icon>
          <span>成绩列表</span>
        </el-menu-item>
        <el-menu-item index="/score/statistics">
          <el-icon><Tickets /></el-icon>
          <span>成绩统计</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-sub-menu>

    <el-sub-menu index="2">
      <template #title>
        <el-icon><Switch /></el-icon>
        <span>考勤管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/sign">
          <el-icon><Tickets /></el-icon>
          <span>学生签到</span>
        </el-menu-item>
        <el-menu-item index="/leave/list">
          <el-icon><Tickets /></el-icon>
          <span>请假列表</span>
        </el-menu-item>
        <el-menu-item index="/leave">
          <el-icon><Tickets /></el-icon>
          <span>请假申请</span>
        </el-menu-item>
        <el-menu-item index="/leave/approve">
          <el-icon><Tickets /></el-icon>
          <span>请假审批</span>
        </el-menu-item>
        <el-menu-item index="/leave/statistics">
          <el-icon><Tickets /></el-icon>
          <span>统计</span>
        </el-menu-item>
      </el-menu-item-group>
    </el-sub-menu>

    <el-sub-menu index="3">
      <template #title>
        <el-icon><Switch /></el-icon>
        <span>课程管理</span>
      </template>
      <el-menu-item-group>
        <el-menu-item index="/course">
          <el-icon><Tickets /></el-icon>
          <span>课程列表</span>
        </el-menu-item>
        <el-menu-item index="/courses/schedule">
          <el-icon><Tickets /></el-icon>
          <span>课程表</span>
        </el-menu-item>
        <el-menu-item index="/courses/adjust">
          <el-icon><Tickets /></el-icon>
          <span>调课申请</span>
        </el-menu-item>
        <el-menu-item index="/courses/approve">
          <el-icon><Tickets /></el-icon>
          <span>调课审批</span>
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
