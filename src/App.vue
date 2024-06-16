<template>
  <div class="app">
    <div class="header">
      <div class="title">文章列表</div>
      <el-button type="primary" @click="add" style="margin-right: 50px">新增文章</el-button>
    </div>
    <div class="content">
      <template v-for="article in articleList" :key="article.id">
        <Article :article="article" @load_data="load" />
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
    <el-dialog v-model="dialogFormVisible" title="新增文章" width="500px">
      <el-form :model="form">
        <el-form-item label="标题">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" :rows="20" type="textarea" placeholder="请输入内容" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" @click="handleAdd">新增</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { onMounted } from 'vue';
import request from './utils/request.js';
import Article from './components/Aritcle.vue';
import { ElMessage } from 'element-plus';
const articleList = ref([
  { id: 1, title: '文章1', content: '内容1', createTime: '2022-01-01', publishedTime: '2022-01-01' },
  { id: 2, title: '文章2', content: '内容2', createTime: '2022-01-02', publishedTime: '2022-01-01' },
]);
const currentPage = ref(1);
const pageSize = ref(2);
const total = ref(2);
const form = ref({
  title: '',
  content: '',
});

const load = () => {
  console.log('加载文章列表');
  const data = {
    pageSize: pageSize.value,
    pageNum: currentPage.value,
  };
  request.post('/home/get_all_article', data).then((res) => {
    console.log(res);
    articleList.value = res.data.list;
    total.value = parseInt(res.data.total);
  });
};
onMounted(() => {
  load();
});

const handleSizeChange = (size) => {
  pageSize.value = size;
  load();
};
const handleCurrentChange = (page) => {
  currentPage.value = page;
  load();
};

const add = () => {
  console.log('新增文章');
  form.value.title = '';
  form.value.content = '';
  dialogFormVisible.value = true;
};
const dialogFormVisible = ref(false);

const handleAdd = () => {
  request.post('/home/new_article', form.value).then((res) => {
    console.log(res);
    dialogFormVisible.value = false;
    load();
    ElMessage.success('新增成功');
  });
};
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
