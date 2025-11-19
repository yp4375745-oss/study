import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import ErrPage from '@/views/Error/index.vue'
import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'

const routes = [
  { path: '/', component: Login },
  {
    path: '/layout',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: '/home',
        component: () => import('@/views/Home/index.vue'),
        meta: { title: '首页', auth: '1' }
      },
      {
        path: '/setting',
        component: () => import('@/views/Setting/index.vue'),
        meta: { title: '系统设置', auth: '1' }
      },
      {
        path: '/user',
        component: () => import('@/views/User/index.vue'),
        meta: { title: '用户设置', auth: '1' }
      },
      {
        path: '/teacher',
        component: () => import('@/views/Teacher/index.vue'),
        meta: { title: '教师管理', auth: '1' }
      },
      {
        path: '/student',
        component: () => import('@/views/Student/index.vue'),
        meta: { title: '学生管理', auth: '1' }
      },
      {
        path: '/score',
        component: () => import('@/views/Score/ScoreList.vue'),
        meta: { title: '成绩列表', auth: '1' }
      },
      {
        path: '/score/statistics',
        component: () => import('@/views/Score/ScoreStatatics.vue'),
        meta: { title: '成绩统计', auth: '1' }
      },
      {
        path: '/sign',
        component: () => import('@/views/Attendance/AttendanceSign.vue'),
        meta: { title: '学生签到', auth: '1' }
      },
      {
        path: '/leave/list',
        component: () => import('@/views/Attendance/AttendanceList.vue'),
        meta: { title: '请假记录', auth: '1' }
      },
      {
        path: '/leave',
        component: () => import('@/views/Attendance/AttendanceLeave.vue'),
        meta: { title: '请假申请', auth: '1' }
      },
      {
        path: '/leave/approve',
        component: () => import('@/views/Attendance/AttendanceAprove.vue'),
        meta: { title: '请假审批', auth: '1' }
      },
      {
        path: '/leave/statistics',
        component: () => import('@/views/Attendance/AttendanceStatistic.vue'),
        meta: { title: '请假统计', auth: '1' }
      },
      {
        path: '/course',
        component: () => import('@/views/Course/CourseList.vue'),
        meta: { title: '课程列表', auth: '1' }
      },
      {
        path: '/courses/schedule',
        component: () => import('@/views/Course/CourseSchedule.vue'),
        meta: { title: '课表', auth: '1' }
      },
      {
        path: '/courses/adjust',
        component: () => import('@/views/Course/CourseAdjust.vue'),
        meta: { title: '调课申请', auth: '1' }
      },
      {
        path: '/courses/approve',
        component: () => import('@/views/Course/CourseApprove.vue'),
        meta: { title: '调课审批', auth: '1' }
      }
    ]
  },
  { path: '/:pathMatch(.*)*', component: ErrPage }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach(async (to) => {
  const { userInfo } = JSON.parse(localStorage.getItem('userStore')) || {}
  const token = userInfo?.token || ''
  if (to.path !== '/' && !token) {
    ElMessage({
      type: 'error',
      message: '请先登录',
      duration: 2000
    })
    // 将用户重定向到登录页面
    return '/'
  }
})

export default router
export { routes }
