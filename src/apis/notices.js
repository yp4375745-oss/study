import request from '@/utils/request'

export const noticeAPI = () => {
  return request.get('/notifications?pageSize=8')
}
