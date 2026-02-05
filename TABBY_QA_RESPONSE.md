# Tabby QA Response – Hosny Learning Platform

**Prepared for:** Egor Bernikov, Tabby Integrations Team

---

## Tabby Snippets – Implementation Summary

### 1. Public Key and Merchant Code

All Tabby snippets receive `publicKey` and `merchantCode` from environment variables:
- `NEXT_PUBLIC_TABBY_PUBLIC_KEY`
- `NEXT_PUBLIC_TABBY_MERCHANT_CODE`

These are passed in every snippet initialization as per [Product and Cart Page Snippet docs](https://docs.tabby.ai/pay-in-4-custom-integration/on-site-messaging#product-and-cart-page-snippet).

### 2. TabbyPromo (Product and Cart snippet)

- **Product pages:** Shown near the course price / Add to Cart button with `source: "product"`.
- **Cart page:** Shown below the total cart amount with `source: "cart"`.

### 3. TabbyCard (Checkout snippet)

- Placed under the Tabby payment method option on the checkout (cart) page.
- Shown when Tabby is available/selected.
- Per [Checkout Snippet docs](https://docs.tabby.ai/pay-in-4-custom-integration/on-site-messaging#checkout-snippet).

---

## Tabby Payment Method Name

Per [Checkout Flow docs](https://docs.tabby.ai/pay-in-4-custom-integration/checkout-flow#tabby-on-checkout):

- **English:** Pay later with Tabby  
- **Arabic:** ادفع لاحقًا عبر تابي  

**Payment method description:**
- **Arabic:** استخدم أي بطاقة  

These labels are used on the cart page and course page.

---

## Answers to Your Questions

### 1. Does the website only sell online courses?

**Yes.** The platform (Hosny Learning Platform) is an e-learning marketplace for online courses only.

### 2. Is the website Arabic only?

**Yes.** The primary interface is in Arabic (RTL). Payment flows and Tabby messaging use Arabic (`lang: "ar"`).

### 3. Can only registered customers place orders?

**Yes.** Users must log in to add items to the cart and complete checkout. The payment endpoints require Bearer authentication.

### 4. Can customers from countries other than KSA register and place orders?

Please confirm with your backend team. The frontend does not restrict registration by country; eligibility and geo-restrictions are handled by the backend.

---

## Summary of Code Updates

- TabbyPromo with `source: "cart"` on the cart page (below total).
- TabbyCard (checkout snippet) under the Tabby payment option.
- Payment method label set to “ادفع لاحقًا عبر تابي” everywhere.
- Public Key and Merchant Code passed to all snippets and guarded when missing.

---

Best regards,  
Hosny Development Team
