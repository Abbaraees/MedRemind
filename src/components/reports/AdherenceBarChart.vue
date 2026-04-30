<template>
  <div class="chart-container">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Bar } from 'vue-chartjs';
import { 
  Chart as ChartJS, 
  Title, 
  Tooltip, 
  Legend, 
  BarElement, 
  CategoryScale, 
  LinearScale 
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default {
  name: 'AdherenceBarChart',
  components: { Bar },
  props: {
    data: { type: Array, required: true },
    labels: { type: Array, required: true }
  },
  computed: {
    chartData() {
      return {
        labels: this.labels,
        datasets: [{
          label: 'Adherence %',
          data: this.data,
          backgroundColor: this.data.map(val => {
            if (val >= 90) return '#27AE60';
            if (val >= 75) return '#2E75B6';
            if (val >= 50) return '#E67E22';
            return '#E74C3C';
          }),
          borderRadius: 8,
          borderSkipped: false
        }]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1A3C6E',
            titleFont: { size: 12 },
            bodyFont: { size: 14, weight: 'bold' },
            padding: 10,
            displayColors: false,
            callbacks: {
              label: (context) => `${context.parsed.y}% Compliance`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: { display: false },
            ticks: { font: { size: 10 }, stepSize: 25 }
          },
          x: {
            grid: { display: false },
            ticks: { font: { size: 10, weight: '600' } }
          }
        }
      }
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 200px;
  width: 100%;
}
</style>
