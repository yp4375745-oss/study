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
2. 静态路由搭建
3. 创建公共组件CardLayout 用于二级页面布局 
3.1 prop: title 页面标题
3.2 默认插槽

### 首页制作