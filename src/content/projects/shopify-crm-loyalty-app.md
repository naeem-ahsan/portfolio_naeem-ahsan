---
title: INVITE by Valiram — Shopify Loyalty Integration
slug: shopify-crm-loyalty-app
summary: A custom Shopify app that connects INVITE by Valiram to Salesforce CRM so members can link their accounts, track points and tier progress, apply cart vouchers, and redeem points at checkout.
year: 2026
category: E-commerce applications
industry: Retail
projectType: Shopify Loyalty Integration
engagement: employer
contribution: Built the storefront dashboard, cart voucher experience, checkout points extension, and backend workflows as part of the development team.
highlights:
  - Account dashboard with points balance and tier progress
  - Cart vouchers with eligibility checks
  - Points redemption in Shopify checkout
  - Order and cancellation sync with Salesforce CRM
technologies:
  - Shopify
  - Salesforce CRM
  - TypeScript
  - JavaScript
  - React
  - React Router
  - Preact
  - Liquid
  - Node.js
  - Express
  - Prisma
  - SQLite
  - Shopify Admin GraphQL API
  - Shopify Webhooks
  - Jenkins
  - PM2
featured: false
order: 4
coverImage: /images/projects/invite-by-valiram-dashboard.png
coverImageAlt: INVITE by Valiram account dashboard showing points balance, current tier and progress towards the next tier
role: Web Application Developer · Team contribution
nda: true
draft: false
placeholder: false
---

#### Project overview

A custom Shopify app that connects Valiram’s **INVITE by Valiram** loyalty programme with Salesforce CRM. Customers can link their loyalty account, view their points balance and tier progress, apply vouchers in the cart, and use points at checkout.

#### Business challenge

Valiram needed to bring its existing loyalty programme to Shopify while preserving customer records and preferences already held in CRM. The integration also had to handle what happens after a customer applies a reward. A paid order should redeem it, an eligible abandoned checkout should release it, and a delayed API response should be recoverable without processing the same transaction twice.

#### Solution delivered

I built the Shopify integration across the storefront, checkout, and backend. An Express middleware connects Shopify to Salesforce CRM. When a customer applies a reward, the app reserves it in CRM. A background worker verifies the Shopify payment before confirming redemption and handles eligible recovery when the purchase falls through.

#### Key features

- **Account linking and enrolment** with email and mobile OTP verification, consent management, and profile sync for existing members.
- **Loyalty dashboard** with points balance, membership tier, progress toward the next tier, and available vouchers.
- **Cart vouchers** with eligibility and minimum-spend checks. If a cart change brings the subtotal below the minimum, the app removes the discount and reinstates the voucher.
- **Checkout points redemption** using Shopify gift cards to apply the value of reserved points. Unused points reservations expire after 90 minutes, with a countdown shown at checkout.
- **Order and cancellation sync** with Salesforce CRM, including Shopify Admin metafields that show transaction IDs, statuses, and processing messages.

<figure class="case-study-screenshot">
  <img src="/images/projects/invite-by-valiram-checkout.png" width="1906" height="963" loading="lazy" decoding="async" alt="Shopify checkout extension showing the member’s points balance, redemption controls and one-time-code confirmation instructions" />
  <figcaption>Checkout extension for redeeming loyalty points.</figcaption>
</figure>

#### Business outcomes

- Customers can manage their membership and use rewards within the Shopify shopping journey.
- Store teams can check CRM transaction results directly on Shopify orders.
- Automated settlement and recovery reduce the need for manual follow-up on routine cases. Uncertain payment or CRM results are flagged for review.

#### My role and contributions

- **Account linking and eligibility.** Defined Shopify linking rules for existing Salesforce Commerce Cloud customers, preserving original registration details and handling frozen, inactive, and opted-out memberships.
- **Customer journey.** Redesigned the loyalty dashboard and tier progress, refined enrolment and OTP verification, and clarified when cart and checkout rewards were applied, removed, or restored.
- **Shopify and CRM integration.** Built features across the theme and checkout extensions, the Shopify app, and Salesforce CRM middleware, including customer sync, voucher reservations, and points redemption through Shopify gift cards.
- **Reward rules.** Defined how to handle carts that fall below the minimum spend, duplicate voucher reservations across stores, and points reservations that expire before payment.
- **Order processing and support.** Built CRM transaction creation and cancellation, exposed statuses and response details in Shopify order metafields, and added an Admin view for coupon records.
- **Staging and maintainability.** Reproduced edge cases in Shopify and Postman, traced API requests and responses, and refined retry handling, logging, and developer documentation.
