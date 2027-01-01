import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FundraisingPaused } from "@/components/site/FundraisingPaused";
import { FUNDRAISING_PAUSED, pausedHead } from "@/lib/fundraising";
import { submitDonation } from "@/lib/donation.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Languages } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { escapeHtml } from "@/lib/security-helpers";
import { toE164, phoneErrorMessage, phoneExample, phoneHint } from "@/lib/phone";

export const Route = createFileRoute("/donate")({
  head: () => FUNDRAISING_PAUSED ? pausedHead("/donate") : ({
    meta: [
      { title: "تبرّع وقف وصدقة جارية — الفطرة | Donate Waqf & Sadaqah Jariyah" },
      { name: "description", content: "ساهم في دعم الدعوة إلى الإسلام عبر وقف دائم أو صدقة جارية. إيصال فوري وتأكيد بالبريد الإلكتروني." },
      { property: "og:title", content: "تبرّع — وقف وصدقة جارية | الفطرة" },
      { property: "og:description", content: "وقف دائم وصدقة جارية لدعم دعوة الإسلام حول العالم. إيصال فوريّ." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donate" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — تبرّع وقف وصدقة جارية" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "تبرّع — وقف وصدقة جارية | الفطرة" },
      { name: "twitter:description", content: "وقف دائم وصدقة جارية لدعم دعوة الإسلام. إيصال فوريّ." },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DonateAction",
          name: "Donate to Al-Fitrah",
          recipient: { "@type": "Organization", name: "Al-Fitrah — الفطرة" },
        }),
      },
    ],
  }),
  component: DonatePage,
});

type DonationType = "waqf" | "sadaqah_jariyah";
type Currency = "USD" | "EUR" | "GBP" | "SAR" | "AED" | "EGP" | "TRY" | "IDR" | "PKR" | "INR" | "MYR" | "NGN" | "KES" | "JPY" | "CNY" | "KRW" | "CAD" | "AUD";
type PayMethod = "card" | "paypal" | "bank_transfer" | "apple_pay" | "google_pay" | "crypto";
type Lang = "ar" | "en";

const PAY_METHODS: { id: PayMethod; ar: string; en: string; icon: string; descAr: string; descEn: string; examplesAr: string; examplesEn: string; stepsAr: string[]; stepsEn: string[]; sampleAr: string; sampleEn: string }[] = [
  {
    id: "card", ar: "بطاقة ائتمان/خصم", en: "Credit / Debit Card", icon: "💳",
    descAr: "الأسرع عالميًا: أدخل رقم البطاقة وتاريخ الانتهاء وCVV. يعمل بأي عملة تقريبًا ويحوّلها بنكك تلقائيًا.",
    descEn: "Fastest worldwide: enter card number, expiry and CVV. Works in almost any currency; your bank converts automatically.",
    examplesAr: "🇺🇸 Visa/Mastercard · 🇬🇧 Barclaycard · 🇩🇪 Girocard/Visa · 🇯🇵 JCB · 🇮🇳 RuPay/Visa",
    examplesEn: "🇺🇸 Visa/Mastercard · 🇬🇧 Barclaycard · 🇩🇪 Girocard/Visa · 🇯🇵 JCB · 🇮🇳 RuPay/Visa",
    stepsAr: [
      "اختر المبلغ والعملة أعلاه ثم اضغط زر التبرّع.",
      "أدخل رقم البطاقة (16 رقمًا) وتاريخ الانتهاء (MM/YY) وCVV (3 أرقام خلف البطاقة).",
      "قد يرسل بنكك رمز تحقّق SMS/OTP — أدخله لإتمام العملية.",
      "تصلك صفحة إيصال فورية + بريد بتفاصيل التبرّع.",
    ],
    stepsEn: [
      "Pick the amount and currency above, then click the donate button.",
      "Enter your 16-digit card number, expiry (MM/YY), and CVV (3 digits on the back).",
      "Your bank may send an SMS/OTP verification code — enter it to complete.",
      "You'll see an instant receipt page and get a confirmation email.",
    ],
    sampleAr: "مثال: بطاقة Visa رقمها 4111 1111 1111 1111 — تاريخ 12/28 — CVV 123.",
    sampleEn: "Example: Visa card 4111 1111 1111 1111 — expiry 12/28 — CVV 123.",
  },
  {
    id: "paypal", ar: "باي بال", en: "PayPal", icon: "🅿️",
    descAr: "ادفع بحسابك في PayPal دون كشف بيانات بطاقتك. مثالي إن لم تكن تملك بطاقة دولية.",
    descEn: "Pay from your PayPal balance or linked bank without sharing card details. Great if you don't have an international card.",
    examplesAr: "🇺🇸 الولايات المتحدة · 🇨🇦 كندا · 🇬🇧 المملكة المتحدة · 🇦🇺 أستراليا · 🇩🇪 ألمانيا · 🇫🇷 فرنسا",
    examplesEn: "🇺🇸 USA · 🇨🇦 Canada · 🇬🇧 UK · 🇦🇺 Australia · 🇩🇪 Germany · 🇫🇷 France",
    stepsAr: [
      "اضغط زر التبرّع — ستُحوَّل إلى صفحة PayPal الرسميّة.",
      "سجّل الدخول ببريدك وكلمة مرور PayPal (أو Face ID/بصمة على الجوّال).",
      "اختر المصدر: رصيد PayPal، أو بطاقة/بنك مربوط.",
      "اضغط Pay Now — تعود تلقائيًا إلى صفحة الإيصال.",
    ],
    stepsEn: [
      "Click the donate button — you'll be redirected to the official PayPal page.",
      "Sign in with your PayPal email and password (or Face ID / fingerprint on mobile).",
      "Pick the source: PayPal balance, or a linked card / bank.",
      "Click Pay Now — you'll return automatically to the receipt page.",
    ],
    sampleAr: "مثال: john.doe@gmail.com يدفع 50 USD من رصيد PayPal.",
    sampleEn: "Example: john.doe@gmail.com pays $50 from PayPal balance.",
  },
  {
    id: "apple_pay", ar: "Apple Pay", en: "Apple Pay", icon: "",
    descAr: "على iPhone/iPad/Mac: انقر مرة واحدة وأكد ببصمتك أو Face ID. لا تحتاج لإدخال أي بيانات.",
    descEn: "On iPhone/iPad/Mac: one tap + Face ID / Touch ID. No card details to type.",
    examplesAr: "🇺🇸 · 🇬🇧 · 🇦🇪 · 🇸🇦 · 🇯🇵 · 🇸🇬 · 🇨🇦 (يتطلب جهاز Apple)",
    examplesEn: "🇺🇸 · 🇬🇧 · 🇦🇪 · 🇸🇦 · 🇯🇵 · 🇸🇬 · 🇨🇦 (requires an Apple device)",
    stepsAr: [
      "افتح الصفحة من متصفّح Safari على iPhone/iPad/Mac.",
      "اضغط زر  Pay الأسود.",
      "اختر البطاقة المحفوظة في Wallet ثم أكّد بـ Face ID / Touch ID / كلمة السر.",
      "تظهر علامة صح وتُحوَّل فورًا إلى صفحة الإيصال.",
    ],
    stepsEn: [
      "Open this page in Safari on iPhone / iPad / Mac.",
      "Tap the black  Pay button.",
      "Pick your saved Wallet card, then confirm with Face ID / Touch ID / passcode.",
      "You'll see a checkmark and land on the receipt page instantly.",
    ],
    sampleAr: "مثال: iPhone 15 + بطاقة mada في Wallet — ضغطة زر واحدة + Face ID.",
    sampleEn: "Example: iPhone 15 + mada card in Wallet — one tap + Face ID.",
  },
  {
    id: "google_pay", ar: "Google Pay", en: "Google Pay", icon: "G",
    descAr: "على هواتف Android: اختر البطاقة المحفوظة وأكد بقفل الشاشة. سريع وآمن.",
    descEn: "On Android phones: pick a saved card and confirm with your screen lock. Fast and secure.",
    examplesAr: "🇺🇸 · 🇮🇳 (UPI) · 🇬🇧 · 🇩🇪 · 🇧🇷 · 🇸🇬",
    examplesEn: "🇺🇸 · 🇮🇳 (UPI) · 🇬🇧 · 🇩🇪 · 🇧🇷 · 🇸🇬",
    stepsAr: [
      "افتح الصفحة على Chrome في هاتف Android.",
      "اضغط زر Pay with G Pay.",
      "اختر البطاقة/الحساب المحفوظ (أو UPI ID في الهند).",
      "أكّد بقفل الشاشة (بصمة/نمط/PIN) — يتم التبرّع فورًا.",
    ],
    stepsEn: [
      "Open the page in Chrome on an Android phone.",
      "Tap the Pay with G Pay button.",
      "Pick a saved card / bank (or your UPI ID in India).",
      "Confirm with your screen lock (fingerprint / pattern / PIN) — done instantly.",
    ],
    sampleAr: "مثال: Pixel 8 + UPI ID: name@okhdfcbank يدفع 500 INR.",
    sampleEn: "Example: Pixel 8 + UPI ID name@okhdfcbank pays ₹500.",
  },
  {
    id: "bank_transfer", ar: "تحويل بنكي", en: "Bank Transfer", icon: "🏦",
    descAr: "الأنسب للمبالغ الكبيرة أو الوقف. سنرسل لك IBAN/SWIFT عبر البريد بعد الإرسال.",
    descEn: "Best for larger gifts or Waqf. We'll email you the IBAN / SWIFT / local account after you submit.",
    examplesAr: "🇪🇺 SEPA (أوروبا) · 🇬🇧 Faster Payments · 🇺🇸 ACH/Wire · 🇸🇦🇦🇪 IBAN · 🇯🇵 Furikomi · 🇮🇳 NEFT/IMPS",
    examplesEn: "🇪🇺 SEPA (EU) · 🇬🇧 Faster Payments · 🇺🇸 ACH/Wire · 🇸🇦🇦🇪 IBAN · 🇯🇵 Furikomi · 🇮🇳 NEFT/IMPS",
    stepsAr: [
      "اضغط زر التبرّع لتسجيل نيّتك ورقم الإيصال.",
      "افتح بريدك — ستجد رسالة تحوي IBAN/SWIFT أو الحساب المحلّي المناسب لدولتك.",
      "افتح تطبيق البنك، أضف المستفيد، ثم حوّل المبلغ واكتب رقم الإيصال في خانة «المرجع/Reference».",
      "بعد وصول التحويل (دقائق داخل الدولة، 1–3 أيام دوليًا) نُحدّث الحالة إلى «مكتمل».",
    ],
    stepsEn: [
      "Click the donate button to lock in your pledge and receipt number.",
      "Check your email — we'll send the IBAN / SWIFT or the local account for your country.",
      "Open your banking app, add the beneficiary, transfer the amount, and paste the receipt number in the «Reference» field.",
      "Once the transfer arrives (minutes domestically, 1–3 days internationally) we mark it «Completed».",
    ],
    sampleAr: "مثال: تحويل SEPA بمبلغ 100 EUR إلى IBAN: DE89 3704 0044 0532 0130 00 — Reference: BYN-2026-000123.",
    sampleEn: "Example: SEPA transfer of €100 to IBAN DE89 3704 0044 0532 0130 00 — Reference: BYN-2026-000123.",
  },
  {
    id: "crypto", ar: "عملات رقمية", en: "Crypto", icon: "₿",
    descAr: "متاح عالميًا حتى في الدول التي لا تدعمها البطاقات. سنرسل لك عنوان محفظة مخصص لطلبك.",
    descEn: "Works globally, even where cards aren't supported. We'll email a dedicated wallet address for your donation.",
    examplesAr: "₿ Bitcoin (BTC) · Ξ Ethereum (ETH) · ₮ USDT (TRC20/ERC20) · USDC",
    examplesEn: "₿ Bitcoin (BTC) · Ξ Ethereum (ETH) · ₮ USDT (TRC20/ERC20) · USDC",
    stepsAr: [
      "اضغط زر التبرّع — سيصلك بريد فيه عنوان محفظة مخصّص لطلبك مع الشبكة (Network).",
      "افتح محفظتك (Binance / Trust Wallet / MetaMask…) واختر Send.",
      "الصق العنوان بدقّة، اختر نفس الشبكة (مثلاً USDT-TRC20)، وأدخل المبلغ.",
      "بعد تأكيد الشبكة (دقائق) يتحوّل الإيصال إلى «مكتمل» تلقائيًا.",
    ],
    stepsEn: [
      "Click the donate button — we'll email a dedicated wallet address and network for your donation.",
      "Open your wallet (Binance / Trust Wallet / MetaMask…) and choose Send.",
      "Paste the address exactly, pick the same network (e.g. USDT-TRC20), and enter the amount.",
      "Once the network confirms (a few minutes) your receipt flips to «Completed» automatically.",
    ],
    sampleAr: "مثال: إرسال 25 USDT على شبكة TRC20 إلى العنوان TXYZ…abc123 (الرسوم ≈ 1 USDT فقط).",
    sampleEn: "Example: Send 25 USDT on TRC20 network to TXYZ…abc123 (fees ≈ $1 only).",
  },
];

// Approximate FX rates: units of currency per 1 USD (updated 2026-07, static reference only)
const RATES: Record<Currency, number> = {
  USD: 1, EUR: 0.92, GBP: 0.78, SAR: 3.75, AED: 3.67, EGP: 48.5,
  TRY: 33, IDR: 16250, PKR: 278, INR: 84, MYR: 4.7, NGN: 1580,
  KES: 129, JPY: 156, CNY: 7.2, KRW: 1370, CAD: 1.36, AUD: 1.5,
};
const CURRENCIES = Object.keys(RATES) as Currency[];

// Sensible preset ladders per currency (native units)
const PRESETS: Partial<Record<Currency, number[]>> = {
  USD: [10, 25, 50, 100, 500, 1000],
  EUR: [10, 25, 50, 100, 500, 1000],
  GBP: [10, 25, 50, 100, 500, 1000],
  CAD: [10, 25, 50, 100, 500, 1000],
  AUD: [10, 25, 50, 100, 500, 1000],
  SAR: [25, 50, 100, 250, 500, 1000],
  AED: [25, 50, 100, 250, 500, 1000],
  EGP: [100, 250, 500, 1000, 2500, 5000],
  TRY: [100, 250, 500, 1000, 2500, 5000],
  IDR: [50000, 100000, 250000, 500000, 1000000, 2500000],
  PKR: [500, 1000, 2500, 5000, 10000, 25000],
  INR: [200, 500, 1000, 2500, 5000, 10000],
  MYR: [25, 50, 100, 250, 500, 1000],
  NGN: [1000, 2500, 5000, 10000, 25000, 50000],
  KES: [500, 1000, 2500, 5000, 10000, 25000],
  JPY: [1000, 2500, 5000, 10000, 25000, 50000],
  CNY: [50, 100, 250, 500, 1000, 2500],
  KRW: [10000, 25000, 50000, 100000, 250000, 500000],
};

// Timezone / language → default currency
const TZ_CURRENCY: Record<string, Currency> = {
  "Asia/Riyadh": "SAR", "Asia/Mecca": "SAR",
  "Asia/Dubai": "AED", "Asia/Muscat": "AED", "Asia/Qatar": "AED", "Asia/Bahrain": "AED", "Asia/Kuwait": "AED",
  "Africa/Cairo": "EGP",
  "Europe/Istanbul": "TRY",
  "Asia/Jakarta": "IDR", "Asia/Makassar": "IDR", "Asia/Jayapura": "IDR",
  "Asia/Karachi": "PKR",
  "Asia/Kolkata": "INR", "Asia/Calcutta": "INR",
  "Asia/Kuala_Lumpur": "MYR", "Asia/Singapore": "MYR",
  "Africa/Lagos": "NGN",
  "Africa/Nairobi": "KES",
  "Asia/Tokyo": "JPY",
  "Asia/Shanghai": "CNY", "Asia/Hong_Kong": "CNY",
  "Asia/Seoul": "KRW",
  "America/Toronto": "CAD", "America/Vancouver": "CAD",
  "Australia/Sydney": "AUD", "Australia/Melbourne": "AUD",
  "Europe/London": "GBP",
};

// ============ Country → payment method examples (for non-Muslims especially) ============
type CountryCode =
  | "US" | "GB" | "CA" | "AU" | "DE" | "FR" | "ES" | "IT" | "NL" | "SE"
  | "JP" | "KR" | "CN" | "IN" | "ID" | "MY" | "SG" | "PK" | "TR"
  | "BR" | "MX" | "NG" | "KE" | "ZA" | "SA" | "AE" | "EG" | "OTHER";

type CountryPay = {
  name: { ar: string; en: string };
  flag: string;
  currency?: Currency;
  methods: Partial<Record<PayMethod, { ar: string; en: string }>>;
};

const COUNTRIES: Record<CountryCode, CountryPay> = {
  US: { name: { ar: "الولايات المتحدة", en: "United States" }, flag: "🇺🇸", currency: "USD", methods: {
    card: { ar: "Visa / Mastercard / Amex / Discover — الأكثر استخدامًا.", en: "Visa / Mastercard / Amex / Discover — the standard." },
    paypal: { ar: "PayPal شائع جدًا وموثوق للتبرعات.", en: "PayPal is extremely common and trusted for donations." },
    apple_pay: { ar: "مفعّل على iPhone عبر Wallet.", en: "Enabled on iPhone via Apple Wallet." },
    google_pay: { ar: "مفعّل على Android عبر Google Wallet.", en: "Enabled on Android via Google Wallet." },
    bank_transfer: { ar: "ACH (رخيص، 1-3 أيام) أو Wire (فوري، برسوم).", en: "ACH (cheap, 1–3 days) or Wire (instant, fee)." },
    crypto: { ar: "BTC / ETH / USDC مقبولة.", en: "BTC / ETH / USDC accepted." },
  }},
  GB: { name: { ar: "المملكة المتحدة", en: "United Kingdom" }, flag: "🇬🇧", currency: "GBP", methods: {
    card: { ar: "Visa / Mastercard — بطاقات معظم البنوك البريطانية.", en: "Visa / Mastercard from any UK bank." },
    paypal: { ar: "PayPal UK مربوط بحسابك البنكي.", en: "PayPal UK linked to your bank." },
    apple_pay: { ar: "متاح على iPhone.", en: "Available on iPhone." },
    google_pay: { ar: "متاح على Android.", en: "Available on Android." },
    bank_transfer: { ar: "Faster Payments (فوري، بدون رسوم داخل المملكة).", en: "Faster Payments (instant, free within UK)." },
    crypto: { ar: "BTC / ETH عبر Coinbase / Kraken UK.", en: "BTC / ETH via Coinbase / Kraken UK." },
  }},
  CA: { name: { ar: "كندا", en: "Canada" }, flag: "🇨🇦", currency: "CAD", methods: {
    card: { ar: "Visa / Mastercard / Amex.", en: "Visa / Mastercard / Amex." },
    paypal: { ar: "PayPal Canada.", en: "PayPal Canada." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "Interac e-Transfer داخل كندا / Wire دولي.", en: "Interac e-Transfer inside Canada / Wire internationally." },
    crypto: { ar: "BTC / ETH / USDC.", en: "BTC / ETH / USDC." },
  }},
  AU: { name: { ar: "أستراليا", en: "Australia" }, flag: "🇦🇺", currency: "AUD", methods: {
    card: { ar: "Visa / Mastercard / Amex.", en: "Visa / Mastercard / Amex." },
    paypal: { ar: "PayPal Australia مربوط بحسابك.", en: "PayPal Australia linked to your bank." },
    apple_pay: { ar: "متاح على iPhone.", en: "Available on iPhone." },
    google_pay: { ar: "متاح على Android.", en: "Available on Android." },
    bank_transfer: { ar: "PayID / OSKO — فوري ومجاني.", en: "PayID / OSKO — instant and free." },
    crypto: { ar: "BTC / ETH عبر CoinSpot / Independent Reserve.", en: "BTC / ETH via CoinSpot / Independent Reserve." },
  }},
  DE: { name: { ar: "ألمانيا", en: "Germany" }, flag: "🇩🇪", currency: "EUR", methods: {
    card: { ar: "Visa / Mastercard (Girocard غالبًا محلي فقط).", en: "Visa / Mastercard (Girocard is usually domestic only)." },
    paypal: { ar: "PayPal شائع جدًا في ألمانيا.", en: "PayPal is extremely popular in Germany." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "SEPA Überweisung (مجاني داخل أوروبا، 1 يوم).", en: "SEPA transfer (free inside EU, ~1 business day)." },
    crypto: { ar: "BTC / ETH عبر Bitpanda / Coinbase.", en: "BTC / ETH via Bitpanda / Coinbase." },
  }},
  FR: { name: { ar: "فرنسا", en: "France" }, flag: "🇫🇷", currency: "EUR", methods: {
    card: { ar: "Carte Bancaire (CB) / Visa / Mastercard.", en: "Carte Bancaire (CB) / Visa / Mastercard." },
    paypal: { ar: "PayPal France.", en: "PayPal France." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "SEPA / Virement (مجاني داخل أوروبا).", en: "SEPA / Virement (free within EU)." },
    crypto: { ar: "BTC / ETH عبر Binance FR / Coinbase.", en: "BTC / ETH via Binance FR / Coinbase." },
  }},
  ES: { name: { ar: "إسبانيا", en: "Spain" }, flag: "🇪🇸", currency: "EUR", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    paypal: { ar: "PayPal ES.", en: "PayPal ES." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "Bizum (فوري بين البنوك الإسبانية) / SEPA.", en: "Bizum (instant between Spanish banks) / SEPA." },
    crypto: { ar: "BTC / ETH.", en: "BTC / ETH." },
  }},
  IT: { name: { ar: "إيطاليا", en: "Italy" }, flag: "🇮🇹", currency: "EUR", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    paypal: { ar: "PayPal IT شائع.", en: "PayPal IT is popular." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "Bonifico SEPA (مجاني داخل أوروبا).", en: "SEPA Bonifico (free within EU)." },
    crypto: { ar: "BTC / ETH.", en: "BTC / ETH." },
  }},
  NL: { name: { ar: "هولندا", en: "Netherlands" }, flag: "🇳🇱", currency: "EUR", methods: {
    card: { ar: "Visa / Mastercard (كثير من المتاجر تفضّل iDEAL).", en: "Visa / Mastercard (many merchants prefer iDEAL)." },
    paypal: { ar: "PayPal NL.", en: "PayPal NL." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "iDEAL / SEPA — فوري داخل هولندا.", en: "iDEAL / SEPA — instant inside NL." },
    crypto: { ar: "BTC / ETH عبر Bitvavo.", en: "BTC / ETH via Bitvavo." },
  }},
  SE: { name: { ar: "السويد", en: "Sweden" }, flag: "🇸🇪", currency: "EUR", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    paypal: { ar: "PayPal SE.", en: "PayPal SE." },
    apple_pay: { ar: "iPhone عبر Wallet.", en: "iPhone via Wallet." },
    google_pay: { ar: "Android عبر Google Wallet.", en: "Android via Google Wallet." },
    bank_transfer: { ar: "Swish (فوري بين البنوك السويدية) / SEPA.", en: "Swish (instant between Swedish banks) / SEPA." },
    crypto: { ar: "BTC / ETH.", en: "BTC / ETH." },
  }},
  JP: { name: { ar: "اليابان", en: "Japan" }, flag: "🇯🇵", currency: "JPY", methods: {
    card: { ar: "JCB / Visa / Mastercard.", en: "JCB / Visa / Mastercard." },
    paypal: { ar: "PayPal Japan (أقل شيوعًا محليًا).", en: "PayPal Japan (less common domestically)." },
    apple_pay: { ar: "متاح مع Suica/iD على iPhone.", en: "Available with Suica / iD on iPhone." },
    google_pay: { ar: "Google Pay على Android.", en: "Google Pay on Android." },
    bank_transfer: { ar: "Furikomi (振込) من أي بنك ياباني.", en: "Furikomi (振込) from any Japanese bank." },
    crypto: { ar: "BTC / ETH عبر bitFlyer / Coincheck.", en: "BTC / ETH via bitFlyer / Coincheck." },
  }},
  KR: { name: { ar: "كوريا الجنوبية", en: "South Korea" }, flag: "🇰🇷", currency: "KRW", methods: {
    card: { ar: "Visa / Mastercard (البطاقات المحلية قد لا تعمل دوليًا).", en: "Visa / Mastercard (local cards may not work internationally)." },
    paypal: { ar: "PayPal Korea.", en: "PayPal Korea." },
    apple_pay: { ar: "متاح حديثًا على iPhone.", en: "Recently available on iPhone." },
    google_pay: { ar: "محدود — Samsung Pay أكثر شيوعًا.", en: "Limited — Samsung Pay is more common." },
    bank_transfer: { ar: "تحويل بنكي محلي (계좌이체) — الأكثر شيوعًا.", en: "Domestic bank transfer (계좌이체) — very common." },
    crypto: { ar: "BTC / ETH عبر Upbit / Bithumb.", en: "BTC / ETH via Upbit / Bithumb." },
  }},
  CN: { name: { ar: "الصين", en: "China" }, flag: "🇨🇳", currency: "CNY", methods: {
    card: { ar: "UnionPay محلي؛ Visa/Mastercard للبطاقات الدولية فقط.", en: "UnionPay domestically; Visa/Mastercard only on international cards." },
    bank_transfer: { ar: "تحويل بنكي عبر ICBC / Bank of China.", en: "Bank transfer via ICBC / Bank of China." },
    crypto: { ar: "متاح عبر P2P (USDT شائع).", en: "Available via P2P (USDT common)." },
  }},
  IN: { name: { ar: "الهند", en: "India" }, flag: "🇮🇳", currency: "INR", methods: {
    card: { ar: "RuPay / Visa / Mastercard.", en: "RuPay / Visa / Mastercard." },
    paypal: { ar: "PayPal India (للتحويلات الدولية).", en: "PayPal India (for international transfers)." },
    google_pay: { ar: "Google Pay UPI — الأكثر شيوعًا في الهند.", en: "Google Pay UPI — dominant in India." },
    bank_transfer: { ar: "NEFT / IMPS / RTGS — رخيصة وسريعة.", en: "NEFT / IMPS / RTGS — cheap and fast." },
    crypto: { ar: "BTC / ETH / USDT عبر WazirX / CoinDCX.", en: "BTC / ETH / USDT via WazirX / CoinDCX." },
  }},
  ID: { name: { ar: "إندونيسيا", en: "Indonesia" }, flag: "🇮🇩", currency: "IDR", methods: {
    card: { ar: "Visa / Mastercard (تحقّق من تفعيل الدفع الدولي).", en: "Visa / Mastercard (verify international payments are enabled)." },
    bank_transfer: { ar: "BCA / Mandiri / BNI — تحويلات فورية بين البنوك.", en: "BCA / Mandiri / BNI — instant interbank transfers." },
    crypto: { ar: "BTC / USDT عبر Indodax / Tokocrypto.", en: "BTC / USDT via Indodax / Tokocrypto." },
  }},
  MY: { name: { ar: "ماليزيا", en: "Malaysia" }, flag: "🇲🇾", currency: "MYR", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    bank_transfer: { ar: "FPX / DuitNow (فوري بين البنوك الماليزية).", en: "FPX / DuitNow (instant between Malaysian banks)." },
    crypto: { ar: "BTC / ETH عبر Luno MY.", en: "BTC / ETH via Luno MY." },
  }},
  SG: { name: { ar: "سنغافورة", en: "Singapore" }, flag: "🇸🇬", currency: "MYR", methods: {
    card: { ar: "Visa / Mastercard / Amex.", en: "Visa / Mastercard / Amex." },
    paypal: { ar: "PayPal Singapore.", en: "PayPal Singapore." },
    apple_pay: { ar: "متاح على iPhone.", en: "Available on iPhone." },
    google_pay: { ar: "متاح على Android.", en: "Available on Android." },
    bank_transfer: { ar: "PayNow (فوري بين البنوك) / FAST.", en: "PayNow (instant between banks) / FAST." },
    crypto: { ar: "BTC / ETH عبر Coinhako / Independent Reserve.", en: "BTC / ETH via Coinhako / Independent Reserve." },
  }},
  PK: { name: { ar: "باكستان", en: "Pakistan" }, flag: "🇵🇰", currency: "PKR", methods: {
    card: { ar: "Visa / Mastercard (فعّل الدفع الدولي مع البنك أولًا).", en: "Visa / Mastercard (enable international payments with your bank first)." },
    bank_transfer: { ar: "IBFT / RAAST بين البنوك الباكستانية.", en: "IBFT / RAAST between Pakistani banks." },
    crypto: { ar: "USDT عبر P2P (منظّم).", en: "USDT via P2P (regulated)." },
  }},
  TR: { name: { ar: "تركيا", en: "Türkiye" }, flag: "🇹🇷", currency: "TRY", methods: {
    card: { ar: "Visa / Mastercard / Troy.", en: "Visa / Mastercard / Troy." },
    paypal: { ar: "غير متاح رسميًا في تركيا حاليًا.", en: "Not officially available in Türkiye currently." },
    bank_transfer: { ar: "FAST / EFT / Havale — بين البنوك التركية.", en: "FAST / EFT / Havale — between Turkish banks." },
    crypto: { ar: "BTC / USDT عبر BtcTurk / Binance TR.", en: "BTC / USDT via BtcTurk / Binance TR." },
  }},
  BR: { name: { ar: "البرازيل", en: "Brazil" }, flag: "🇧🇷", currency: "USD", methods: {
    card: { ar: "Visa / Mastercard / Elo.", en: "Visa / Mastercard / Elo." },
    paypal: { ar: "PayPal Brasil.", en: "PayPal Brasil." },
    google_pay: { ar: "Google Pay على Android.", en: "Google Pay on Android." },
    bank_transfer: { ar: "PIX — فوري ومجاني (24/7).", en: "PIX — instant and free (24/7)." },
    crypto: { ar: "BTC / USDT عبر Mercado Bitcoin.", en: "BTC / USDT via Mercado Bitcoin." },
  }},
  MX: { name: { ar: "المكسيك", en: "Mexico" }, flag: "🇲🇽", currency: "USD", methods: {
    card: { ar: "Visa / Mastercard / Carnet.", en: "Visa / Mastercard / Carnet." },
    paypal: { ar: "PayPal México.", en: "PayPal México." },
    bank_transfer: { ar: "SPEI — فوري بين البنوك المكسيكية.", en: "SPEI — instant between Mexican banks." },
    crypto: { ar: "BTC / USDT عبر Bitso.", en: "BTC / USDT via Bitso." },
  }},
  NG: { name: { ar: "نيجيريا", en: "Nigeria" }, flag: "🇳🇬", currency: "NGN", methods: {
    card: { ar: "Verve / Visa / Mastercard (يلزم تفعيل الدفع الدولي).", en: "Verve / Visa / Mastercard (international payments must be enabled)." },
    bank_transfer: { ar: "NIP (فوري) بين البنوك النيجيرية.", en: "NIP (instant) between Nigerian banks." },
    crypto: { ar: "BTC / USDT عبر Binance P2P.", en: "BTC / USDT via Binance P2P." },
  }},
  KE: { name: { ar: "كينيا", en: "Kenya" }, flag: "🇰🇪", currency: "KES", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    bank_transfer: { ar: "M-Pesa Paybill / تحويل بنكي.", en: "M-Pesa Paybill / bank transfer." },
    crypto: { ar: "BTC / USDT عبر P2P.", en: "BTC / USDT via P2P." },
  }},
  ZA: { name: { ar: "جنوب أفريقيا", en: "South Africa" }, flag: "🇿🇦", currency: "USD", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    paypal: { ar: "PayPal ZA (عبر FNB).", en: "PayPal ZA (via FNB)." },
    bank_transfer: { ar: "EFT / PayShap — بين البنوك.", en: "EFT / PayShap — between banks." },
    crypto: { ar: "BTC / ETH عبر Luno / VALR.", en: "BTC / ETH via Luno / VALR." },
  }},
  SA: { name: { ar: "السعودية", en: "Saudi Arabia" }, flag: "🇸🇦", currency: "SAR", methods: {
    card: { ar: "mada / Visa / Mastercard.", en: "mada / Visa / Mastercard." },
    apple_pay: { ar: "مدعوم على mada — الأكثر شيوعًا.", en: "Supported on mada — very common." },
    bank_transfer: { ar: "IBAN عبر sarie — فوري داخل المملكة.", en: "IBAN via sarie — instant inside KSA." },
    crypto: { ar: "BTC / USDT عبر P2P (منظّم).", en: "BTC / USDT via P2P (regulated)." },
  }},
  AE: { name: { ar: "الإمارات", en: "United Arab Emirates" }, flag: "🇦🇪", currency: "AED", methods: {
    card: { ar: "Visa / Mastercard.", en: "Visa / Mastercard." },
    apple_pay: { ar: "متاح على iPhone.", en: "Available on iPhone." },
    google_pay: { ar: "متاح على Android.", en: "Available on Android." },
    bank_transfer: { ar: "IBAN عبر UAEFTS.", en: "IBAN via UAEFTS." },
    crypto: { ar: "BTC / USDT عبر BitOasis / Binance.", en: "BTC / USDT via BitOasis / Binance." },
  }},
  EG: { name: { ar: "مصر", en: "Egypt" }, flag: "🇪🇬", currency: "EGP", methods: {
    card: { ar: "Meeza / Visa / Mastercard (فعّل الدفع الدولي).", en: "Meeza / Visa / Mastercard (enable international payments)." },
    bank_transfer: { ar: "InstaPay بين البنوك المصرية.", en: "InstaPay between Egyptian banks." },
    crypto: { ar: "USDT عبر P2P (غير رسمي).", en: "USDT via P2P (informal)." },
  }},
  OTHER: { name: { ar: "دولة أخرى / عالميًا", en: "Other / Global" }, flag: "🌍", methods: {
    card: { ar: "Visa / Mastercard تعمل في أغلب الدول.", en: "Visa / Mastercard work in most countries." },
    paypal: { ar: "PayPal يغطي ~200 دولة.", en: "PayPal covers ~200 countries." },
    bank_transfer: { ar: "تحويل SWIFT دولي (قد يستغرق 1–3 أيام).", en: "International SWIFT wire (may take 1–3 days)." },
    crypto: { ar: "BTC / USDT — الأوسع انتشارًا حيث لا تعمل البطاقات.", en: "BTC / USDT — best fallback where cards fail." },
  }},
};

const TZ_COUNTRY: Record<string, CountryCode> = {
  "America/New_York": "US", "America/Los_Angeles": "US", "America/Chicago": "US", "America/Denver": "US",
  "America/Toronto": "CA", "America/Vancouver": "CA",
  "Europe/London": "GB",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU",
  "Europe/Berlin": "DE", "Europe/Paris": "FR", "Europe/Madrid": "ES", "Europe/Rome": "IT",
  "Europe/Amsterdam": "NL", "Europe/Stockholm": "SE",
  "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Shanghai": "CN", "Asia/Hong_Kong": "CN",
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
  "Asia/Jakarta": "ID", "Asia/Kuala_Lumpur": "MY", "Asia/Singapore": "SG",
  "Asia/Karachi": "PK", "Europe/Istanbul": "TR",
  "America/Sao_Paulo": "BR", "America/Mexico_City": "MX",
  "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Johannesburg": "ZA",
  "Asia/Riyadh": "SA", "Asia/Mecca": "SA",
  "Asia/Dubai": "AE", "Asia/Muscat": "AE", "Asia/Qatar": "AE", "Asia/Bahrain": "AE", "Asia/Kuwait": "AE",
  "Africa/Cairo": "EG",
};

function detectCountry(): CountryCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_COUNTRY[tz]) return TZ_COUNTRY[tz];
    const loc = (navigator.language || "").toUpperCase();
    const m = loc.match(/[-_]([A-Z]{2})/);
    if (m && (COUNTRIES as Record<string, unknown>)[m[1]]) return m[1] as CountryCode;
  } catch {}
  return "OTHER";
}

function detectCurrency(lang: Lang): Currency {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_CURRENCY[tz]) return TZ_CURRENCY[tz];
    const locale = (navigator.language || "").toLowerCase();
    if (locale.includes("-sa")) return "SAR";
    if (locale.includes("-ae")) return "AED";
    if (locale.includes("-eg")) return "EGP";
    if (locale.includes("-gb")) return "GBP";
    if (locale.includes("-tr") || locale.startsWith("tr")) return "TRY";
    if (locale.includes("-id") || locale.startsWith("id")) return "IDR";
    if (locale.includes("-pk") || locale.startsWith("ur")) return "PKR";
    if (locale.includes("-in") || locale.startsWith("hi")) return "INR";
    if (locale.includes("-my")) return "MYR";
    if (locale.includes("-ng")) return "NGN";
    if (locale.includes("-ke") || locale.startsWith("sw")) return "KES";
    if (locale.startsWith("ja")) return "JPY";
    if (locale.startsWith("zh")) return "CNY";
    if (locale.startsWith("ko")) return "KRW";
    if (locale.startsWith("fr") || locale.startsWith("de") || locale.startsWith("es") || locale.startsWith("pt") || locale.startsWith("it")) return "EUR";
  } catch {}
  return lang === "ar" ? "SAR" : "USD";
}

function fmt(amount: number, currency: Currency, lang: Lang) {
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar" : "en", {
      style: "currency", currency, maximumFractionDigits: ["JPY","KRW","IDR"].includes(currency) ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

function convert(amount: number, from: Currency, to: Currency) {
  const usd = amount / RATES[from];
  return usd * RATES[to];
}

const T = {
  ar: {
    eyebrow: "SADAQAH JARIYAH · WAQF",
    heroA: "صدقةٌ",
    heroB: "جاريةٌ",
    heroC: "لا تنقطع",
    heroSub: "ساهم في إيصال نور الإسلام لغير المسلمين حول العالم. كلّ من اهتدى بسببك، لك مثل أجره.",
    quote: "«إذا مات ابن آدم انقطع عمله إلا من ثلاث: صدقةٍ جارية…» — صحيح مسلم 1631",
    sjTitle: "الصدقة الجارية",
    sjBody: "عطاءٌ لا ينقطع ثوابه ما دام أثره باقيًا: مصحفٌ يُقرأ، علمٌ يُنشر، دعوةٌ توصِل قلبًا إلى ربّه. كلّ إنسان يهتدي بسبب تبرّعك يجري لك أجرُه — حتى بعد رحيلك.",
    waqfTitle: "الوقف الدائم",
    waqfBody: "أصلٌ محبوسٌ لا يُباع ولا يُوهب، تُصرف ثمرتُه في الدعوة: خوادم، ترجمات، هدايا للمسلمين الجدد، ومحتوى شرعيّ موثّق. يعمل ما بقيت المنصّة.",
    waqfLink: "التفاصيل الكاملة في صفحة الوقف.",
    typeLabel: "نوع التبرّع",
    sj: "صدقة جارية",
    sjDesc: "أجرٌ يجري عليك بعد الموت",
    waqf: "وقف دائم",
    waqfDesc: "أصلٌ محبوس، ثمرتُه دعوة",
    amount: "المبلغ",
    name: "الاسم",
    namePh: "اسمك الكريم",
    email: "البريد الإلكتروني",
    emailHint: "(لإرسال الإيصال)",
    purpose: "نية التبرّع",
    purposeHint: "(اختياري)",
    purposePh: "مثال: عن روح والدي رحمه الله",
    payLabel: "طريقة الدفع",
    payNote: "كلّ طرق الدفع تصدر إيصالًا فوريًّا. للتحويل البنكيّ والعملات الرقميّة تصلك التفاصيل عبر البريد.",
    submit: (a: string) => `تبرّع بـ ${a}`,
    approx: "ما يعادل تقريبًا",
    autoDetected: "تمّ اختيار العملة تلقائيًّا حسب موقعك — يمكنك تغييرها.",
    fxNote: "أسعار التحويل تقريبيّة للاسترشاد فقط؛ سيتم تحصيل المبلغ بالعملة المختارة.",
    submitting: "جاري التسجيل…",
    disclaimer: "⚠️ بوابة الدفع قيد التهيئة. سيتم تسجيل تبرّعك وإرسال تفاصيل الدفع إلى بريدك. كلّ تبرّع موثّق برقم إيصال فريد.",
    trust: [{ t: "شفافية كاملة" }, { t: "إيصال موثّق" }, { t: "تأكيد بالبريد" }],
    err: "الرجاء إدخال الاسم ومبلغ صحيح",
    ok: "تم تسجيل تبرّعك — جزاك الله خيرًا",
    emailOk: "تم إرسال إيصالك إلى بريدك (سيصلك خلال دقائق)",
    fail: "حدث خطأ، حاول مرة أخرى",
    receiptTitle: "تقبّل الله منك",
    receiptSub: "إيصال تبرّعك — احتفظ به للمرجع",
    thankYou: "جزاك الله خيرًا على كرمك — نسأل الله أن يجعله في ميزان حسناتك وصدقةً جاريةً لا تنقطع.",
    rNumber: "رقم الإيصال", rDonor: "المتبرّع", rType: "النوع", rAmount: "المبلغ", rStatus: "الحالة",
    rDate: "التاريخ", rPay: "طريقة الدفع",
    pending: "بانتظار إتمام الدفع",
    print: "طباعة الإيصال",
    downloadPdf: "تنزيل الإيصال PDF",
    pdfBuilding: "جارٍ إنشاء الملف…",
    pdfDone: "تم تنزيل الإيصال",
    pdfFail: "تعذّر إنشاء الملف",
    again: "تبرّع جديد",
    saveNote: "احتفظ برقم الإيصال. ستصلك رسالة بريدية بتفاصيل الدفع خلال دقائق إن أدخلت بريدك.",
  },
  en: {
    eyebrow: "SADAQAH JARIYAH · WAQF",
    heroA: "A charity",
    heroB: "that flows",
    heroC: "forever",
    heroSub: "Help carry the light of Islam to non-Muslims across the world. For every heart guided through you, you receive the same reward.",
    quote: "\"When a person dies, his deeds end except three: a continuous charity…\" — Sahih Muslim 1631",
    sjTitle: "Sadaqah Jariyah",
    sjBody: "A gift whose reward keeps flowing as long as its impact remains: a Qur'an read, knowledge spread, a soul guided to its Lord. Every person guided through your donation earns you the same reward — even after you are gone.",
    waqfTitle: "Permanent Waqf",
    waqfBody: "An endowment that is never sold nor given away. Its fruit funds da'wah: servers, translations, gifts for new Muslims, and verified scholarly content — as long as this platform lives.",
    waqfLink: "See the full breakdown on the Waqf page.",
    typeLabel: "Donation type",
    sj: "Sadaqah Jariyah",
    sjDesc: "Reward that flows to you after death",
    waqf: "Permanent Waqf",
    waqfDesc: "An endowment whose fruit funds da'wah",
    amount: "Amount",
    name: "Full name",
    namePh: "Your name",
    email: "Email",
    emailHint: "(for the receipt)",
    purpose: "Intention",
    purposeHint: "(optional)",
    purposePh: "e.g. on behalf of my late parents",
    payLabel: "Payment method",
    payNote: "Every method issues an instant receipt. For bank transfer and crypto, payment details are emailed to you.",
    submit: (a: string) => `Donate ${a}`,
    approx: "Approximately",
    autoDetected: "Currency was auto-selected based on your location — feel free to change it.",
    fxNote: "Conversion rates are approximate for reference only; you will be charged in the selected currency.",
    submitting: "Processing…",
    disclaimer: "⚠️ The payment gateway is being finalized. Your pledge is recorded and payment details will be emailed to you. Every donation is tracked with a unique receipt number.",
    trust: [{ t: "Full transparency" }, { t: "Verified receipt" }, { t: "Email confirmation" }],
    err: "Please enter your name and a valid amount",
    ok: "Your donation is recorded — may Allah reward you",
    emailOk: "Receipt sent to your email (arrives in a few minutes)",
    fail: "Something went wrong, please try again",
    receiptTitle: "May Allah accept from you",
    receiptSub: "Your donation receipt — keep it for your records",
    thankYou: "Thank you for your generosity — may Allah accept this from you and make it a continuous charity whose reward never ends.",
    rNumber: "Receipt #", rDonor: "Donor", rType: "Type", rAmount: "Amount", rStatus: "Status",
    rDate: "Date", rPay: "Payment method",
    pending: "Awaiting payment",
    print: "Print receipt",
    downloadPdf: "Download PDF receipt",
    pdfBuilding: "Generating file…",
    pdfDone: "Receipt downloaded",
    pdfFail: "Could not generate file",
    again: "Make another donation",
    saveNote: "Save your receipt number. A payment-confirmation email will follow shortly if you entered your address.",
  },
} as const;

function DonatePage() {
  return FUNDRAISING_PAUSED ? <FundraisingPaused /> : <OpenDonatePage />;
}

function OpenDonatePage() {
  const submit = useServerFn(submitDonation);
  const [lang, setLangState] = useState<Lang>("ar");

  // Hydrate saved preference after mount (SSR-safe)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bayyinah:lang");
      if (saved === "ar" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const setLang = (v: Lang) => {
    setLangState(v);
    try { localStorage.setItem("bayyinah:lang", v); } catch {}
  };
  const [type, setType] = useState<DonationType>("sadaqah_jariyah");
  const [amount, setAmount] = useState<number>(50);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [currencyAuto, setCurrencyAuto] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [notifyChannel, setNotifyChannel] = useState<"none" | "sms" | "whatsapp">("none");
  const [waOptIn, setWaOptIn] = useState(false);
  type NotifyStage = "pending" | "confirmed" | "allocated" | "impact_reported";
  const [notifyStages, setNotifyStages] = useState<NotifyStage[]>([
    "pending", "confirmed", "allocated", "impact_reported",
  ]);
  const toggleStage = (s: NotifyStage) =>
    setNotifyStages((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const [purpose, setPurpose] = useState("");
  const [payMethod, setPayMethod] = useState<PayMethod>("card");
  const [country, setCountry] = useState<CountryCode>("OTHER");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<{ number: string; amount: number; currency: string; type: DonationType; name: string; pay: PayMethod; date: string } | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);

  async function downloadReceiptPdf() {
    if (!receipt) return;
    setPdfLoading(true);
    try {
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const JsPDF = jspdfMod.jsPDF;
      const node = buildReceiptNode(receipt);
      document.body.appendChild(node);
      const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
      document.body.removeChild(node);
      const img = canvas.toDataURL("image/png");
      const pdf = new JsPDF({ unit: "pt", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 32;
      const w = pageW - margin * 2;
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(img, "PNG", margin, margin, w, Math.min(h, pageH - margin * 2));
      pdf.save(`Al-Fitrah-Receipt-${receipt.number}.pdf`);
      toast.success(t.pdfDone);
    } catch (e) {
      console.error(e);
      toast.error(t.pdfFail);
    } finally {
      setPdfLoading(false);
    }
  }

  function buildReceiptNode(r: NonNullable<typeof receipt>) {
    const el = document.createElement("div");
    el.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;padding:40px;background:#ffffff;color:#111;font-family:'Segoe UI',Tahoma,Arial,sans-serif;";
    const payMethodObj = PAY_METHODS.find((p) => p.id === r.pay);
    const payAr = payMethodObj?.ar ?? r.pay;
    const payEn = payMethodObj?.en ?? r.pay;
    const typeAr = r.type === "waqf" ? "وقف دائم" : "صدقة جارية";
    const typeEn = r.type === "waqf" ? "Permanent Waqf" : "Sadaqah Jariyah";
    const dateAr = new Date(r.date).toLocaleString("ar", { dateStyle: "long", timeStyle: "short" });
    const dateEn = new Date(r.date).toLocaleString("en", { dateStyle: "long", timeStyle: "short" });
    const amountFmt = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(r.amount);
    const amountStr = `${amountFmt} ${r.currency}`;
    const gold = "#14213D";
    const rowStyle = "display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:10px 0;border-bottom:1px solid #eee;";
    const labelAr = "font-weight:600;color:#333;text-align:right;flex:1;";
    const labelEn = "font-weight:600;color:#333;text-align:left;flex:1;font-size:12px;color:#666;";
    const valStyle = "font-weight:700;color:#111;text-align:center;flex:1.2;";
    el.innerHTML = `
      <div style="text-align:center;border-bottom:3px solid ${gold};padding-bottom:20px;margin-bottom:24px;">
        <div style="font-size:28px;font-weight:800;color:${gold};letter-spacing:1px;">الفطرة · Al-Fitrah</div>
        <div style="font-size:13px;color:#666;margin-top:6px;">إيصال تبرّع رسمي · Official Donation Receipt</div>
      </div>
      <div style="text-align:center;margin-bottom:28px;">
        <div style="font-size:22px;font-weight:700;color:${gold};" dir="rtl">تقبّل الله منك</div>
        <div style="font-size:16px;color:#333;margin-top:4px;">May Allah accept from you</div>
      </div>
      <div style="border:1px solid #e5e5e5;border-radius:12px;padding:20px;background:#fafafa;">
        ${row("رقم الإيصال", "Receipt #", r.number, true)}
        ${row("المتبرّع", "Donor", r.name)}
        ${row("نوع التبرّع", "Donation type", `${typeAr} / ${typeEn}`)}
        ${row("المبلغ", "Amount", amountStr, true)}
        ${row("العملة", "Currency", r.currency, true)}
        ${row("طريقة الدفع", "Payment method", `${payAr} / ${payEn}`)}
        ${row("التاريخ (ميلادي)", "Date", dateEn, true)}
        ${row("التاريخ (بالعربية)", "Date (Arabic)", dateAr)}
        ${row("الحالة", "Status", "بانتظار الدفع · Awaiting payment")}
      </div>
      <div style="margin-top:24px;padding:16px;background:#eef8f9;border:1px solid ${gold}33;border-radius:10px;">
        <div dir="rtl" style="font-size:13px;color:#333;line-height:1.9;text-align:right;">
          جزاك الله خيرًا على كرمك — نسأل الله أن يجعله في ميزان حسناتك وصدقةً جاريةً لا تنقطع.
        </div>
        <div style="font-size:12px;color:#555;line-height:1.7;margin-top:8px;">
          Thank you for your generosity — may Allah accept this from you and make it a continuous charity whose reward never ends.
        </div>
      </div>
      <div style="margin-top:24px;text-align:center;font-size:11px;color:#888;line-height:1.7;">
        هذا الإيصال حجّة على استلام تبرّعك · This receipt confirms your donation pledge.<br/>
        بريد التأكيد سيصلك خلال دقائق · A confirmation email will arrive shortly.<br/>
        <span style="color:${gold};font-weight:600;">fitrahglobal.lovable.app</span>
      </div>
    `;
    function row(kAr: string, kEn: string, raw: string, mono = false) {
      // The donor typed some of these values, and the result goes into innerHTML.
      const v = escapeHtml(raw);
      return `<div style="${rowStyle}">
        <div style="${labelAr}" dir="rtl">${kAr}</div>
        <div style="${valStyle}${mono ? "font-family:'Courier New',monospace;" : ""}" dir="ltr">${v}</div>
        <div style="${labelEn}">${kEn}</div>
      </div>`;
    }
    return el;
  }


  // Auto-detect currency on first mount (respect user override in localStorage)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bayyinah:currency") as Currency | null;
      if (saved && CURRENCIES.includes(saved)) { setCurrency(saved); return; }
      const detected = detectCurrency(lang);
      setCurrency(detected);
      setCurrencyAuto(true);
      const p = PRESETS[detected]?.[2] ?? 50;
      setAmount(p);
    } catch {}
    try {
      const savedCountry = localStorage.getItem("bayyinah:country") as CountryCode | null;
      if (savedCountry && COUNTRIES[savedCountry]) setCountry(savedCountry);
      else setCountry(detectCountry());
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onCountryChange = (c: CountryCode) => {
    setCountry(c);
    try { localStorage.setItem("bayyinah:country", c); } catch {}
    // If the currently-picked payment method isn't available in this country, fall back to card.
    const methods = COUNTRIES[c].methods;
    if (!methods[payMethod]) {
      const first = (Object.keys(methods) as PayMethod[])[0];
      if (first) setPayMethod(first);
    }
    // Also snap currency to the country's local currency (unless user manually overrode already)
    const cur = COUNTRIES[c].currency;
    if (cur && CURRENCIES.includes(cur)) {
      setCurrency(cur);
      setCurrencyAuto(true);
      const p = PRESETS[cur]?.[2];
      if (p) setAmount(p);
    }
  };

  const t = T[lang];
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const arFont = isAr ? "font-arabic" : "";
  const presets = PRESETS[currency] ?? [10, 25, 50, 100, 500, 1000];

  const onCurrencyChange = (c: Currency) => {
    setCurrency(c);
    setCurrencyAuto(false);
    try { localStorage.setItem("bayyinah:currency", c); } catch {}
    // Rescale amount from previous currency to a sensible preset near equivalent
    const equiv = convert(amount, currency, c);
    const nearest = (PRESETS[c] ?? [equiv]).reduce((best, p) => Math.abs(p - equiv) < Math.abs(best - equiv) ? p : best, (PRESETS[c] ?? [equiv])[0]);
    setAmount(nearest);
  };

  // Approximate equivalents to display (skip the selected currency)
  const equivalents = (["USD", "EUR", "SAR"] as Currency[]).filter((c) => c !== currency).slice(0, 2);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || amount <= 0) { toast.error(t.err); return; }

    // Phone is optional overall, but required + must be E.164 if a channel is selected.
    let normalizedPhone = "";
    if (phone.trim() || notifyChannel !== "none") {
      const check = toE164(phone);
      if (!check.ok) {
        if (notifyChannel !== "none" || phone.trim()) {
          const msg = phoneErrorMessage(check.code, lang);
          setPhoneError(msg);
          toast.error(msg);
          return;
        }
      } else {
        normalizedPhone = check.e164;
        setPhoneError(null);
      }
    }

    // WhatsApp requires explicit opt-in when a valid phone + WA channel is chosen.
    if (normalizedPhone && notifyChannel === "whatsapp" && !waOptIn) {
      const msg = lang === "ar"
        ? "لتفعيل واتساب، يرجى الموافقة على استلام التحديثات عبر واتساب."
        : "To enable WhatsApp, please opt in to receive updates via WhatsApp.";
      toast.error(msg);
      return;
    }

    setLoading(true);
    try {
      const res = await submit({
        data: { name, email, phone: normalizedPhone, notify_channel: normalizedPhone ? notifyChannel : "none", notify_stages: notifyStages, whatsapp_opt_in: notifyChannel === "whatsapp" && waOptIn, amount, currency, donation_type: type, purpose, payment_method: payMethod, lang, website },
      });
      setReceipt({ number: res.receipt_number, amount, currency, type, name, pay: payMethod, date: new Date().toISOString() });
      toast.success(t.ok);
      if (email) toast.message(t.emailOk);
    } catch (err) {
      console.error(err);
      toast.error(t.fail);
    } finally {
      setLoading(false);
    }
  }

  const LangToggle = (
    <div className="fixed top-20 z-40 flex items-center gap-1 rounded-full border border-border bg-card/95 backdrop-blur px-1 py-1 shadow-elegant" style={{ [isAr ? "left" : "right"]: "1rem" } as React.CSSProperties}>
      <Languages className="w-4 h-4 text-gold mx-1" />
      <button type="button" onClick={() => setLang("ar")}
        className={`px-3 py-1 rounded-full text-sm font-semibold transition ${isAr ? "bg-gold-gradient text-white" : "text-muted-foreground hover:text-primary"}`}>
        العربية
      </button>
      <button type="button" onClick={() => setLang("en")}
        className={`px-3 py-1 rounded-full text-sm font-semibold transition ${!isAr ? "bg-gold-gradient text-white" : "text-muted-foreground hover:text-primary"}`}>
        English
      </button>
    </div>
  );

  if (receipt) {
    return (
      <main dir={dir} className="min-h-screen bg-background text-foreground">
        <SiteHeader lang={lang} />
        {LangToggle}
        <section className="max-w-2xl mx-auto px-6 pt-32 pb-24">
          <div className="rounded-3xl border border-gold/40 bg-card p-10 text-center shadow-elegant">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-gradient mb-6">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
            </div>
            <h1 className={`text-3xl md:text-4xl font-bold text-primary mb-3 ${arFont}`}>{t.receiptTitle}</h1>
            <p className={`text-muted-foreground mb-8 ${arFont}`}>{t.receiptSub}</p>

            <div dir={dir} className={`text-start bg-background/50 border border-border rounded-2xl p-6 space-y-3 ${arFont}`}>
              <Row k={t.rNumber} v={receipt.number} mono />
              <Row k={t.rDonor} v={receipt.name} />
              <Row k={t.rType} v={receipt.type === "waqf" ? t.waqf : t.sj} />
              <Row k={t.rAmount} v={`${new Intl.NumberFormat(isAr ? "ar" : "en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(receipt.amount)} ${receipt.currency}`} numeric />
              <Row k={t.rPay} v={(PAY_METHODS.find(p => p.id === receipt.pay)?.[lang]) ?? receipt.pay} />
              <Row k={t.rDate} v={new Date(receipt.date).toLocaleString(isAr ? "ar" : "en", { dateStyle: "medium", timeStyle: "short" })} />
              <Row k={t.rStatus} v={t.pending} />
            </div>

            <p className={`mt-6 text-base text-foreground/80 leading-loose ${arFont}`}>{t.thankYou}</p>
            <p className={`mt-3 text-sm text-muted-foreground leading-loose ${arFont}`}>{t.saveNote}</p>

            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Button onClick={() => window.print()} variant="outline">{t.print}</Button>
              <Button onClick={downloadReceiptPdf} disabled={pdfLoading} variant="outline" className="border-gold text-gold hover:bg-gold/10">
                {pdfLoading ? t.pdfBuilding : `⬇ ${t.downloadPdf}`}
              </Button>
              <a
                href={`/donation-status?ref=${encodeURIComponent(receipt.number)}&lang=${lang}`}
                className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold border border-primary text-primary hover:bg-primary/5 transition-colors"
              >
                {isAr ? "📍 تتبّع حالة تبرّعك" : "📍 Track your donation status"}
              </a>
              <Button onClick={() => setReceipt(null)} className="bg-gold-gradient text-white">{t.again}</Button>
            </div>

          </div>
        </section>
      </main>
    );
  }

  return (
    <main dir={dir} className="min-h-screen bg-background text-foreground">
      <SiteHeader lang={lang} />
      {LangToggle}

      <section className="max-w-4xl mx-auto px-6 pt-28 pb-16 text-center">
        <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">{t.eyebrow}</div>
        <h1 className={`text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight ${arFont}`}>
          {t.heroA} <span className="bg-gold-gradient bg-clip-text text-transparent">{t.heroB}</span> {t.heroC}
        </h1>
        <p className={`text-lg text-foreground/80 max-w-2xl mx-auto leading-loose ${arFont}`}>{t.heroSub}</p>
        <p className="text-sm text-muted-foreground mt-3">{t.quote}</p>
        <Link
          to="/waqf-plans"
          className={`inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-full border-2 border-gold/60 text-gold hover:bg-gold/10 text-sm font-semibold transition ${arFont}`}
        >
          {lang === "ar" ? "تفضّل خطّة شهريّة أو تقسيطًا؟ مخطّط دفع الوقف" : "Prefer monthly or installments? Waqf payment plans"}
        </Link>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-5">
          <article className="rounded-3xl border border-gold/30 bg-card p-7">
            <div className="text-xs tracking-[0.3em] text-gold font-display uppercase mb-2">SADAQAH JARIYAH</div>
            <h2 className={`text-2xl font-bold text-primary mb-3 ${arFont}`}>{t.sjTitle}</h2>
            <p className={`text-foreground/80 leading-loose text-sm ${arFont}`}>{t.sjBody}</p>
          </article>
          <article className="rounded-3xl border border-gold/30 bg-card p-7">
            <div className="text-xs tracking-[0.3em] text-gold font-display uppercase mb-2">PERMANENT WAQF</div>
            <h2 className={`text-2xl font-bold text-primary mb-3 ${arFont}`}>{t.waqfTitle}</h2>
            <p className={`text-foreground/80 leading-loose text-sm ${arFont}`}>{t.waqfBody}</p>
            <div className={`mt-4 text-xs text-muted-foreground ${arFont}`}>
              <a href="/waqf" className="text-gold underline">{t.waqfLink}</a>
            </div>
          </article>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-24">
        <form onSubmit={onSubmit} className="bg-card border border-border/60 rounded-3xl p-8 md:p-10 space-y-7 shadow-elegant">
          <div>
            <Label className={`text-base mb-3 block ${arFont}`}>{t.typeLabel}</Label>
            <div className="grid grid-cols-2 gap-3">
              <TypeCard active={type === "sadaqah_jariyah"} onClick={() => setType("sadaqah_jariyah")} title={t.sj} desc={t.sjDesc} arFont={arFont} />
              <TypeCard active={type === "waqf"} onClick={() => setType("waqf")} title={t.waqf} desc={t.waqfDesc} arFont={arFont} />
            </div>
          </div>

          <div>
            <Label className={`text-base mb-3 block ${arFont}`}>{t.amount}</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {presets.map((p) => (
                <button type="button" key={p} onClick={() => setAmount(p)}
                  className={`px-4 py-2 rounded-full border text-sm transition ${amount === p ? "bg-gold-gradient text-white border-transparent" : "border-border hover:border-gold/60"}`}>
                  <span dir="ltr" className="inline-block">{new Intl.NumberFormat(isAr ? "ar" : "en").format(p)}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <Input type="number" min={1} step="any" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="text-lg font-semibold" dir="ltr" />
              <select value={currency} onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                className="bg-background border border-border rounded-md px-3 text-sm min-w-[90px]" dir="ltr">
                {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Approximate conversion preview */}
            {amount > 0 && (
              <div className={`mt-3 rounded-xl border border-gold/20 bg-gold/5 p-3 text-sm ${arFont}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-muted-foreground">{t.approx}:</span>
                  {equivalents.map((c) => (
                    <span key={c} dir="ltr" className="font-semibold text-primary">
                      ≈ {fmt(convert(amount, currency, c), c, lang)}
                    </span>
                  ))}
                </div>
                <p className={`text-[11px] text-muted-foreground mt-1 ${arFont}`}>{t.fxNote}</p>
                {currencyAuto && (
                  <p className={`text-[11px] text-gold mt-1 ${arFont}`}>🌍 {t.autoDetected}</p>
                )}
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className={`mb-2 block ${arFont}`}>{t.name}</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder={t.namePh} />
            </div>
            <div>
              <Label htmlFor="email" className={`mb-2 block ${arFont}`}>
                {t.email} <span className="text-xs text-muted-foreground">{t.emailHint}</span>
              </Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" dir="ltr" />
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <Label htmlFor="phone" className={`block font-semibold ${arFont}`}>
                  {isAr ? "رقم الهاتف" : "Phone number"}{" "}
                  <span className="text-xs text-muted-foreground">
                    {isAr ? "(اختياري — لتحديثات فورية)" : "(optional — for live updates)"}
                  </span>
                </Label>
                <p className={`text-[11px] text-muted-foreground mt-1 ${arFont}`}>
                  {isAr
                    ? "سنرسل لك إشعارًا عند كل مرحلة: بانتظار الدفع، تأكيد، توجيه للمشروع، تقرير الأثر."
                    : "You'll get a note at every stage: pending, confirmed, allocated, and when the impact report is out."}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (phoneError) setPhoneError(null); }}
                  onBlur={() => {
                    if (!phone.trim()) { setPhoneError(null); return; }
                    const c = toE164(phone);
                    if (c.ok) { setPhone(c.e164); setPhoneError(null); }
                    else setPhoneError(phoneErrorMessage(c.code, lang));
                  }}
                  placeholder={phoneExample(lang)}
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={!!phoneError}
                  aria-describedby={phoneError ? "phone-error" : "phone-hint"}
                  className={phoneError ? "border-destructive focus-visible:ring-destructive" : ""}
                />
                {phoneError ? (
                  <p id="phone-error" role="alert" className={`text-[11px] text-destructive ${arFont}`}>
                    {phoneError}{" "}
                    <span className="text-muted-foreground">
                      {lang === "ar" ? "مثال صحيح:" : "Correct example:"}{" "}
                      <span dir="ltr" className="font-mono">{phoneExample(lang)}</span>
                    </span>
                  </p>
                ) : (
                  <p id="phone-hint" className={`text-[11px] text-muted-foreground ${arFont}`}>
                    {phoneHint(lang)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2" role="radiogroup" aria-label={isAr ? "قناة التحديثات" : "Update channel"}>
                {(["none", "sms", "whatsapp"] as const).map((c) => {
                  const active = notifyChannel === c;
                  const label = c === "none"
                    ? (isAr ? "بدون" : "None")
                    : c === "sms"
                    ? "SMS"
                    : "WhatsApp";
                  return (
                    <button
                      key={c}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setNotifyChannel(c)}
                      className={`flex-1 rounded-full border px-3 py-2 text-sm font-semibold transition ${
                        active
                          ? "border-gold bg-gold-gradient text-white shadow-elegant"
                          : "border-border bg-card text-muted-foreground hover:text-primary hover:border-gold/60"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
            {phone && notifyChannel !== "none" && (
              <>
                <p className={`text-[11px] text-gold mt-2 ${arFont}`}>
                  {isAr
                    ? `سنرسل التحديثات عبر ${notifyChannel === "whatsapp" ? "واتساب" : "الرسائل النصية"}.`
                    : `We'll send updates via ${notifyChannel === "whatsapp" ? "WhatsApp" : "SMS"}.`}
                </p>
                {notifyChannel === "whatsapp" && (
                  <label className={`mt-2 flex items-start gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/5 p-2 text-[12px] ${arFont}`}>
                    <input
                      type="checkbox"
                      className="mt-0.5"
                      checked={waOptIn}
                      onChange={(e) => setWaOptIn(e.target.checked)}
                    />
                    <span>
                      {isAr
                        ? "أوافق على استلام تحديثات تبرّعي عبر واتساب من «الفطرة». يمكنني إلغاء الاشتراك في أي وقت من صفحة حالة التبرع أو بالرد بكلمة \"إيقاف\"."
                        : "I opt in to receive donation updates via WhatsApp from Al-Fitrah. I can opt out anytime from the status page or by replying STOP."}
                    </span>
                  </label>
                )}
                <fieldset className="mt-3 rounded-xl border border-border bg-background/40 p-3">
                  <legend className={`px-1 text-xs font-semibold text-primary ${arFont}`}>
                    {isAr ? "أي مراحل تريد أن نُشعرك بها؟" : "Which stages should we notify you about?"}
                  </legend>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {([
                      { key: "pending", ar: "بانتظار الدفع", en: "Pending" },
                      { key: "confirmed", ar: "تأكيد التبرّع", en: "Confirmed" },
                      { key: "allocated", ar: "تم التوجيه للمشروع", en: "Allocated" },
                      { key: "impact_reported", ar: "تقرير الأثر", en: "Impact report" },
                    ] as { key: NotifyStage; ar: string; en: string }[]).map((s) => {
                      const checked = notifyStages.includes(s.key);
                      return (
                        <label
                          key={s.key}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer transition ${
                            checked
                              ? "border-gold bg-gold/10 text-primary"
                              : "border-border bg-card text-muted-foreground hover:border-gold/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="accent-[hsl(var(--gold))]"
                            checked={checked}
                            onChange={() => toggleStage(s.key)}
                          />
                          <span className={arFont}>{isAr ? s.ar : s.en}</span>
                        </label>
                      );
                    })}
                  </div>
                  {notifyStages.length === 0 && (
                    <p className={`text-[11px] text-destructive mt-2 ${arFont}`}>
                      {isAr ? "اختر مرحلة واحدة على الأقل." : "Pick at least one stage."}
                    </p>
                  )}
                </fieldset>
              </>
            )}
          </div>


          <div>
            <Label htmlFor="purpose" className={`mb-2 block ${arFont}`}>
              {t.purpose} <span className="text-xs text-muted-foreground">{t.purposeHint}</span>
            </Label>
            <Textarea id="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} rows={3} placeholder={t.purposePh} />
          </div>

          <div>
            <Label htmlFor="donor-country" className={`text-base mb-2 block ${arFont}`}>
              {isAr ? "دولتك (لعرض طرق الدفع الملائمة)" : "Your country (to show relevant payment methods)"}
            </Label>
            <select id="donor-country" value={country} onChange={(e) => onCountryChange(e.target.value as CountryCode)}
              aria-describedby="donor-country-help"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold" dir={dir}>
              {(Object.keys(COUNTRIES) as CountryCode[]).map((c) => (
                <option key={c} value={c}>
                  {COUNTRIES[c].flag} {isAr ? COUNTRIES[c].name.ar : COUNTRIES[c].name.en}
                </option>
              ))}
            </select>
            <p id="donor-country-help" className={`text-[11px] text-muted-foreground mt-1 ${arFont}`}>
              {isAr
                ? "الأمثلة والوصف أدناه ستُخصَّص لدولتك — غيّرها لعرض خيارات أخرى."
                : "The examples and descriptions below are tailored to your country — change it to see other options."}
            </p>
          </div>

          <fieldset className="border-0 p-0 m-0">
            <legend id="pay-legend" className={`text-base mb-3 block font-medium ${arFont}`}>{t.payLabel}</legend>
            <div role="radiogroup" aria-labelledby="pay-legend" aria-describedby="pay-note pay-details"
              className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {PAY_METHODS.map((m, idx) => {
                const countryInfo = COUNTRIES[country].methods[m.id];
                const available = !!countryInfo || country === "OTHER";
                const isChecked = payMethod === m.id;
                const label = isAr ? m.ar : m.en;
                const desc = countryInfo ? (isAr ? countryInfo.ar : countryInfo.en) : (isAr ? m.descAr : m.descEn);
                const unavailable = !available;
                const a11yLabel = unavailable
                  ? `${label} — ${isAr ? "غير متاح في هذه الدولة" : "not available in this country"}`
                  : `${label}. ${desc}`;
                return (
                  <button type="button" key={m.id}
                    role="radio"
                    aria-checked={isChecked}
                    aria-disabled={unavailable}
                    aria-label={a11yLabel}
                    aria-describedby={isChecked ? "pay-details" : undefined}
                    tabIndex={isChecked ? 0 : (idx === 0 && !PAY_METHODS.some((x) => x.id === payMethod) ? 0 : -1)}
                    onClick={() => available && setPayMethod(m.id)}
                    onKeyDown={(e) => {
                      if (unavailable) return;
                      const enabled = PAY_METHODS.filter((x) => !!COUNTRIES[country].methods[x.id] || country === "OTHER");
                      const curIdx = enabled.findIndex((x) => x.id === payMethod);
                      if (["ArrowRight", "ArrowDown"].includes(e.key)) {
                        e.preventDefault();
                        const next = enabled[(curIdx + 1 + enabled.length) % enabled.length];
                        if (next) setPayMethod(next.id);
                      } else if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
                        e.preventDefault();
                        const prev = enabled[(curIdx - 1 + enabled.length) % enabled.length];
                        if (prev) setPayMethod(prev.id);
                      } else if (e.key === " " || e.key === "Enter") {
                        e.preventDefault();
                        setPayMethod(m.id);
                      }
                    }}
                    title={unavailable ? (isAr ? "غير شائع في هذه الدولة" : "Not common in this country") : undefined}
                    className={`flex flex-col items-start gap-1 px-3 py-3 rounded-xl border-2 text-sm transition text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isChecked ? "border-gold bg-gold/10 text-primary" : "border-border hover:border-gold/50"} ${unavailable ? "opacity-40 cursor-not-allowed" : ""}`}>
                    <span className="flex items-center gap-2">
                      <span className="text-lg" aria-hidden="true">{m.icon}</span>
                      <span className={`font-semibold ${arFont}`}>{label}</span>
                      {unavailable && (
                        <span className="sr-only">
                          {isAr ? " (غير متاح)" : " (unavailable)"}
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true" className={`text-[11px] leading-snug text-muted-foreground ${arFont}`}>
                      {desc}
                    </span>
                  </button>
                );
              })}
            </div>
            {(() => {
              const sel = PAY_METHODS.find((p) => p.id === payMethod);
              if (!sel) return null;
              const countryInfo = COUNTRIES[country].methods[sel.id];
              const c = COUNTRIES[country];
              const selName = isAr ? sel.ar : sel.en;
              return (
                <section id="pay-details" aria-live="polite" aria-atomic="true"
                  aria-label={isAr ? `تفاصيل: ${selName}` : `Details: ${selName}`}
                  className="mt-3 rounded-xl border border-gold/30 bg-gold/5 p-3 space-y-2">
                  <h3 id="pay-details-heading" className={`text-sm font-semibold text-primary ${arFont}`}>
                    <span aria-hidden="true">{sel.icon} </span>{selName}
                  </h3>
                  <p className={`text-xs text-muted-foreground leading-relaxed ${arFont}`}>
                    {isAr ? sel.descAr : sel.descEn}
                  </p>
                  {countryInfo ? (
                    <p className={`text-[12px] leading-relaxed rounded-lg bg-background/50 border border-border/50 p-2 ${arFont}`}>
                      <span className="font-semibold text-primary">
                        <span aria-hidden="true">{c.flag} </span>
                        <span className="sr-only">{isAr ? "في " : "In "}</span>
                        {isAr ? c.name.ar : c.name.en}:
                      </span>{" "}
                      <span className="text-foreground/80">{isAr ? countryInfo.ar : countryInfo.en}</span>
                    </p>
                  ) : (
                    <p role="note" className={`text-[11px] text-amber-600 ${arFont}`}>
                      <span aria-hidden="true">⚠️ </span>
                      {isAr
                        ? `${sel.ar} غير شائع في ${c.name.ar}. جرّب بطاقة أو تحويل بنكي أو عملة رقمية.`
                        : `${sel.en} is not common in ${c.name.en}. Try Card, Bank Transfer, or Crypto instead.`}
                    </p>
                  )}

                  <div className="mt-2 rounded-lg bg-background/60 border border-border/50 p-3">
                    <h4 id="pay-howto-heading" className={`text-[12px] font-semibold text-primary mb-2 flex items-center gap-2 ${arFont}`}>
                      <span aria-hidden="true">📋</span>
                      <span>{isAr ? "كيف تستخدم هذه الطريقة؟" : "How to use this method?"}</span>
                    </h4>
                    <ol aria-labelledby="pay-howto-heading"
                      className={`text-[12px] leading-relaxed text-foreground/85 space-y-1 ${isAr ? "pr-5" : "pl-5"} list-decimal ${arFont}`}>
                      {(isAr ? sel.stepsAr : sel.stepsEn).map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p className={`mt-2 text-[11px] rounded-md bg-gold/10 border border-gold/30 px-2 py-1.5 text-foreground/80 ${arFont}`}>
                      <span className="font-semibold text-gold">{isAr ? "مثال جاهز: " : "Ready example: "}</span>
                      {isAr ? sel.sampleAr : sel.sampleEn}
                    </p>
                  </div>
                </section>
              );
            })()}
            <p id="pay-note" className={`text-[11px] text-muted-foreground mt-2 ${arFont}`}>{t.payNote}</p>
          </fieldset>

          <PayFAQ isAr={isAr} arFont={arFont} country={country} payMethod={payMethod} currency={currency} />


          <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off"
            className="hidden" aria-hidden="true" />

          <Button type="submit" disabled={loading || !!phoneError || (notifyChannel !== "none" && !!phone && notifyStages.length === 0)}
            className="w-full bg-gold-gradient text-white font-semibold text-lg py-6 rounded-xl hover:shadow-glow">
            {loading ? t.submitting : t.submit(fmt(amount, currency, lang))}
          </Button>

          <p className={`text-xs text-center text-muted-foreground leading-loose ${arFont}`}>{t.disclaimer}</p>
        </form>

        <div className="mt-10 grid md:grid-cols-3 gap-4 text-center">
          {t.trust.map((b, i) => (
            <div key={i} className="p-5 rounded-2xl border border-border/60 bg-card">
              <div className={`text-lg font-semibold text-primary ${arFont}`}>{b.t}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function TypeCard({ active, onClick, title, desc, arFont }: { active: boolean; onClick: () => void; title: string; desc: string; arFont: string }) {
  return (
    <button type="button" onClick={onClick}
      className={`text-start p-5 rounded-2xl border-2 transition-all ${active ? "border-gold bg-gold/5 shadow-glow" : "border-border hover:border-gold/40"}`}>
      <div className={`text-xl font-bold text-primary ${arFont}`}>{title}</div>
      <div className={`text-sm text-foreground/70 mt-2 ${arFont}`}>{desc}</div>
    </button>
  );
}

function Row({ k, v, mono, numeric }: { k: string; v: string; mono?: boolean; numeric?: boolean }) {
  return (
    <div className="flex justify-between items-center gap-4 border-b border-border/50 pb-2 last:border-0">
      <span className="text-sm text-muted-foreground">{k}</span>
      <span className={`font-semibold ${mono ? "font-mono text-sm" : ""}`} dir={mono || numeric ? "ltr" : undefined}>{v}</span>
    </div>
  );
}

function PayFAQ({
  isAr,
  arFont,
  country,
  payMethod,
  currency,
}: {
  isAr: boolean;
  arFont: string;
  country: CountryCode;
  payMethod: PayMethod;
  currency: Currency;
}) {
  const c = COUNTRIES[country];
  const m = PAY_METHODS.find((p) => p.id === payMethod)!;
  const methodName = isAr ? m.ar : m.en;
  const countryName = isAr ? c.name.ar : c.name.en;
  const localHint = c.methods[payMethod];
  const localHintText = localHint ? (isAr ? localHint.ar : localHint.en) : "";

  // Per-method facts
  const facts: Record<PayMethod, {
    account: [string, string];
    fees: [string, string];
    min: [string, string];
    max: [string, string];
    speed: [string, string];
    kyc: [string, string];
    safe: [string, string];
    refund: [string, string];
  }> = {
    card: {
      account: ["لا يلزم حساب. تحتاج فقط بطاقة سارية.", "No account needed. Just a valid card."],
      fees: ["≈ 1.5–3٪ + رسم ثابت صغير يخصمه مزوّد الدفع (نحن لا نأخذ عمولة).", "≈ 1.5–3% + small fixed processor fee (we take zero commission)."],
      min: [`1 ${currency}`, `1 ${currency}`],
      max: ["حتى ~10,000 دولار للعملية (يعتمد على بنك بطاقتك).", "Up to ~$10,000 per transaction (depends on your card issuer)."],
      speed: ["فوري — ثوانٍ.", "Instant — seconds."],
      kyc: ["لا نطلب هوية. البنك قد يطلب رمز 3-D Secure للتحقق.", "No ID required. Your bank may request a 3-D Secure code."],
      safe: ["البطاقة تُعالج عبر مزوّد PCI-DSS Level 1؛ لا نخزّن رقمها.", "Card is processed by a PCI-DSS Level 1 provider; we don't store the number."],
      refund: ["يمكن طلب استرداد خلال 14 يومًا عبر البريد + رقم الإيصال.", "Refund possible within 14 days via email + receipt number."],
    },
    paypal: {
      account: ["يلزم حساب PayPal (مجاني).", "A free PayPal account is required."],
      fees: ["≈ 3.4٪ + رسم ثابت يخصمه PayPal.", "≈ 3.4% + fixed fee charged by PayPal."],
      min: [`1 ${currency}`, `1 ${currency}`],
      max: ["حتى 10,000 دولار للعملية غير الموثّقة، أعلى بعد التوثيق.", "Up to $10,000 unverified, higher after verification."],
      speed: ["فوري — ثوانٍ.", "Instant — seconds."],
      kyc: ["PayPal يتحقق من هويتك عنده، نحن لا نطلب شيئًا إضافيًا.", "PayPal handles KYC; we ask for nothing extra."],
      safe: ["نحن لا نرى بيانات بطاقتك؛ الدفع يتم داخل PayPal.", "We never see your card data; payment happens inside PayPal."],
      refund: ["يمكن فتح نزاع داخل PayPal لاسترداد التبرّع.", "You can open a dispute inside PayPal to refund."],
    },
    apple_pay: {
      account: ["يلزم iPhone/iPad مع بطاقة مضافة في Wallet.", "Requires iPhone/iPad with a card added to Wallet."],
      fees: ["نفس رسوم البطاقة (≈ 1.5–3٪)، دون أي رسم إضافي من Apple.", "Same as card (≈ 1.5–3%); no extra fee from Apple."],
      min: [`1 ${currency}`, `1 ${currency}`],
      max: ["حسب حد بطاقتك الأصلية.", "Depends on the underlying card limit."],
      speed: ["فوري — بصمة/Face ID.", "Instant — Touch/Face ID."],
      kyc: ["لا نطلب هوية. Apple يتحقق من الجهاز والبصمة.", "No ID needed. Apple verifies device + biometrics."],
      safe: ["رقم بطاقتك مُخفى برمز جهاز فريد (tokenization).", "Card number is hidden by a per-device token."],
      refund: ["الاسترداد يعود إلى نفس البطاقة الأصلية.", "Refund returns to the original card."],
    },
    google_pay: {
      account: ["يلزم Android مع بطاقة مضافة في Google Wallet.", "Requires Android with a card in Google Wallet."],
      fees: ["نفس رسوم البطاقة (≈ 1.5–3٪)، بلا رسوم Google.", "Same as card (≈ 1.5–3%); no Google fees."],
      min: [`1 ${currency}`, `1 ${currency}`],
      max: ["حسب حد بطاقتك.", "Depends on your card limit."],
      speed: ["فوري.", "Instant."],
      kyc: ["لا نطلب هوية.", "No ID required."],
      safe: ["رقم افتراضي (DPAN) يُستخدم بدل رقم البطاقة.", "A virtual number (DPAN) replaces your real card number."],
      refund: ["الاسترداد إلى نفس البطاقة الأصلية.", "Refund returns to the original card."],
    },
    bank_transfer: {
      account: ["يلزم حساب بنكي في بلدك ترسل منه.", "You need a bank account in your country to send from."],
      fees: [
        c.currency === "EUR"
          ? "SEPA داخل أوروبا مجاني عادةً؛ SWIFT الدولي 10–30 دولار."
          : "التحويل المحلي غالبًا مجاني/رمزي؛ SWIFT الدولي 10–30 دولار.",
        c.currency === "EUR"
          ? "SEPA inside Europe is usually free; international SWIFT $10–$30."
          : "Local transfer is usually free/minimal; international SWIFT $10–$30.",
      ],
      min: [`1 ${currency}`, `1 ${currency}`],
      max: ["لا يوجد حد أقصى عمليًا؛ فوق مبلغ معيّن قد يطلب البنك مستندات KYC.", "No practical cap; above a threshold your bank may ask for KYC docs."],
      speed: [
        c.currency === "EUR" ? "SEPA: يوم عمل واحد. Instant: ثوانٍ." :
        country === "GB" ? "Faster Payments: فوري." :
        country === "IN" ? "IMPS/NEFT/UPI: من دقائق إلى ساعات." :
        country === "BR" ? "PIX: ثوانٍ (مجاني)." :
        "المحلي: نفس اليوم أو 24 ساعة. الدولي (SWIFT): 1–5 أيام عمل.",
        c.currency === "EUR" ? "SEPA: 1 business day. Instant SEPA: seconds." :
        country === "GB" ? "Faster Payments: instant." :
        country === "IN" ? "IMPS/NEFT/UPI: minutes to hours." :
        country === "BR" ? "PIX: seconds (free)." :
        "Local: same day or within 24h. International SWIFT: 1–5 business days.",
      ],
      kyc: ["البنك يتحقق منك؛ نحن نحتاج فقط اسم المرسِل ورقم Reference من الإيصال.", "Your bank handles KYC; we only need sender name + reference from your receipt."],
      safe: ["الأموال تنتقل بين بنكين معتمدين مباشرة، دون طرف وسيط يرى أرقامك.", "Funds move directly between regulated banks; no third party sees your details."],
      refund: ["الاسترداد ممكن بتحويل عكسي؛ راسلنا بالرقم المرجعي.", "Refund by reverse transfer; email us with the reference."],
    },
    crypto: {
      account: ["تحتاج محفظة (Trust Wallet / Exodus / Binance…).", "You need a wallet (Trust Wallet / Exodus / Binance…)."],
      fees: ["رسوم شبكة فقط: سنتات على TRC20، ودولارات على ERC-20 حسب الازدحام.", "Network fees only: cents on TRC20, dollars on ERC-20 depending on congestion."],
      min: [`1 ${currency} (تعادل)`, `1 ${currency} equivalent`],
      max: ["لا يوجد سقف تقني.", "No technical ceiling."],
      speed: ["من ثوانٍ إلى بضع دقائق حسب الشبكة.", "Seconds to a few minutes depending on network."],
      kyc: ["لا نطلب هوية. المنصة التي تشتري منها قد تشترط KYC.", "We ask for no ID. Your exchange may require KYC on its side."],
      safe: ["نستخدم عناوين مخصّصة لكل تبرّع لتسهيل التتبّع.", "We use dedicated addresses per donation for easy tracking."],
      refund: ["الاسترداد يتم إلى نفس عنوان الإرسال عند الطلب.", "Refund is sent back to your originating address on request."],
    },
  };

  const f = facts[payMethod];
  const idx = isAr ? 0 : 1;

  const contextLine = isAr
    ? `الإجابات أدناه مخصّصة لـ ${countryName} ${c.flag} + ${methodName}${localHintText ? ` — ${localHintText}` : ""}`
    : `Answers below are tailored to ${countryName} ${c.flag} + ${methodName}${localHintText ? ` — ${localHintText}` : ""}`;

  const faqs: { q: string; a: string }[] = [
    {
      q: isAr ? `هل يلزمني حساب أو تسجيل لاستخدام ${methodName} في ${countryName}؟` : `Do I need an account to use ${methodName} in ${countryName}?`,
      a: f.account[idx],
    },
    {
      q: isAr ? `هل توجد رسوم على ${methodName}؟` : `Are there any fees on ${methodName}?`,
      a: f.fees[idx],
    },
    {
      q: isAr ? `ما الحد الأدنى والأقصى للتبرّع عبر ${methodName}؟` : `What's the minimum and maximum via ${methodName}?`,
      a: (isAr ? "الحد الأدنى: " : "Minimum: ") + f.min[idx] + " · " + (isAr ? "الحد الأقصى: " : "Maximum: ") + f.max[idx],
    },
    {
      q: isAr ? `كم يستغرق وصول التبرّع عبر ${methodName} في ${countryName}؟` : `How fast does ${methodName} settle in ${countryName}?`,
      a: f.speed[idx],
    },
    {
      q: isAr ? `هل سيُخصم المبلغ بعملة ${countryName} (${c.currency ?? currency})؟` : `Will I be charged in ${countryName}'s currency (${c.currency ?? currency})?`,
      a: isAr
        ? `نعم، الفوترة الفعلية تتم بعملتك المحلية (${c.currency ?? currency}) بسعر الصرف اليومي لمزوّد الدفع، دون رسوم تحويل إضافية منّا.`
        : `Yes — you're actually billed in your local currency (${c.currency ?? currency}) at the processor's daily FX rate, with no extra conversion fee from us.`,
    },
    {
      q: isAr ? `هل تطلبون بيانات هوية أو مستندات KYC؟` : `Do you require ID or KYC documents?`,
      a: f.kyc[idx],
    },
    {
      q: isAr ? `هل ${methodName} آمن لبياناتي؟` : `Is ${methodName} safe for my data?`,
      a: f.safe[idx],
    },
    {
      q: isAr ? `هل يمكنني استرداد التبرّع لاحقًا عبر ${methodName}؟` : `Can I get a refund later on ${methodName}?`,
      a: f.refund[idx],
    },
    {
      q: isAr ? "هل يمكنني التبرّع الشهري بنفس هذه الطريقة؟" : `Can I set up a monthly recurring donation on ${methodName}?`,
      a: (payMethod === "bank_transfer"
        ? [
            "التحويل البنكي المتكرّر يحتاج إعدادًا يدويًا عبر بنكك (Standing Order). للراحة نوصي بالبطاقة أو PayPal للتبرّع الشهري.",
            "Recurring bank transfers need a manual Standing Order at your bank. For convenience we recommend card or PayPal for monthly donations.",
          ]
        : [
            "نعم، اختر «شهري» في نوع التبرّع؛ يُخصم المبلغ تلقائيًا كل شهر بنفس الوسيلة، ويمكنك الإيقاف من رابط داخل بريد التأكيد.",
            `Yes — select 'Monthly' as the donation type; ${methodName} charges the same amount automatically each month, and you can cancel from a link inside your confirmation email.`,
          ])[idx],
    },
    {
      q: isAr ? "هل هذه صدقة جارية شرعًا؟ وهل أحصل على إيصال؟" : "Is this a valid Sadaqah Jariyah? Do I get a receipt?",
      a: isAr
        ? "نعم — التبرّع يُوجَّه لطباعة مصاحف وترجمة محتوى دعوي ودعم مسلمين جدد وموارد تعليم مستمرة، وهي من أوجه الوقف والصدقة الجارية. وتحصل فورًا على إيصال إلكتروني برقم مرجعي ونسخة إلى بريدك."
        : "Yes — donations fund Qur'an printing, translation of da'wah content, support for new Muslims, and ongoing education — all recognized as Waqf / Sadaqah Jariyah. You instantly get an electronic receipt with a reference number, plus a copy in your email.",
    },
  ];

  return (
    <section aria-labelledby="pay-faq-title" className="mt-6 rounded-2xl border border-border/60 bg-card p-4 sm:p-5">
      <h3 id="pay-faq-title" className={`text-lg font-bold text-primary mb-1 flex items-center gap-2 ${arFont}`}>
        <span aria-hidden="true">❓</span>
        {isAr ? "أسئلة شائعة حول الدفع والتبرّع" : "Payment & Donation FAQ"}
      </h3>
      <p
        key={`${country}-${payMethod}`}
        className={`text-xs mb-2 rounded-md border border-gold/30 bg-gold/5 px-2 py-1.5 text-foreground/80 ${arFont}`}
        aria-live="polite"
      >
        <span className="font-semibold text-gold">{isAr ? "مخصّص لك: " : "Tailored for you: "}</span>
        {contextLine}
      </p>
      <p className={`text-[11px] text-muted-foreground/80 mb-3 ${arFont}`} role="note">
        <span aria-hidden="true">⌨️ </span>
        {isAr
          ? "التنقّل بالكيبورد: Tab للانتقال بين الأسئلة، ↑/↓ للتنقّل داخل القائمة، Home/End للأول/الأخير، Enter أو Space للفتح/الإغلاق."
          : "Keyboard: Tab to move focus, ↑/↓ to move between questions, Home/End for first/last, Enter or Space to expand/collapse."}
      </p>
      <Accordion
        key={`${country}-${payMethod}`}
        type="single"
        collapsible
        className="w-full space-y-1"
        aria-label={isAr ? `أسئلة شائعة عن ${methodName} في ${countryName}` : `FAQ about ${methodName} in ${countryName}`}
      >
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger className={`text-sm font-semibold ${arFont}`}>
              <span className="me-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-[11px] font-bold text-muted-foreground">
                {i + 1}
              </span>
              {f.q}
            </AccordionTrigger>
            <AccordionContent className={`text-sm text-foreground/80 leading-relaxed ${arFont}`}>
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}


