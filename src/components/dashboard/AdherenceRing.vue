<template>
  <div class="ring-container">
    <canvas ref="ringCanvas" width="200" height="200" class="ring-canvas"></canvas>
    <div class="ring-content">
      <span class="percentage">{{ animatedPercentage }}%</span>
      <span class="label">{{ taken }} of {{ total }} taken</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdherenceRing',
  props: {
    percentage: { type: Number, default: 0 },
    taken: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
  data() {
    return {
      animatedPercentage: 0
    }
  },
  watch: {
    percentage(newVal) {
      this.animateRing(newVal);
      this.animateNumber(newVal);
    }
  },
  mounted() {
    this.animateRing(this.percentage);
    this.animateNumber(this.percentage);
  },
  methods: {
    animateNumber(target) {
      let current = this.animatedPercentage;
      const step = () => {
        if (current < target) {
          current++;
          this.animatedPercentage = current;
          requestAnimationFrame(step);
        } else if (current > target) {
          current--;
          this.animatedPercentage = current;
          requestAnimationFrame(step);
        }
      };
      step();
    },
    animateRing(target) {
      const canvas = this.$refs.ringCanvas;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 80;
      let currentVal = 0;

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background circle
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#EEF4FF';
        ctx.stroke();

        // Progress arc
        const startAngle = -0.5 * Math.PI;
        const endAngle = (currentVal / 100) * 2 * Math.PI + startAngle;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        
        let color = '#27AE60'; // success
        if (target < 50) color = '#E74C3C'; // danger
        else if (target < 85) color = '#E67E22'; // warning

        ctx.strokeStyle = color;
        ctx.stroke();

        if (currentVal < target) {
          currentVal++;
          requestAnimationFrame(draw);
        }
      };
      draw();
    }
  }
}
</script>

<style scoped>
.ring-container {
  position: relative;
  width: 200px;
  height: 200px;
  margin: var(--space-lg) auto;
}

.ring-canvas {
  width: 200px;
  height: 200px;
}

.ring-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.percentage {
  font-size: var(--text-3xl);
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
}

.label {
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-weight: 600;
  margin-top: 4px;
}
</style>
