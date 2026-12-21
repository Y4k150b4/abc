const deals = [
  {
    id: "trust-bank",
    category: "Digital Banks",
    title: "Trust Bank Referral",
    description: "Sure-win Golden Scratch Card: S$50 to S$8,000 cashback or up to US$8,000 in stocks on credit card. Additional rewards for savings account. One of the highest potential signup gifts in Singapore.",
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
    description: "Get S$8 cash for Mari Savings Account or Invest Bundle, or S$15 for Credit Card or Instant Loan Bundle. Instant cash credit. Limited redemptions.",
    code: "6NXP89FM",
    link: "https://www.maribank.sg/",
    expiry: "31 Dec 2026",
    benefit: "Up to S$15",
    type: "referral",
    source: "MariBank"
  },
  {
    id: "gxs",
    category: "Digital Banks",
    title: "GXS Bank Referral",
    description: "Up to S$28 cashback: S$8 on S$500 first deposit + S$20 with S$5,000 First Boost Pocket. Backed by Grab & Singtel.",
    code: "YOUR_GXS_CODE",
    link: "https://www.gxs.com.sg/",
    expiry: "31 Dec 2026",
    benefit: "Up to S$28",
    type: "referral",
    source: "GXS Bank"
  },
  {
    id: "moomoo",
    category: "Brokers",
    title: "moomoo Referral",
    description: "Earn trading coupons when friends deposit. Up to S$440+ for referrer. New users get exclusive deposit rewards and welcome bonuses up to S$2,000.",
    code: "BMY8CDLM",
    link: "https://j.moomoo.com/0Jnt8z",
    expiry: "Ongoing campaigns",
    benefit: "Up to S$440+",
    type: "referral",
    source: "moomoo"
  },
  {
    id: "tiger",
    category: "Brokers",
    title: "Tiger Brokers Referral",
    description: "Sign up with referral link and invite code for welcome bonuses and trading rewards.",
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
    description: "Sign up on Crypto.com Exchange with referral for potential trading fee discounts and rewards.",
    code: "y5gz5vksdy",
    link: "https://auth.crypto.com/exchange/signup?ref=y5gz5vksdy",
    expiry: "Ongoing",
    benefit: "Referral rewards",
    type: "referral",
    source: "Crypto.com"
  },
  {
    id: "webull",
    category: "Brokers",
    title: "Webull Referral",
    description: "New user rewards up to S$2,438 including NVIDIA shares, stock vouchers and referee bonuses. Commission-free SG trades for 1 year.",
    code: "YOUR_WEBULL_LINK",
    link: "https://www.webull.com.sg/",
    expiry: "31 Dec 2026",
    benefit: "Up to S$2,438",
    type: "referral",
    source: "Webull"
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
    source: "Grab / SGDtips"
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
    description: "S$15 off first purchase (no min spend with certain cards). S$20 off first ShopeeMall order. Check app for latest bank-specific codes.",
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
    description: "Earn cashback on Shopee, Lazada, Grab, Klook, Agoda and hundreds of stores. Stack with promo codes. Use referral for extra welcome bonus.",
    code: "6nQ0CY",
    link: "https://app.shopback.com/R8iEiHd428b",
    expiry: "Ongoing",
    benefit: "Cashback + Bonus",
    type: "referral",
    source: "ShopBack"
  },
  {
    id: "mixue",
    category: "Food & Drinks",
    title: "MIXUE Christmas Referral",
    description: "Invite a first-time friend and both get 5 x S$1 vouchers. New members get free ice cream after first order. Min spend S$6 per voucher.",
    code: "App Referral",
    link: "https://www.mixue.com/",
    expiry: "27 Dec 2026",
    benefit: "5 x S$1 + Free Ice Cream",
    type: "referral",
    source: "MIXUE"
  },
  {
    id: "geneco",
    category: "Utilities",
    title: "Geneco Electricity Referral",
    description: "S$20 electricity bill rebate for you and the referrer on eligible online sign-ups. Switch and save on electricity.",
    code: "YOUR_GENECO_CODE",
    link: "https://www.geneco.sg/",
    expiry: "Check current terms",
    benefit: "S$20 each",
    type: "referral",
    source: "Geneco"
  }
];

// Categories for filter
const categories = ["All", ...new Set(deals.map(d => d.category))];
