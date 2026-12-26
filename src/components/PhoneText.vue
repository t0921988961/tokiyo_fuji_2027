<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ text: string }>()

/** 用日本電話格式切開，奇數位是電話 */
const parts = computed(() => props.text.split(/(0\d{1,3}-\d{2,4}-\d{4})/))
/** 加上國碼，用台灣門號也打得通 */
const telOf = (phone: string) => `tel:+81${phone.replaceAll('-', '').slice(1)}`
</script>

<template>
  <template v-for="(part, index) in parts" :key="index"
    ><a v-if="index % 2" class="phone" :href="telOf(part)">{{ part }}</a
    ><template v-else>{{ part }}</template></template
  >
</template>

<style scoped>
.phone {
  /* 加大可以點的範圍，不影響行高 */
  padding-block: 12px;
  font-weight: 600;
  white-space: nowrap;
}
</style>
