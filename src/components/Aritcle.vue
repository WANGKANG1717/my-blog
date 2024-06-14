<template>
  <el-card style="width: 80vw; margin-bottom: 20px">
    <template #header>
      <div class="card-header">
        <span>{{ article.title }}</span>
        <el-button type="danger" @click="handleDelete">删除</el-button>
      </div>
    </template>
    <p>{{ article.content }}</p>
    <template #footer>{{ article.publishedTime }}</template>
  </el-card>
</template>

<script setup>
defineProps({
  article: {
    type: Object,
    default: () => ({
      id: 1,
      title: '标题',
      content: '内容',
      publishedTime: '发布时间',
    }),
  },
});

const handleDelete = () => {
  console.log('删除文章');
};
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
