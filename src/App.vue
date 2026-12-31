<template>
  <div>
    <h2>Counter: {{ count }}</h2>
    <button @click="count++">Increase +</button>
    <button @click="count--">Decrease -</button>
    <button @click="resetCount">Reset</button>
  </div>
</template>

<script setup>
// import ref function from vue
import { ref } from 'vue'
// use ref to define reactive data
const count = ref(0)

// click event handler for reset button
const resetCount = () => {
  count.value = 0
}
</script>