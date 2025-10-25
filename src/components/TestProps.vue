<script setup>
import { computed } from 'vue'
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const firstName = computed(() => props.name.split(' ')[0])

const emit = defineEmits(['inFocus', 'submit'])

function buttonClick() {
  emit('submit', { name: 'Isaac', email: 'waweru@gmail.com' })
}
</script>

<template>
  <div>
    <p>{{ name }}</p>
    <p>{{ firstName }}</p>
    <button @click.prevent="buttonClick">Submit</button>
  </div>
</template>
