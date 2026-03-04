<!-- layputs/ModalLayout.vue -->
<template>
  <div class="container">
    <header>
      <!-- 네임드 슬롯 -->
      <slot name="header">
        <!-- 폴백 콘텐츠 : 기본 템플릿 -->
        <span style="float: right">X</span>
        <!-- 부모가 데이터를 안주면 기본 템플릿으로 설정 -->
      </slot>
    </header>
    <main>
      <slot></slot>
    </main>
    <footer>
      <slot name="footer"></slot>
    </footer>
  </div>
</template>
