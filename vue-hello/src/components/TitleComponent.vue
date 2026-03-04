<template>
  <p>
    <b>{{ title }}</b
    ><span v-text="content"></span>
  </p>
  <!-- 머시태시구문 지시자 디렉터 -->
</template>

<script setup>
defineProps({
  title: {
    type: String,
  },
  content: {
    type: String,
  },
});
</script>
