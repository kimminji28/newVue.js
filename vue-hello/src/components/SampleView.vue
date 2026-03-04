<template>
  <h3>Sample page</h3>
  <p>이름은 {{ name }}</p>
  <p>카운트는 {{ count }}</p>
  <p>원의 반지름은 {{ data.radius }}이고, 원의 넓이는 {{ area }}</p>
</template>

<script setup>
import { ref, reactive, computed } from "vue"; //반응형

//data 선언.
const name = ref("홍길동"); //반응형 변수
const count = ref(0);
//객체 반응형.
const data = reactive({ PI: 3.14, radius: 3, area: 0 }); //값이 변경 => 데이터 감시하다가 결과를 화면으로 바꿔줌
//계산된 속성.
const area = computed(() => {
  return data.PI * data.radius * data.radius;
}); //계산된 속성.

setInterval(() => {
  count.value += 1;
  data.radius = Math.ceil(Math.random() * 10);
  // data.area = data.PI * data.radius * data.radius;
}, 3000);

setTimeout(() => {
  name.value = "Hong"; //반응형 속성으로 바꿔줘야함 => .value
}, 3000);
</script>
