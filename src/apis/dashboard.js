import request from '@/utils/request'

/**
 * 获取管理员/老师端看板数据
 * @returns {Promise}
 */
export const getAdminDashboardAPI = () => {
  return request.get('/dashboard/admin')
}

/**
 * 获取学生端看板数据
 * @returns {Promise}
 */
export const getStudentDashboardAPI = () => {
  return request.get('/dashboard/student')
}

/**
 * 根据用户角色获取相应的看板数据
 * @param {string} role - 用户角色
 * @returns {Promise}
 */
export const getDashboardDataByRole = async (role) => {
  if (role === 'student') {
    return await getStudentDashboardAPI()
  } else {
    return await getAdminDashboardAPI()
  }
}
