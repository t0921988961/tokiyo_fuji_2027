<script setup lang="ts">
import { computed } from 'vue'
import MapButton from '@/components/MapButton.vue'
import PhoneText from '@/components/PhoneText.vue'
import { hotels, type Hotel, type HotelId } from '@/data/hotels'
import { places } from '@/data/places'

const props = defineProps<{ place: HotelId; note?: string }>()

const hotel = computed<Hotel>(() => hotels[props.place])
const rows = computed(() => [
  { label: '入住', text: hotel.value.checkIn },
  { label: '退房', text: hotel.value.checkOut },
  { label: '早餐', text: hotel.value.breakfast },
  { label: '晚餐', text: hotel.value.dinner },
])
</script>

<template>
  <div class="hotel">
    <div class="hotel__head">
      <div>
        <p class="hotel__label">今晚住</p>
        <p class="hotel__name">{{ places[place].name }}</p>
      </div>
      <MapButton :place="place" compact />
    </div>
    <dl class="hotel__rows">
      <div v-for="row in rows" :key="row.label" class="hotel__row">
        <dt>{{ row.label }}</dt>
        <dd>{{ row.text }}</dd>
      </div>
    </dl>
    <p v-for="text in hotel.notes" :key="text" class="hotel__note"><PhoneText :text="text" /></p>
    <p v-if="note" class="hotel__note">{{ note }}</p>
  </div>
</template>

<style scoped>
.hotel {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
  scroll-margin-top: 84px;
}

.hotel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.hotel__label,
.hotel__note {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.hotel__name {
  color: var(--color-navy);
  font-size: var(--text-lg);
  font-weight: 600;
  line-height: 1.4;
}

.hotel__rows {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-line);
}

.hotel__row {
  display: grid;
  grid-template-columns: 3em 1fr;
}

.hotel__row dt {
  color: var(--color-muted);
}

.hotel__row dd {
  margin: 0;
  color: var(--color-navy);
  font-weight: 600;
}
</style>
