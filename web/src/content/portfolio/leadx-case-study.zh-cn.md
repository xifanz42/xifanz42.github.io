---
title: "LeadX：从0到1的全栈Web3合规销售情报SaaS"
urlSlug: "leadx-case-study"
lang: "zh-cn"
date: "2026-09-03"
draft: false
summary: "唯一技术负责人从0到1打造的Web3合规销售情报SaaS：独立交付前端、后端、数据库与行级权限全栈架构，跑通真实B端付费客户，并沉淀出一套关于技术决策与需求验证的实战方法论。"
description: "唯一技术负责人从0到1打造的Web3合规销售情报SaaS：独立交付前端、后端、数据库与行级权限全栈架构，跑通真实B端付费客户，并沉淀出一套关于技术决策与需求验证的实战方法论。"
translationKey: "leadx-showcase"
tags: ["项目复盘", "后端", "b2b-saas", "独立开发"]
categories: ["项目案例"]
series: []
authors: ["Xifan"]
featuredImage: "/media/portfolio/leadx-case-study/featured.png"
hasMath: false
showToc: true
---

<div class="keyword-list">
  <span class="keyword-pill">Written by <strong>Human</strong></span>
</div>

## 一句话总结

<p class="lead-callout">作为唯一技术负责人，从0到1独立交付了一款Web3合规销售情报SaaS的全栈架构（PostgreSQL + 行级权限 + Next.js），并跑通真实B端付费客户——这是一段关于技术决策与商业化取舍的实战复盘。</p>


## 项目演示

> 所有展示数据均已脱敏。

<video class="prose-video" controls muted playsinline preload="metadata" poster="/img/leadx/demo-cover.png">
  <source src="/video/leadx-demo.mp4" type="video/mp4">
  你的浏览器不支持 video 标签。
</video>

<div class="gallery-carousel" data-carousel data-interval="4000">
  <div class="carousel-track">
    <figure class="carousel-slide is-active"><img src="/media/portfolio/leadx-case-study/gallery/leadx-demo-shoot-1.png" alt="leadx-case-study screenshot 1" loading="lazy" /></figure>
    <figure class="carousel-slide"><img src="/media/portfolio/leadx-case-study/gallery/leadx-demo-shoot-2.png" alt="leadx-case-study screenshot 2" loading="lazy" /></figure>
    <figure class="carousel-slide"><img src="/media/portfolio/leadx-case-study/gallery/leadx-demo-shoot-3.png" alt="leadx-case-study screenshot 3" loading="lazy" /></figure>
  </div>
  <div class="carousel-controls">
    <button type="button" class="carousel-btn" data-carousel-prev aria-label="上一张">←</button>
    <div class="carousel-dots">
      <button type="button" class="carousel-dot is-active" data-carousel-dot="0" aria-label="Slide 1"></button>
      <button type="button" class="carousel-dot" data-carousel-dot="1" aria-label="Slide 2"></button>
      <button type="button" class="carousel-dot" data-carousel-dot="2" aria-label="Slide 3"></button>
    </div>
    <button type="button" class="carousel-btn" data-carousel-next aria-label="下一张">→</button>
  </div>
</div>

---

## 项目介绍

### 1. 项目背景

**为什么做**：2024至2025年，主要加密监管框架陆续从"立法"进入"强制执行"阶段。监管明确化后，催生了两类新客群：需要合规服务的公司（买方），和靠卖合规服务赚钱的公司（卖方）。但后者的获客方式仍停留在人工名单和通用 CRM，这些传统的获客方式，却回答不了监管新规场景下的问题，比如：

> 这家公司持有哪些牌照？
> 牌照当前是有效、申请中还是已失效？

**为谁做**：基于上述现有产品的限制，我们的主要服务对象定位在Web3合规生态里的**卖方**——托管机构、链上审计与KYT服务商、合规咨询、跨境支付、链上安全公司的BD和销售团队。他们的日常工作不是"找公司"，而是判断"这家公司现在有没有合规需求、跟谁有关联、风险在哪"。

### 2. 我们做了什么

<div class="feature-grid">
  <div class="feature-card"><h4>合规锚定档案</h4><p>以香港SFC持牌机构为锚点，把牌照状态与制裁命中等字段集中呈现，而不是散在原始名单里</p></div>
  <div class="feature-card"><h4>实体关联图谱</h4><p>从一家持牌实体倒推母、子、投融资关系，并按牌照可用度给关联实体继承权重</p></div>
  <div class="feature-card"><h4>结构化情报档案</h4><p>一家公司的基础信息、牌照与合规、关联方、对接联系人，汇成一份可检索档案</p></div>
  <div class="feature-card"><h4>分批线索投放</h4><p>引导你填写目标行业与目标客户，按账户注册天数分三批解锁试用线索（15天内解锁完毕）</p></div>
  <div class="feature-card"><h4>行为采集与反馈</h4><p>把搜索、收藏、忽略、推荐评分完整落库，为下一版排序权准备数据</p></div>
</div>

### 3. 我的角色 
<span class="role-badge">唯一技术负责人</span>

1. **全栈技术决策与架构**：根据B2B数据SaaS的权限、合规与实时性需求，确定整体技术栈、部署方案与前后端边界。
2. **核心数据与权限设计**：以香港SFC持牌机构为锚点，设计企业关联数据模型，制定多源数据清洗、校验、入库的质量标准。
3. **产品端交互与后台管理**：负责产品端整体信息架构、路由与页面结构设计，将营销官网与产品控制台解耦，并搭建 admin 后台用于数据和权限管理。

> 我的团队里还有2名数据开发实习生，我会给他们做任务拆解并详细说明验收标准，他们的数据采集、预处理和初步质量校验工作也做得非常出色。

### 4. 系统架构图

<figure class="prose-figure"><img src="/img/leadx/system-arch.png" alt="" loading="lazy" /></figure>

### 5. 项目成果

<div class="stat-grid">
  <div class="stat-card"><strong>12,388条</strong><span class="stat-label">牌照数据资产</span><small>以香港SFC持牌机构为锚点对齐的企业数据底座</small></div>
  <div class="stat-card"><strong>732条</strong><span class="stat-label">真实用户行为</span><small>含35次对推荐结果的显式评分</small></div>
  <div class="stat-card"><strong>31家</strong><span class="stat-label">真实交付的企业数据</span><small>来自1个B端付费客户和1个B端试用客户</small></div>
  <div class="stat-card"><strong>53 / 30 / 24 / 50+</strong><span class="stat-label">migration / 表 / RPC / RLS 策略</span><small>数据库侧的全部交付，30张表启用行级安全</small></div>
</div>

---

## 背后的故事

我作为唯一一个技术负责人，前端后端都要负责，最费脑细胞的已经不是写代码了，而是如何在资源有限、信息不全的时候做取舍。在最开始的时候我有考虑过不少问题，比如自建后端还是用现成的BaaS？一个几乎没碰过前端的人（如果streamlit也算的话），怎么在有效时间里交付能见客户的产品？一般SaaS的技术架构是什么样的？等等问题。

所以在这个section，我想先讨论两个在这个项目里我做得和后端数据库有关的决策。
<!-- [改动 2026-09-07] "一个决策"改为"两个决策"：下方新增了第二个技术决策小节
     （试用线索分发下推到数据库），与原 UUIDv5 小节并列。 -->

### 1. 技术决策

#### 1.1 用UUIDv5做跨数据源的实体对齐

以前在学校里做toy project，常常拿到数据表就开始写自增ID的primary key。但很显然，这一套在现实的产品里完全行不通。尤其是我们的数字资产，对于同一个企业，需要汇集多个数据源的数据来构建多维情报。同一个实体，在主表里可能会存在不同批次、不同数据源、不同ID录入的情况。

在这种情况下，如何能保证后续入库的数据，仍然能完美找到并match上库里已经存在的实体，而不是重复录入相同实体呢？

我首先想到的是用UUIDv5来构建确定性primary key这样一来只要构建ID的逻辑唯一，就可以规避上述问题。但这样又出现了新的问题，构建逻辑的要素要怎么选，才能保证既能做到跨源对齐，又能做到唯一确定性？

我的办法是给既定数据源定一个优先级：

> 这个源里最具确定性的、唯一的标识是什么，就优先用它来构建逻辑主键

比如SFC持牌名单里的CE Reference编号，是监管发的、全球唯一的，这就可以作为唯一标识放入ID编码逻辑中。而如果数据源里缺失了唯一编码，比如SFC的alert名单中只有公司名，那就会回退到清洗过的“公司名&国家代码”的兜底方案。

当然了，作为fallback方案，公司名称就必须要统一标准清晰，例如"Tencent Co. Ltd."和"tencent"得先变成同一个字符串，才能算出同一个ID。一旦主表中企业实体的ID能确定下来，子表中的ID就简单多了。在本文就先不多赘述了。

但是在这里要承认一点，虽然ID解决了“唯一性的问题，但仍然没有解决"跨源对齐"的问题。对于跨源对齐的问题，我们采取的是另一套方案——cleaner中的精确匹配和子串模糊匹配。


#### 1.2 把试用线索的分发逻辑下推到数据库

我们的产品，在新用户onboarding阶段会引导用户填写目标客户或者已经合作过的客户，接着系统就会根据用户的填写，从数据库里挑出15家公司作为试用的sales leads推荐给用户。当然，这些销售线索不会一次性发放，而是在账户生命周期内分三批逐步解锁。

那这部分线索分发逻辑应该写在哪一层，我当时也有纠结过。

一般纯技术上的实践都是放在应用层：在Node.js里写个查询逻辑挑公司，再挂个cron任务到时候到点运行解锁。但结合我们当时的现实情况就会发现，这么做有一个最大的弊端——开发成本增加。

额外加一个中间层，放在只有一个技术开发的团队来说，不仅仅是多了中间层，而是多了服务协作联调、业务编排开发、上线测试等等……至少需要再增加一周的排期。这对于当时时间紧迫、资源有限的我们来说无疑是难以接受的。我们的当时priority不仅是需要在短期内上线，同时需要确保数据推送到不同用户的准确、无污染性。

因此最后我决定暂时：
> 把这些业务逻辑先写在数据库层，让数据的分发逻辑尽量直接靠近数据本身。

于是这段逻辑最终全部下推成了两个PostgreSQL函数:

- `generate_trial_leads`负责挑选公司、排序批次。它会先按用户在onboarding阶段填写的信息去filter out对应的企业数据；挑完之后，按照优先级排序好，并给数据们打上”batch1/2/3“的标签。
- `get_trial_leads`负责"现在该给用户看哪些"。它不存"哪批解锁了"，而是现场计算这个账号的活跃天数：拿"当前时间 − 账户创建时间"得出账户活跃了几天，再按天数的档位决定解锁第几批。


### 2. 项目结局

**本项目最终在长达8个月的探索后，于2026年4月关停。** 和联创商讨以后，我们发现这个商业方向仍然存在诸多问题。尽管我们回答了“**谁更安全**”的问题，但客户要的是"**谁能成交**"，我们只交付了"**谁存在**"。我们提供结构化的实体与合规情报，客户期望的是能直接推进的销售线索。这不是技术错误，而是需求错配。


### 3. 来自现在的复盘

这是我目前为止投入心血最多、经历周期最长、也是自主权最大的初创项目，并且最终也确实获得了真实的B端付费用户。所以它一直是我反复回味的经历——我收获了什么？做对了什么？哪里能做得更好？

分成商业和技术两方面来说。

商业上最直观的收获就是——**先广泛的做需求验证，再开始写代码**。在这个项目初期，我总是把自己摆在技术人员的位置上，但却忽略了作为联创，更重要的首先是去验证产品的市场需求、去区分哪些才是真实的购买信号（而不是客气话）。如果有同样问题的开发者，给你们推荐一本书，叫做[*The Mom Test*](https://www.momtestbook.com/)。这本书非常实际地阐述了生活中哪些信号才是真实的购买信号，以及你应该如何设计你的问题去测试市场需求。如果我当初能早点读到这本书，或许比起研究数据源、搭建后端、设计前端，我会更轻量地先只做一页landing page。

那么接下来就要来说说技术层面了。

我当时也陷入不少初创开发者的通病：在自己熟悉的领域无限拓展、钻研细节，力求第一个版本就足够robust。我当时也把大量时间压在database design和data management上。当然不可否认，LeadX本身是数据产品，数据底座就是产品本体。真正的问题是没分清快慢两种变量，哪些是应该被尽早沉淀、流程化规范的东西，哪些是会随着产品快速迭代更新、应该保持灵活的东西。

从纯粹的技术架构来看，我们的这个产品属于是“厚前端、无中间层、重数据库（BaaS）”的架构。当然这是被多许多indie SaaS验证过的主流产品路线，如果再做一遍我还是会选这个架构。但是如果再做一遍，我不会在“业务逻辑的编排”这里为了省时而偷懒。我以为自己省了中间层的开发，但实际却阴差阳错把迭代最频繁的业务逻辑，放在了改动成本最高的容器里（数据库）。

所以重来的话，我会让逻辑下沉的深度跟着验证的节奏走：

> 基建性的东西我还是会做早、做好，但快速迭代的业务逻辑、fancy的算法开发，在收到付费信号前，能多浅就应该多浅。

再回到我们这个初创产品的场景，技术最重要的作用是作为工具与实现手段来服务于商业目标；只有当商业存活下来了以后，才谈得上去优化迭代、添加更high tech的内容。
