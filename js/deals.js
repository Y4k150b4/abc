const deals = [
  {
    id: "trust-bank",
    category: "Digital Banks",
    title: "Trust Bank Referral",
    description: "Sign up with referral code KGZN799M for the Golden Scratch Card promo. Win guaranteed cashback from S$50 up to S$8,000, or up to US$8,000 in stocks with the credit card. Extra rewards available on the savings account.",
    code: "KGZN799M",
    link: "https://trustbank.sg/",
    expiry: "31 Jan 2027",
    benefit: "Up to S$8,000",
    type: "referral",
    source: "Trust Bank"
  },
  {
    id: "maribank",
    category: "Digital Banks",
    title: "MariBank Referral",
    description: "Use referral code 6NXP89FM to get instant cash: S$8 for Mari Savings Account or Invest Bundle, or S$15 for Credit Card or Instant Loan Bundle. Limited redemptions available.",
    code: "6NXP89FM",
    link: "https://www.maribank.sg/",
    expiry: "31 Dec 2026",
    benefit: "Up to S$15",
    type: "referral",
    source: "MariBank"
  },
  {
    id: "moomoo",
    category: "Brokers",
    title: "moomoo Referral",
    description: "Sign up with invite code BMY8CDLM or the referral link. New users receive exclusive deposit rewards and welcome bonuses (up to S$2,000). Referrers earn trading coupons when friends fund their accounts.",
    code: "BMY8CDLM",
    link: "https://j.moomoo.com/0Jnt8z",
    expiry: "Ongoing campaigns",
    benefit: "Up to S$2,000 (new user)",
    type: "referral",
    source: "moomoo"
  },
  {
    id: "tiger",
    category: "Brokers",
    title: "Tiger Brokers Referral",
    description: "Use invite code Y09GY4 or the referral link to sign up. Unlock welcome bonuses, trading rewards, and commission benefits for new accounts.",
    code: "Y09GY4",
    link: "https://tigr.link/s/20L0SL4",
    expiry: "Ongoing",
    benefit: "Welcome bonuses",
    type: "referral",
    source: "Tiger Brokers"
  },
  {
    id: "crypto-com",
    category: "Brokers",
    title: "Crypto.com Exchange Referral",
    description: "Sign up via the referral link for Crypto.com Exchange. Enjoy potential trading fee discounts and referral rewards on the platform.",
    code: "y5gz5vksdy",
    link: "https://auth.crypto.com/exchange/signup?ref=y5gz5vksdy",
    expiry: "Ongoing",
    benefit: "Referral rewards",
    type: "referral",
    source: "Crypto.com"
  },
  {
    id: "grab-airport",
    category: "Grab & Rides",
    title: "Grab Airport Rides – UOB",
    description: "Up to S$15 off Changi Airport rides with UOB cards. Perfect for travellers.",
    code: "KFUOBCC",
    link: "https://www.grab.com/sg/",
    expiry: "31 Dec 2026",
    benefit: "S$15 off",
    type: "promo",
    source: "Grab"
  },
  {
    id: "grabfood-boc",
    category: "Grab & Rides",
    title: "GrabFood BOC Promo",
    description: "S$5 off GrabFood with min. S$15 spend. Limited to 2 redemptions per user. BOC cardholders.",
    code: "BOCGRABFOOD5",
    link: "https://www.grab.com/sg/",
    expiry: "31 Dec 2026",
    benefit: "S$5 off",
    type: "promo",
    source: "Grab"
  },
  {
    id: "grab-express",
    category: "Grab & Rides",
    title: "GrabExpress New User",
    description: "20% off first GrabExpress delivery, capped at S$3. For new Express users.",
    code: "WELCOME",
    link: "https://www.grab.com/sg/",
    expiry: "31 Dec 2026",
    benefit: "20% off",
    type: "promo",
    source: "Grab"
  },
  {
    id: "shopee-new",
    category: "Shopping",
    title: "Shopee New User Vouchers",
    description: "New users can claim vouchers via the link: S$15 off first purchase (no min spend with certain cards) and S$20 off first ShopeeMall order. Check the app for latest bank-specific codes.",
    code: "New User Link",
    link: "https://s.shopee.sg/LpkCAIXKb",
    expiry: "Ongoing",
    benefit: "Up to S$20",
    type: "promo",
    source: "Shopee"
  },
  {
    id: "shopback",
    category: "Shopping",
    title: "ShopBack Cashback",
    description: "Earn cashback on Shopee, Lazada, Grab, Klook, Agoda and hundreds of stores. Use referral code 6nQ0CY or the link for an extra welcome bonus. Stack with other promo codes.",
    code: "6nQ0CY",
    link: "https://app.shopback.com/R8iEiHd428b",
    expiry: "Ongoing",
    benefit: "Cashback + Welcome Bonus",
    type: "referral",
    source: "ShopBack"
  }
];

// Categories for filter
const categories = ["All", ...new Set(deals.map(d => d.category))];
