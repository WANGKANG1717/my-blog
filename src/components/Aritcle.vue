<template>
  <el-card style="width: 80vw; margin-bottom: 20px">
    <template #header>
      <div class="card-header">
        <span>{{ title }}</span>
      </div>
    </template>
    <p>{{ content }}</p>
    <template #footer>{{ publishedTime }}</template>
  </el-card>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'title',
  },
  content: {
    String,
    default: 'content',
  },
  publishedTime: {
    type: String,
    default: 'content',
  },
});
</script>

<style lang="scss" scoped></style>
