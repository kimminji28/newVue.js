import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/watch",
      name: "watchTest",
      component: () => import("../views/WatchTest.vue"),
    },
    {
      path: "/lifecycle",
      name: "lifecycleHook.vue",
      component: () => import("../views/LifeCycleHook.vue"),
    },
    {
      path: "/parentComp",
      name: "parentCompApp.vue",
      component: () => import("../views/ParentComponentApp.vue"),
    },
    {
      path: "/todoList",
      name: "ToDoList",
      component: () => import("../views/ToDoList.vue"),
    },
    {
      path: "/slot",
      name: "CommonSlot",
      component: () => import("../views/CommonSlot.vue"),
    },
  ],
});

export default router;
