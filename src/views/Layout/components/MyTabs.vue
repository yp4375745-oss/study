<script setup>
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTabsStore } from '@/stores'

const tabsStore = useTabsStore()
const route = useRoute()
const router = useRouter()
// const { tabs, activeName } = storeToRefs(tabsStore)

// watch(
//   () => route.fullPath,
//   () => {
//     const currentTab = route.fullPath
//     const currentTabName = route.meta.title || currentTab || '未命名'
//     // 判断当前tab是否存在，如果不存在则添加
//     tabsStore.addTab({
//       name: currentTab,
//       label: currentTabName
//     })
//   },
//   {
//     immediate: true
//   }
// )
// console.log(router, route.fullPath)
watch(
  () => route.fullPath,
  () => {
    const index = tabsStore.tabs.findIndex(
      (item) => item.name === route.fullPath
    )
    tabsStore.setActiveName(route.fullPath)
    if (index !== -1) {
      router.push(route.fullPath)
      return
    }
    const newTab = { title: route.meta.title, name: route.fullPath || '未命名' }
    tabsStore.addTabs(newTab)
  }
)
const handleClick = (tab) => {
  router.push(tab.props.name)
}
const handleRemove = (name) => {
  if (tabsStore.tabs.length === 1) {
    return
  }
  tabsStore.removeTabs(name)
  router.push(tabsStore.activeName)
}
</script>

<template>
  <el-tabs
    type="card"
    closable
    v-model="tabsStore.activeName"
    @tab-remove="handleRemove"
    @tab-click="handleClick"
  >
    <el-scrollbar>
      <div class="scrollbar-flex-content">
        <el-tab-pane
          v-for="item in tabsStore.tabs"
          :key="item.name"
          :label="item.title"
          :name="item.name"
        >
        </el-tab-pane>
      </div>
    </el-scrollbar>
  </el-tabs>
  <br />
</template>

<style scoped>
.demo-tabs > .el-tabs__content {
  /* padding: 32px; */
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
.scrollbar-flex-content {
  display: flex;
  width: fit-content;
}
.scrollbar-demo-item {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 50px;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
  background: var(--el-color-danger-light-9);
  color: var(--el-color-danger);
}
</style>
