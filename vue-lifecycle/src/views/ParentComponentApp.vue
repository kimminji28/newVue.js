<!-- views/ParentComponentApp.vue -->

<script setup>
//mport시 자동으로 하위요소로 등록
import OneSection from "@/components/OneSection.vue";
import { ref, reactive } from "vue";
const postList = reactive([
  { name: "유재석", message: "Hello" },
  { name: "강호동", message: "Bye" },
  { name: "신동엽", message: "Go way" },
]);

const startName = ref("");
const starPoint = ref(0);
const printInfo = (name, point) => {
  startName.value = name;
  starPoint.value = point;
};
</script>

<template>
  <h1>멀티 컴포넌트</h1>
  <section>
    <h2>컴포넌트 1개</h2>
    <!-- <OneSection title="홍길동" content="반갑습니다" /> -->
    <OneSection v-on:send-message="console.log('자식 이벤트 처리')" />
  </section>
  <section>
    <h2>별점</h2>
    <p>{{ startName }} / {{ starPoint }}점</p>
  </section>
  <section>
    <h2>컴포넌트 N개</h2>
    <OneSection
      v-for="post in postList"
      v-bind:title="post.name"
      v-bind:content="post.message"
      v-on:call-star-point="printInfo"
    />
  </section>
</template>

<style>
section {
  border: 3px dotted orange;
  margin: 10px;
}
</style>
