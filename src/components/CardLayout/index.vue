<script setup>
import { defineProps } from 'vue'
defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="dashboard">
    <p class="dashboard-title">{{ title }}</p>
    <div>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  padding: 24px;
  background-color: var(--bg-color, #f5f7fa);
  overflow-y: auto; /* 内容超出时自动添加滚动条 */
  height: 100%; /* 占满父容器高度 */
  box-sizing: border-box; /* 确保padding不影响高度计算 */
}

.dashboard-title {
  font-size: 24px;
  margin-top: 0;
  /* margin-bottom: 24px; */
  color: var(--text-color, #303133);
}

.stat-grid {
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.stat-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: transform 0.2s;
}
.stat-card:hover {
  transform: translateY(-3px);
}
.stat-icon {
  font-size: 32px;
  color: #409eff;
}
</style>
