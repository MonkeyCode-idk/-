<script setup>
import LayoutHeader from './components/LayoutHeader.vue';
import LayoutNav from './components/LayoutNav.vue';
import LayoutFooter from './components/LayoutFooter.vue';
import LayoutFixed from './components/LayoutFixed.vue';

import { useCategoryStore } from '@/stores/category.js';
import { onMounted } from 'vue';
const categoryStore = useCategoryStore()
onMounted(() => categoryStore.getCategory())
</script>
<template>
    <LayoutFixed />
    <LayoutNav />
    <LayoutHeader />
    <!-- 二级路由出口 -->
    <!-- 添加key 破坏复用机制，强制销毁重建 -->
    <!-- 你的组件实例就像一个员工（Category 员工）。第一次进 /category/1005000 是给他派了"服饰"的活。
     第二次进 /category/1005001，因为还是这个员工（同一个组件），公司不换人，只是把"任务单上的 id"改成了鞋包——但员工没被通知要重新干活（onMounted 不跑），所以数据没更新。
watch = 给员工装个提醒："任务单 id 一变，立刻重新干活"
:key = 干脆换人：任务单 id 一变，辞退旧员工、招新员工（重建组件），新员工自然从头干一遍活（onMounted 重跑） -->
    <!-- 不加 key 时，Vue 只比较"组件是不是同一个"，Category === Category，所以复用——路径里 id 变没变它完全不关心。
加 :key="$route.fullPath" 后，你手动把"完整路径"变成组件的身份证，/category/1005000 和 /category/1005001 是两张不同的身份证，Vue 一 diff 发现身份证变了，就销毁重建。 这不是 Vue 在监听路由，而是响应式的 fullPath 变了导致 key 变了。 -->
    <!-- <RouterView :key="$route.fullPath" /> -->
    <RouterView />
    <LayoutFooter />
</template>