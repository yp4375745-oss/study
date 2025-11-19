<script setup>
import { ref, defineProps, watch } from 'vue'
import * as echarts from 'echarts'
const prop = defineProps({
  scoreDistribution: {
    type: Object
  }
})
const chartDom = ref(null)
const chartInit = () => {
  const option = {
    tooltip: {
      trigger: 'item'
    },
    color: ['#ff994d', '#3fbe95', '#505372', 'red'],
    legend: {
      top: '5%',
      left: 'center'
    },
    series: [
      {
        name: '成绩分布',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true
        },
        data: [
          { value: prop.scoreDistribution.excellent, name: '优秀' },
          { value: prop.scoreDistribution.good, name: '良好' },
          { value: prop.scoreDistribution.pass, name: '及格' },
          { value: prop.scoreDistribution.fail, name: '不及格' }
        ]
      }
    ]
  }
  const myChart = echarts.init(chartDom.value)
  option && myChart.setOption(option)
}

watch(
  () => prop.scoreDistribution,
  () => {
    chartInit()
  }
)
</script>

<template>
  <div style="width: 100%; height: 100%" ref="chartDom"></div>
</template>
