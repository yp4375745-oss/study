import { ref } from 'vue'
import { defineStore } from 'pinia'
export const useTabsStore = defineStore(
  'tabs',
  () => {
    const activeName = ref('/home')
    const isCollapsed = ref(false)
    const tabs = ref([
      {
        title: '首页',
        name: '/home'
      }
    ])

    const addTabs = (data) => {
      tabs.value.push(data)
    }
    const removeTabs = (name) => {
      const index = tabs.value.findIndex((item) => item.name === name)
      tabs.value.splice(index, 1)
      activeName.value = tabs.value[index !== 0 ? index - 1 : index].name
    }
    const setCollapsed = () => {
      isCollapsed.value = !isCollapsed.value
    }
    const setActiveName = (name) => {
      activeName.value = name
    }

    return {
      tabs,
      addTabs,
      removeTabs,
      activeName,
      isCollapsed,
      setCollapsed,
      setActiveName
    }
  },
  {
    key: 'TABS',
    persist: true
  }
)
