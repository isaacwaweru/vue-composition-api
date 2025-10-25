<script setup>
import { ref, isRef, isReactive, reactive, toRefs } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCounterStore } from '@/stores/counter'
import { useCounter } from '@/hooks/counter'
import TestProps from '@/components/TestProps.vue'

// Components
const name = ref('Isaac Waweru')
function greet(user) {
  console.log(user)
}

// Hooks (Composables)
const { count, double, increment: inc } = useCounter()

// Routing
const route = useRoute()
console.log(route.params.user)
const router = useRouter()
function goBack() {
  router.push({ name: 'home' })
}

// Store
const store = useCounterStore()

// Verify Reactivity
const num = ref(0)
console.log('isRef', isRef(num))

const accounts = reactive({
  checking: 900,
  savings: 400,
})
console.log('isReactive', isReactive(accounts))

// toRefs
const { checking } = toRefs(accounts)
</script>

<template>
  <div>
    <h2>Composition API Counter</h2>
    <test-props :name="name" @submit="greet" />
    <p>Count: {{ count }} | Double: {{ double }}</p>
    <p><button @click="inc">Increment</button></p>
    <button @click.prevent="goBack">Back home</button>

    <p>{{ store.counter }}</p>
    <p>{{ store.doubleCount }}</p>
    <button type="button" @click.prevent="store.increment">Press Store</button>
    <p>toRefs: {{ checking }}</p>
  </div>
</template>

<!-- <script setup>
import { ref, computed, watch } from 'vue'
import TestProps from '@/components/TestProps.vue'

const name = ref('Isaac Waweru')

const count = ref(0)

const double = computed(() => count.value * 2)

function increment() {
  increase()
}

function increase() {
  count.value++
}

function greet(user) {
  console.log(user)
}

watch(count, (newVal, oldVal) => {
  console.log(`Count changed from ${oldVal} -> ${newVal}`)
})
</script> -->
