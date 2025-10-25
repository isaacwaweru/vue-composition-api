<template>
  <div>
    <h2>Options API Counter</h2>
    <p>Count: {{ count }} | Double: {{ double }}</p>
    <button @click.prevent="increment">Increment</button>
  </div>
</template>

<script>
export default {
  name: 'CounterOptions',
  data() {
    return {
      count: 0,
    }
  },
  computed: {
    double() {
      return this.count * 2
    },
  },
  methods: {
    increment() {
      this.count++
    },
  },
  watch: {
    count(newVal, oldVal) {
      console.log(`Count changed from ${oldVal} -> ${newVal}`)
    },
  },
}
</script>
