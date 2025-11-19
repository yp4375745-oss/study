<script setup>
import { getAdminDashboardAPI } from '@/apis/dashboard'
import {
  ChatLineRound,
  User,
  Document,
  ChatSquare
} from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import ScoreDistribution from './Charts/ScoreDistribution.vue'
import AttendanceTrend from './Charts/AttendanceTrend.vue'
import { noticeAPI } from '@/apis/notices'
// import TodoList from './TodoList.vue'

const boardData = ref({})
const scoreDistribution = ref({})
const attendanceTrend = ref([])
const noticeList = ref([])
const getBoard = async () => {
  const res = await getAdminDashboardAPI()
  console.log(res.data)
  scoreDistribution.value = res.data.scoreDistribution
  boardData.value = res.data
  attendanceTrend.value = res.data.attendanceTrend
}
const getNotice = async () => {
  const res = await noticeAPI()
  noticeList.value = res.data.list
}
onMounted(() => {
  getBoard()
  getNotice()
})
</script>

<template>
  <CardLayout title="首页数据看板">
    <div>
      <el-row
        class="bgc-white"
        :gutter="16"
        style="height: 100px; align-items: center"
      >
        <el-col
          :xs="24"
          :sm="12"
          :md="6"
          class="text-center mb-4"
          style="display: flex; justify-content: center"
        >
          <el-statistic title="学生总数" :value="boardData.studentCount">
            <template #prefix>
              <el-icon style="vertical-align: -0.125em">
                <User />
              </el-icon>
            </template>
          </el-statistic>
        </el-col>
        <el-col
          :xs="24"
          :sm="12"
          :md="6"
          class="text-center mb-4"
          style="display: flex; justify-content: center"
        >
          <el-statistic :value="boardData.avgScore" title="平均成绩">
            <template #suffix>分</template>
          </el-statistic>
        </el-col>
        <el-col
          :xs="24"
          :sm="12"
          :md="6"
          class="text-center mb-4"
          style="display: flex; justify-content: center"
        >
          <el-statistic title="不及格人数" :value="boardData.lowScoreCount" />
        </el-col>
        <el-col
          :xs="24"
          :sm="12"
          :md="6"
          class="text-center mb-4"
          style="display: flex; justify-content: center"
        >
          <el-statistic title="今日缺勤数" :value="boardData.absentToday">
            <template #suffix>
              <el-icon style="vertical-align: -0.125em">
                <ChatLineRound />
              </el-icon>
            </template>
          </el-statistic>
        </el-col>
      </el-row>

      <el-row :gutter="20" style="margin-top: 20px; min-height: 150px">
        <el-col :span="8">
          <div
            class="bgc-white"
            style="
              width: 100%;
              border: none;
              display: flex;
              justify-content: space-around;
              align-items: center;
            "
          >
            <div style="font-size: 20px">
              平均出勤率: {{ boardData.attendanceRate }}%
            </div>
            <div style="">
              <el-progress type="circle" :stroke-width="20" :percentage="100" />
            </div>
          </div>

          <div
            style="
              width: 100%;
              min-height: 130px;
              border: none;
              display: flex;
              justify-content: space-around;
              align-items: center;
              margin-top: 20px;
              background-color: #6eb6ff;
              border-radius: 20px;
            "
          >
            <div style="font-size: 20px; color: #fff">
              待审批请假数: {{ boardData.attendanceRate }}
            </div>
            <div style="">
              <el-icon size="50px" color="#fff"><Document /></el-icon>
            </div>
          </div>
        </el-col>
        <el-col :span="8" style="box-sizing: border-box">
          <div
            class="bgc-white"
            style="
              height: 100%;
              width: 100%;
              padding: 20px;
              position: relative;
              overflow: hidden;
            "
          >
            <!-- 装饰元素 -->
            <div class="pulse-decoration"></div>

            <div
              style="
                font-weight: 700;
                margin-bottom: 20px;
                position: relative;
                z-index: 1;
              "
            >
              <el-icon><User /></el-icon>访客记录
            </div>

            <!-- 访客统计信息 -->
            <div style="position: relative; z-index: 1; margin-bottom: 20px">
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  margin-bottom: 15px;
                "
              >
                <div style="text-align: center">
                  <el-statistic
                    :value="158"
                    :value-style="{ fontSize: '20px', color: '#409eff' }"
                  />
                  <div style="font-size: 12px; color: #909399; margin-top: 5px">
                    今日访客
                  </div>
                </div>
                <div style="text-align: center">
                  <el-statistic
                    :value="1254"
                    :value-style="{ fontSize: '20px', color: '#67c23a' }"
                  />
                  <div style="font-size: 12px; color: #909399; margin-top: 5px">
                    本周访客
                  </div>
                </div>
                <div style="text-align: center">
                  <el-statistic
                    :value="5621"
                    :value-style="{ fontSize: '20px', color: '#e6a23c' }"
                  />
                  <div style="font-size: 12px; color: #909399; margin-top: 5px">
                    本月访客
                  </div>
                </div>
              </div>
            </div>

            <!-- 最近访客列表 -->
            <div style="position: relative; z-index: 1">
              <div
                style="max-height: 180px; overflow-y: auto; font-size: 12px"
              ></div>
            </div>

            <!-- 访客增长趋势 -->
            <div
              style="
                margin-top: 15px;
                padding-top: 15px;
                border-top: 1px solid #f0f0f0;
                position: relative;
                z-index: 1;
              "
            >
              <div
                style="
                  margin-top: 50px;
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <span style="font-size: 14px; color: #606266">访客增长率</span>
                <span style="font-size: 14px; color: #67c23a">+12.5%</span>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="8" class="bgc-white">
          <div style="box-sizing: border-box; padding: 0 20px">
            <p style="font-weight: 700">
              <el-icon><ChatSquare /></el-icon>最新通知
            </p>
            <span
              style="
                width: 100%;
                height: 2px;
                display: block;
                margin-bottom: 12px;
                background-color: salmon;
              "
            ></span>
            <ul style="list-style: none; margin: 0; padding: 0">
              <li
                class="news-list"
                v-for="item in noticeList"
                :key="item.notificationId"
              >
                {{ item.title }}
              </li>
            </ul>
          </div>
        </el-col>
      </el-row>

      <el-row :gutter="20" style="margin-top: 20px; min-height: 350px">
        <el-col
          class="bgc-white"
          :span="8"
          style="display: flex; flex-direction: column; align-items: center"
        >
          <div>成绩分布</div>
          <ScoreDistribution
            :scoreDistribution="scoreDistribution"
          ></ScoreDistribution>
        </el-col>
        <el-col
          :span="16"
          class="bgc-white"
          style="display: flex; flex-direction: column; align-items: center"
        >
          <div>出勤率趋势（近5天）</div>
          <AttendanceTrend :attendanceTrend="attendanceTrend"></AttendanceTrend>
        </el-col>
      </el-row>
    </div>
  </CardLayout>
</template>

<style scoped lang="scss">
.bgc-white {
  background-color: #fff;
  border-radius: 20px;
  box-sizing: border-box;
}
.news-list {
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-bottom: 1px dashed #aeaeaee8;
  transition: all 0.3s;
  &::before {
    content: '✿';
    margin-right: 5px;
    color: #aeaeae;
    // transform: rotate(120deg);
    display: inline-block;
    transition: all 0.3s;
  }
  &:hover {
    color: salmon;
    cursor: pointer;
    border-bottom: 1px dashed salmon;
    &::before {
      color: salmon;
      transform: rotate(180deg);
    }
  }
}
</style>
