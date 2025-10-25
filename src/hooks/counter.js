// counter.js
import { ref, computed, watch } from 'vue'

export function useCounter() {
  const count = ref(0)

  const double = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  watch(count, (newVal, oldVal) => {
    console.log(`Count changed from ${oldVal} -> ${newVal}`)
  })

  return { count, double, increment }
}
