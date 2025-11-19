<script setup>
import { loginAPI } from '@/apis/user'
import { ref } from 'vue'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const router = useRouter()
const locationOptions = [
  { label: '学生', value: 'student' },
  { label: '教师', value: 'teacher' },
  { label: '管理员', value: 'admin' }
]

const ruleFormRef = ref(null)
const form = ref({
  username: 'admin',
  password: '123456',
  role: 'admin'
})
const rules = {
  username: [
    { required: true, message: '请输入你的工号/学号', trigger: 'blur' },
    {
      pattern: /^[A-Za-z0-9]{4,12}$/,
      message: '请输入4-12位英文或数字',
      trigger: 'blur'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      pattern: /^[A-Za-z0-9]{4,12}$/,
      message: '请输入4-12位英文或数字',
      trigger: 'blur'
    }
  ]
}
const submit = async () => {
  await ruleFormRef.value.validate()
  const res = await loginAPI(form.value)
  userStore.setUserInfo(res.data)
  ElMessage({
    type: 'success',
    message: '登录成功',
    duration: 2000
  })
  setTimeout(() => {
    router.push('/home')
  }, 1000)
}
</script>

<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="4" style="height: 100vh"></el-col>
      <el-col
        :span="16"
        style="display: flex; align-items: center; justify-content: center"
      >
        <el-card style="max-height: 500px; width: 60%">
          <el-form
            ref="ruleFormRef"
            :rules="rules"
            label-position="top"
            label-width="auto"
            :model="form"
            style="max-width: 600px"
          >
            <el-form-item label="用户名：" style="" prop="username">
              <el-input
                v-model="form.username"
                size="large"
                placeholder="请输入学号/工号"
              />
            </el-form-item>
            <el-form-item label="密码：" prop="password">
              <el-input
                size="large"
                v-model="form.password"
                placeholder="请输入密码"
                show-password
                type="password"
              />
            </el-form-item>
            <el-form-item label="角色:" prop="role">
              <el-segmented
                v-model="form.role"
                size="large"
                :options="locationOptions"
              />
            </el-form-item>
            <el-form-item prop="location">
              <el-button
                style="width: 100%; height: 40px"
                type="primary"
                @click="submit"
                >登录</el-button
              >
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
      <el-col :span="4" style="color: black"></el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss"></style>
