<template>
  <el-card style="width: 80vw; margin-bottom: 20px">
    <template #header>
      <div class="card-header">
        <span>{{ article.title }}</span>
        <el-button type="danger" @click="handleDelete">删除</el-button>
      </div>
    </template>
    <p>{{ article.content }}</p>
    <template #footer>{{ formatDate(article.start_time) }}</template>
  </el-card>
</template>

<script setup>
import request from '../utils/request';
import formatDate from '../utils/formatDate';
import { ElMessage } from 'element-plus';
defineProps({
  article: {
    type: Object,
    default: () => ({
      article_id: 1,
      title: '标题',
      content: '内容',
      start_time: '发布时间',
      update_time: '更新时间',
    }),
  },
});

const handleDelete = () => {
  console.log('删除文章');
  request.delete('/api/articles/' + article.id).then(() => {
    console.log('删除成功');
  });
  ElMessage.success('删除成功');
};
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
