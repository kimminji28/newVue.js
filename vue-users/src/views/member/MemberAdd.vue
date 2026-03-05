<!-- views/member/MemberAdd.vue -->

<script setup>
import { RouterLink, useRouter } from "vue-router";
const router = useRouter();

import { ref, reactive } from "vue";
// import router from "@/router";

//회원정보
const member = reactive({
  //필드명 : 서버와 통신시 서버에서 제공하는 이름 참조
  id: "",
  name: "",
  email: "",
  phone: "",
});

// // const server = "https://jsonplaceholder.typicode.com";
import { useMemberStore } from "@/stores/member";
const memberStore = useMemberStore();

const addMember = async () => {
  // 기존 fetch 함수 대신 store의 action 함수를 호출
  let newId = await memberStore.createMember(member);

  router.push({ name: "memberDetail", params: { id: newId } });
};
</script>

<template>
  <h1>회원 관리</h1>
  <p>
    <RouterLink :to="{ name: 'main' }">Top</RouterLink> >
    <RouterLink :to="{ path: '/member/list' }">회원리스트</RouterLink>
  </p>
  <h3>회원 정보 추가</h3>
  <div>
    <div><span>ID</span><input type="text" v-model="member.id" /></div>
    <div><span>이름</span><input type="text" v-model="member.name" /></div>
    <div><span>이메일</span><input type="email" v-model="member.email" /></div>
    <div><span>연락처</span><input type="text" v-model="member.phone" /></div>
    <button type="button" @click="addMember()">등록</button>
  </div>
</template>
