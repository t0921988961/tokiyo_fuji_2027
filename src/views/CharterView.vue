<script setup lang="ts">
import ContentBlock from '@/components/ContentBlock.vue'
import {
  charterDays,
  charterRules,
  excluded,
  included,
  payments,
  receipt,
  riderGroups,
  totalPrice,
  vehicle,
} from '@/data/charter'

const money = (amount: number) => `$${Math.round(amount).toLocaleString('en-US')}`
</script>

<template>
  <div class="page">
    <h1 class="page__title">包車</h1>
    <p>10 人座、中文司機，用車 4 天，2/28 不用車。金額都是新台幣。</p>

    <div class="page__columns">
      <section>
        <h2 class="page__heading">每個人要付多少</h2>
        <p class="page__hint">每天的費用由當天搭乘的人平分，小孩算 1 人</p>
        <ul class="shares">
          <li v-for="group in riderGroups" :key="group.name" class="share">
            <span>{{ group.name }}（{{ group.people }}）</span>
            <b class="share__amount">{{ money(group.perPerson) }}</b>
            <span class="share__unit">每人</span>
          </li>
        </ul>

        <h2 class="page__heading">每天怎麼算</h2>
        <ul class="card">
          <li v-for="day in charterDays" :key="day.date" class="row">
            <b>{{ day.date }}</b>
            <b class="row__amount">每人 {{ money(day.price / day.riders) }}</b>
            <span class="row__note"
              >{{ day.route }}，{{ day.hours }} 小時。{{ money(day.price) }} ÷
              {{ day.riders }} 人。28 吋行李 {{ day.luggage }} 個</span
            >
            <span v-if="day.note" class="row__note">{{ day.note }}</span>
          </li>
          <li class="row">
            <b>合計</b>
            <b class="row__amount">{{ money(totalPrice) }}</b>
            <span class="row__note">每人金額四捨五入到元，加起來會差 1 元</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 class="page__heading">付款給車行</h2>
        <ul class="card">
          <li v-for="payment in payments" :key="payment.when" class="row">
            <b>{{ payment.when }}</b>
            <b class="row__amount">{{ money(payment.amount) }}</b>
            <span class="row__note">{{ payment.note }}</span>
          </li>
        </ul>

        <h2 class="page__heading">訂金確認單</h2>
        <a :href="receipt.src" target="_blank" rel="noopener" class="card receipt">
          <img
            :src="receipt.src"
            :width="receipt.width"
            :height="receipt.height"
            alt="大豐旅行社團費確認單"
            loading="lazy"
            class="receipt__image"
          />
          <span class="receipt__open">點圖看大圖</span>
          <span class="receipt__note">{{ receipt.note }}</span>
        </a>

        <h2 class="page__heading">車輛和司機</h2>
        <ul class="card">
          <li v-for="item in vehicle" :key="item.title" class="row">
            <b>{{ item.title }}</b>
            <span class="row__note">{{ item.note }}</span>
          </li>
        </ul>

        <h2 class="page__heading">用車規定</h2>
        <div class="card card--padded">
          <ContentBlock :block="{ type: 'steps', items: charterRules }" />
        </div>

        <h2 class="page__heading">費用包含什麼</h2>
        <div class="card card--padded">
          <ContentBlock :block="{ type: 'text', heading: '已包含', text: included }" />
          <ContentBlock :block="{ type: 'text', heading: '要自己付', text: excluded }" />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.shares {
  display: grid;
  gap: var(--space-3);
}

.share {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: var(--space-2);
  padding: var(--space-4);
  border-radius: var(--radius);
  background: var(--color-navy);
  color: var(--color-on-navy);
}

.share__amount {
  grid-row: 1 / span 2;
  grid-column: 2;
  align-self: center;
  color: var(--color-accent);
  font-size: var(--text-2xl);
  line-height: 1.2;
}

.share__unit {
  font-size: var(--text-sm);
}

.card {
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-surface);
  box-shadow: var(--shadow);
}

.card--padded {
  padding: var(--space-4);
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
}

.row + .row {
  border-top: 1px solid var(--color-line);
}

.row__amount {
  color: var(--color-navy);
}

.row__note {
  grid-column: 1 / -1;
  color: var(--color-muted);
}

.receipt {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-4);
  text-decoration: none;
}

.receipt__image {
  width: 100%;
  height: auto;
  border: 1px solid var(--color-line);
}

.receipt__open {
  color: var(--color-link);
  font-weight: 700;
  text-decoration: underline;
}

.receipt__note {
  color: var(--color-muted);
}
</style>
