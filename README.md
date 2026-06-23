# SubTrack 💳 — 订阅费用管理

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Stack](https://img.shields.io/badge/Stack-React%2BVite%2BTypeScript%2BTailwind-blue.svg)]()

> 追踪订阅费用，掌握每月支出。日历视图、续费提醒、费用统计。

---

## 🎯 功能

| 功能 | 说明 |
|------|------|
| 💰 **费用统计** | 自动折算月费/年费，一目了然 |
| 📅 **续费提醒** | 倒计时进度条，紧急到期红框预警 |
| 🏷 **分类管理** | 娱乐/工具/生活/学习/健身/工作，分类颜色标记 |
| 🔍 **过滤排序** | 按分类筛选，按日期/费用/名称排序 |
| 💾 **本地存储** | 数据存 localStorage，不上云 |
| 🌙 **深色主题** | 开发者友好 |

## 🆚 对比其他方案

| 特性 | SubTrack | Excel记账 | 订阅App |
|------|----------|-----------|---------|
| 续费提醒 | ✅ 进度条+预警 | ❌ 手动 | ✅ 通知 |
| 费用统计 | ✅ 自动折算 | ❌ 手动公式 | ✅ |
| 本地存储 | ✅ | ✅ | ❌ 需登录 |
| 深色主题 | ✅ | ❌ | 视App |
| 开源免费 | ✅ | ✅ | ❌ 订阅 |

## 🛠 技术栈

- React 18 + TypeScript
- Vite 6 + Tailwind CSS 4
- 纯前端 SPA，无需后端

## 🚀 快速开始

```bash
git clone https://github.com/PHclaw/subtrack.git
cd subtrack
npm install
npm run dev
```

## ❓ 常见问题

### 订阅数据存在哪里？
数据存浏览器的 localStorage，不上云，换设备需手动导出。

### 如何添加订阅？
点击右上角「+ 添加」按钮，填写名称、费用、周期、下次续费日期即可。

### 续费提醒怎么用？
添加订阅时勾选「到期提醒」，进度条会显示剩余天数，≤3天红框预警，≤7天黄色提示。

### 支持哪些计费周期？
支持月付、年付、周付三种，系统自动折算成月费/年费对比。

### 免费开源吗？
完全免费，MIT 开源，欢迎 PR。

## 📄 License

MIT

---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "SubTrack",
  "description": "订阅费用管理工具，追踪每月订阅支出，续费提醒，费用统计。",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "CNY"
  },
  "author": {
    "@type": "Organization",
    "name": "PHclaw"
  }
}
</script>
