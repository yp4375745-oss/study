## 项目安装

### 登录页功能
1.静态页面搭建，封装axios请求
1.1 封装api
export const loginAPI = (data) => {
  return request.post('/auth/login', data)
}

2.创建User仓库用于存放用户信息
2.1 设置用户信息
  const setUserInfo = (value) => {
    userInfo.value = value
  }

### layout home页面
1. layout home页面 路由配置
