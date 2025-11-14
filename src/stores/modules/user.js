import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore(
  'userStore',
  () => {
    const userInfo = ref({})
    // 设置用户信息
    const setUserInfo = (value) => {
      userInfo.value = value
    }
    // 移除用户信息

    return {
      userInfo,
      setUserInfo
    }
  },
  {
    key: 'UserInfo',
    persist: true
  }
)
