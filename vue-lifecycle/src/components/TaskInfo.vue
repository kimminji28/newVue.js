<!-- components/TaskInfo.vue -->
<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps(["todo"]);

//emit : checked 변경, 삭제요청
const emit = defineEmits(["taskchecked", "delTask"]);

const todoCompleted = () => {
  emit("taskchecked", props.todo.no);
};

const delTodo = () => {
  emit("delTask", [props.todo.no]);
};
</script>

<template>
  <li
    v-bind:class="{ checked: todo.compelete }"
    v-on:click.self="todoCompleted"
  >
    {{ todo.tast }}<span class="close" v-on:click.stop="delTodo">X</span>
  </li>
</template>
