<template>
  <div>
    <el-card style="width: 80vw; margin-bottom: 20px">
      <template #header>
        <div class="card-header">
          <span>{{ article.title }}</span>
          <div>
            <el-popconfirm title="确定删除吗?" @confirm="handleDelete">
              <template #reference>
                <el-button type="danger">删除</el-button>
              </template>
            </el-popconfirm>
            <el-button type="success" @click="update">更新</el-button>
          </div>
        </div>
      </template>
      <p>{{ article.content }}</p>
      <template #footer>{{ formatDate(article.start_time) }}</template>
    </el-card>

    <el-dialog v-model="dialogFormVisible" title="修改文章" width="500px">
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
          <el-button type="primary" @click="handleUpdate">新增</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import request from '../utils/request';
import formatDate from '../utils/formatDate';
import { ElMessage, ElPopconfirm } from 'element-plus';
import { ref, defineProps } from 'vue';

const props = defineProps({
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
  request.delete('/articles/' + props.article.article_id).then(() => {
    console.log('删除成功');
    ElMessage.success('删除成功');
  });
};

const form = ref({ article_id: 1, title: '标题', content: '内容', start_time: '发布时间', update_time: '更新时间' });
const dialogFormVisible = ref(false);
const update = () => {
  console.log('更新文章');
  dialogFormVisible.value = true;
  Object.assign(form.value, props.article);
};

const $emit = defineEmits(['load_data']);

const handleUpdate = () => {
  console.log('更新文章');
  request.post('/home/update_article', form.value).then(() => {
    console.log('更新成功');
    dialogFormVisible.value = false;
    ElMessage.success('更新成功');
    $emit('load_data');
  });
};
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
