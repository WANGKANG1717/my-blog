<template>
  <div class="app">
    <div class="title">文章列表</div>
    <div>
      <div v-infinite-scroll="load" class="infinite-list">
        <template v-for="article in articleList" :key="article.id">
          <!-- {{ article.title }} -->
          <Article :title="article.title" :content="article.content" :publishedTime="article.publishedTim" />
        </template>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import Article from './components/Aritcle.vue';
const count = ref(2);
const articleList = [
  { id: 1, title: '文章1', content: '内容1', createTime: '2022-01-01', publishedTim: '2022-01-01' },
  { id: 2, title: '文章2', content: '内容2', createTime: '2022-01-02', publishedTim: '2022-01-01' },
];
const load = () => {
  count.value += 2;
};
</script>
<style scoped lang="scss">
.app {
  width: 100vw;
  height: 100vh;
  padding: 0px;

  .title {
    font-size: 24px;
    text-align: center;
    padding: 20px;
  }
  .infinite-list {
    display: flex;
    justify-content: top;
    align-items: center;
    flex-direction: column;
    height: 100vh; /* 可视区域的高度 */
    height: calc(100vh - 100px);
    width: 100vw;
    padding: 0;
    margin: 0;
    list-style: none;
    align-items: center;
  }
  .infinite-list .infinite-list-item {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 50px;
    background: var(--el-color-primary-light-9);
    margin: 10px;
    color: var(--el-color-primary);
  }
  .infinite-list .infinite-list-item + .list-item {
    margin-top: 10px;
  }
}
</style>
