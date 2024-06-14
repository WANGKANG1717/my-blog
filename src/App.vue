<template>
  <div class="app">
    <div class="header">
      <div class="title">文章列表</div>
      <el-button type="primary" @click="add" style="margin-right: 50px">新增文章</el-button>
    </div>
    <div class="content">
      <template v-for="article in articleList" :key="article.id">
        <Article :article="article" />
      </template>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[2, 4, 6, 10]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import Article from './components/Aritcle.vue';
const articleList = [
  { id: 1, title: '文章1', content: '内容1', createTime: '2022-01-01', publishedTim: '2022-01-01' },
  { id: 2, title: '文章2', content: '内容2', createTime: '2022-01-02', publishedTim: '2022-01-01' },
];
const load = () => {};
const currentPage = ref(1);
const pageSize = ref(2);
const total = 2;
const handleSizeChange = (size) => {
  pageSize.value = size;
  load();
};
const handleCurrentChange = (page) => {
  currentPage.value = page;
  load();
};

const add = () => {};
</script>
<style scoped lang="scss">
.app {
  width: 100vw;
  height: 100vh;
  padding: 0px;

  .header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    .title {
      font-size: 24px;
      text-align: center;
      padding: 20px;
      padding-left: 40%;
    }
  }
  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
  }
}
</style>
