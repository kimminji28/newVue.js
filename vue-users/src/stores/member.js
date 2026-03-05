import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useMemberStore = defineStore(
  "member",
  () => {
    //state
    //전체 회원
    const members = ref([]); //회원들이라 배열 사용
    //회원 정보
    const member = ref({});

    // getters
    // 전체 회원 수
    const count = computed(() => {
      return members.value.length;
    });

    //action
    //서버에서 전체 회원 정보 가져오기
    // const server = "https://jsonplaceholder.typicode.com";
    const fineMemberList = async () => {
      let list = await fetch(`/fallback/users`)
        .then((resp) => resp.json())
        .catch((err) => console.log(err));

      members.value = list;
      // counterStore.count = members.value.length; 여기서 동작안함
    };

    //서버에서 지정한 회원의 상세정보 가져오기
    // const server = "https://jsonplaceholder.typicode.com";
    const fineMemberById = async (id) => {
      let info = await fetch(`/fallback/users/${id}`)
        .then((resp) => resp.json())
        .catch((err) => console.log(err));

      member.value = info;
    };

    //서버에 회원 정보 등록하기
    // const server = "https://jsonplaceholder.typicode.com";
    const createMember = async (memberInfo) => {
      let info = await fetch(`/fallback/users`, {
        method: "post",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(memberInfo),
      })
        .then((resp) => resp.json())
        .catch((err) => console.log(err));

      return info.id;
    };

    return {
      members,
      member,
      count,
      fineMemberList,
      fineMemberById,
      createMember,
    };
  },
  {
    persist: true, // 상태 자동 저장 활성화
  },
);
