<script setup>
import { ref, defineProps, watch } from 'vue'
import dayjs from 'dayjs'
import * as echarts from 'echarts'
const prop = defineProps({
  attendanceTrend: {
    type: Object
  }
})
const chartDom = ref(null)
const chartInit = () => {
  const option = {
    color: ['#505372', 'red', '#505372'],
    xAxis: {
      type: 'category',
      data: prop.attendanceTrend.time.map((time) => dayjs(time).format('MM-DD'))
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [10, 20, 50, 100, 20],
        type: 'bar'
      }
    ]
  }
  const myChart = echarts.init(chartDom.value)
  option && myChart.setOption(option)
}

watch(
  () => prop.attendanceTrend,
  () => {
    chartInit()
  }
)
</script>

<template>
  <div style="width: 100%; height: 100%" ref="chartDom"></div>
</template>
