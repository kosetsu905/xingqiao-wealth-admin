<template>
  <div>
    <svg-icon icon-class="question" @click="goto" />
  </div>
</template>

<script>
export default {
  name: 'PingtaiDoc',
  data() {
    return {
      // 修改后（如果文档地址需要变更）
      url: 'http://your-doc-site'
    }
  },
  methods: {
    goto() {
      window.open(this.url)
    }
  }
}
</script>
