// Built by @frenkiofficial — https://github.com/frenkiofficial
// NOTE: ALL shared content lives in this one object (CAPTION_DATA).
// app.js must never declare a top-level const with any of these names.

const CAPTION_DATA = {
  platforms: [
    {
      id: "instagram",
      label: "Instagram",
      charLimit: 2200,
      bestTimes: [
        "Tuesday, 11 AM – 1 PM",
        "Wednesday, 10 AM – 12 PM",
        "Thursday, 7 – 9 PM",
        "Sunday, 10 AM – 12 PM"
      ],
      tip: "Post a Reel first — Reels still reach about twice as many people as a static photo. Reply to every comment in the first hour; Instagram pushes posts that spark early conversation.",
      hashtags: {
        niche: [
          { tag: "SmallBusinessOwner", reach: 38000000 },
          { tag: "ShopLocal", reach: 52000000 },
          { tag: "SupportSmallBusiness", reach: 47000000 },
          { tag: "HandmadeWithLove", reach: 29000000 },
          { tag: "EtsySeller", reach: 21000000 },
          { tag: "CozyHome", reach: 34000000 },
          { tag: "SlowLiving", reach: 18000000 },
          { tag: "ArtisanMade", reach: 6000000 },
          { tag: "HandmadeBusiness", reach: 8000000 },
          { tag: "ShopSmall", reach: 26000000 },
          { tag: "LocalMaker", reach: 5000000 },
          { tag: "CreativeEntrepreneur", reach: 12000000 },
          { tag: "HomeBakery", reach: 4000000 },
          { tag: "SustainableLiving", reach: 19000000 }
        ],
        popular: [
          { tag: "Love", reach: 950000000 },
          { tag: "InstaDaily", reach: 420000000 },
          { tag: "PhotoOfTheDay", reach: 890000000 },
          { tag: "ExplorePage", reach: 310000000 },
          { tag: "Viral", reach: 780000000 },
          { tag: "Trending", reach: 650000000 },
          { tag: "Daily", reach: 210000000 },
          { tag: "Reels", reach: 1100000000 },
          { tag: "InstaGood", reach: 1300000000 },
          { tag: "FollowMe", reach: 540000000 },
          { tag: "LikeForLike", reach: 180000000 },
          { tag: "PicOfTheDay", reach: 260000000 },
          { tag: "Beautiful", reach: 720000000 },
          { tag: "Happy", reach: 890000000 }
        ],
        branded: [
          { tag: "ShopMyBrand", reach: 900000 },
          { tag: "MySmallBusiness", reach: 2400000 },
          { tag: "BrandStory", reach: 1700000 },
          { tag: "MadeWithLove", reach: 8600000 },
          { tag: "SmallBizLife", reach: 3100000 },
          { tag: "BehindTheBrand", reach: 4600000 },
          { tag: "MeetTheMaker", reach: 1900000 },
          { tag: "ShopSmall", reach: 26000000 },
          { tag: "SupportLocalMakers", reach: 1200000 },
          { tag: "HandmadeBusiness", reach: 8000000 },
          { tag: "MyBrandStory", reach: 700000 },
          { tag: "FromMyKitchen", reach: 1500000 }
        ]
      }
    },
    {
      id: "tiktok",
      label: "TikTok",
      charLimit: 2200,
      bestTimes: [
        "Tuesday, 2 – 4 PM",
        "Thursday, 6 – 8 PM",
        "Friday, 12 – 2 PM",
        "Sunday, 7 – 9 PM"
      ],
      tip: "Hook viewers in the first 2 seconds — say the payoff before the setup. Native, slightly messy videos outperform polished ads, and a strong caption helps the search algorithm find your video later.",
      hashtags: {
        niche: [
          { tag: "SmallBizTok", reach: 85000000 },
          { tag: "HandmadeTok", reach: 42000000 },
          { tag: "CoffeeTok", reach: 68000000 },
          { tag: "BookTok", reach: 120000000 },
          { tag: "CleanTok", reach: 95000000 },
          { tag: "FoodTok", reach: 310000000 },
          { tag: "FitTok", reach: 180000000 },
          { tag: "SkinCareTok", reach: 76000000 },
          { tag: "MomTok", reach: 140000000 },
          { tag: "MoneyTok", reach: 90000000 },
          { tag: "SideHustle", reach: 160000000 },
          { tag: "EtsyShop", reach: 55000000 },
          { tag: "ThriftTok", reach: 48000000 },
          { tag: "PlantTok", reach: 72000000 }
        ],
        popular: [
          { tag: "FYP", reach: 2400000000 },
          { tag: "ForYou", reach: 1900000000 },
          { tag: "TikTokMadeMeBuyIt", reach: 890000000 },
          { tag: "ViralTikTok", reach: 1200000000 },
          { tag: "TrendingNow", reach: 640000000 },
          { tag: "LearnOnTikTok", reach: 380000000 },
          { tag: "SmallBusinessTikTok", reach: 210000000 },
          { tag: "ShopTok", reach: 95000000 },
          { tag: "DailyVlog", reach: 320000000 },
          { tag: "MustWatch", reach: 450000000 },
          { tag: "ForYouPage", reach: 1600000000 },
          { tag: "Discover", reach: 280000000 },
          { tag: "WatchThis", reach: 190000000 },
          { tag: "TikTokTrend", reach: 520000000 }
        ],
        branded: [
          { tag: "MyBrandTok", reach: 400000 },
          { tag: "ShopWithMe", reach: 98000000 },
          { tag: "BrandTok", reach: 12000000 },
          { tag: "MadeByMe", reach: 34000000 },
          { tag: "SmallBizCheck", reach: 62000000 },
          { tag: "BehindTheScenes", reach: 210000000 },
          { tag: "DayInMyLife", reach: 380000000 },
          { tag: "ShopMyCloset", reach: 18000000 },
          { tag: "MySmallBiz", reach: 9000000 },
          { tag: "SupportMyBusiness", reach: 6000000 },
          { tag: "MadeWithLove", reach: 8600000 },
          { tag: "BrandStory", reach: 1700000 }
        ]
      }
    },
    {
      id: "facebook",
      label: "Facebook",
      charLimit: 500,
      bestTimes: [
        "Wednesday, 11 AM – 1 PM",
        "Thursday, 10 AM – 12 PM",
        "Friday, 9 – 11 AM",
        "Saturday, 10 AM – 12 PM"
      ],
      tip: "Keep it short — posts under 80 characters get the most engagement on Facebook. Ask a real question at the end; comments matter far more than likes for reach, and a photo or short video roughly doubles it.",
      hashtags: {
        niche: [
          { tag: "ShopLocal", reach: 45000000 },
          { tag: "SmallBusinessSaturday", reach: 12000000 },
          { tag: "SupportLocalBusiness", reach: 28000000 },
          { tag: "HandmadeGifts", reach: 9000000 },
          { tag: "LocalBusiness", reach: 33000000 },
          { tag: "CommunityFirst", reach: 6000000 },
          { tag: "MadeInUSA", reach: 18000000 },
          { tag: "FamilyBusiness", reach: 22000000 },
          { tag: "WeekendMarket", reach: 4000000 },
          { tag: "FarmersMarketFinds", reach: 7000000 },
          { tag: "BuyLocal", reach: 15000000 },
          { tag: "CraftFair", reach: 3000000 },
          { tag: "HomeBaker", reach: 5000000 },
          { tag: "LocalDeals", reach: 8000000 }
        ],
        popular: [
          { tag: "Love", reach: 1100000000 },
          { tag: "Life", reach: 640000000 },
          { tag: "Happy", reach: 720000000 },
          { tag: "Friends", reach: 480000000 },
          { tag: "Family", reach: 590000000 },
          { tag: "Weekend", reach: 210000000 },
          { tag: "GoodVibes", reach: 380000000 },
          { tag: "Inspiration", reach: 260000000 },
          { tag: "Motivation", reach: 310000000 },
          { tag: "PhotoOfTheDay", reach: 540000000 },
          { tag: "ThrowbackThursday", reach: 95000000 },
          { tag: "FridayFeeling", reach: 68000000 },
          { tag: "SundayFunday", reach: 42000000 },
          { tag: "Blessed", reach: 330000000 }
        ],
        branded: [
          { tag: "MyBusiness", reach: 1100000 },
          { tag: "ShopLocalFirst", reach: 2800000 },
          { tag: "MadeWithLove", reach: 8600000 },
          { tag: "FamilyOwned", reach: 3400000 },
          { tag: "SupportSmallBiz", reach: 1900000 },
          { tag: "ShopMyStore", reach: 800000 },
          { tag: "BehindTheBrand", reach: 4600000 },
          { tag: "LocallyMade", reach: 2200000 },
          { tag: "SmallBusinessLove", reach: 1500000 },
          { tag: "MyShopStory", reach: 600000 },
          { tag: "HandmadeInMyHome", reach: 900000 },
          { tag: "BrandStory", reach: 1700000 }
        ]
      }
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      charLimit: 3000,
      bestTimes: [
        "Tuesday, 8 – 10 AM",
        "Wednesday, 9 – 11 AM",
        "Thursday, 8 – 10 AM",
        "Friday, 9 – 11 AM"
      ],
      tip: "The first two lines decide everything — LinkedIn hides the rest behind 'see more', so put the hook there. Posts with a personal lesson or a concrete number perform best, and commenting on other people's posts grows your reach faster than posting alone.",
      hashtags: {
        niche: [
          { tag: "SmallBusiness", reach: 48000000 },
          { tag: "Entrepreneurship", reach: 32000000 },
          { tag: "FreelanceLife", reach: 18000000 },
          { tag: "B2BSales", reach: 9000000 },
          { tag: "DigitalMarketing", reach: 41000000 },
          { tag: "ContentCreator", reach: 27000000 },
          { tag: "RemoteWork", reach: 35000000 },
          { tag: "StartupLife", reach: 22000000 },
          { tag: "LeadershipDevelopment", reach: 14000000 },
          { tag: "CareerGrowth", reach: 19000000 },
          { tag: "PersonalBranding", reach: 16000000 },
          { tag: "WorkLifeBalance", reach: 24000000 },
          { tag: "MarketingTips", reach: 11000000 },
          { tag: "BusinessOwner", reach: 13000000 }
        ],
        popular: [
          { tag: "Innovation", reach: 85000000 },
          { tag: "Leadership", reach: 120000000 },
          { tag: "Business", reach: 210000000 },
          { tag: "Marketing", reach: 180000000 },
          { tag: "Technology", reach: 160000000 },
          { tag: "FutureOfWork", reach: 45000000 },
          { tag: "Success", reach: 95000000 },
          { tag: "Growth", reach: 78000000 },
          { tag: "Networking", reach: 52000000 },
          { tag: "Career", reach: 88000000 },
          { tag: "Motivation", reach: 140000000 },
          { tag: "Productivity", reach: 63000000 },
          { tag: "Mindset", reach: 72000000 },
          { tag: "Inspiration", reach: 110000000 }
        ],
        branded: [
          { tag: "MyCompany", reach: 900000 },
          { tag: "ThoughtLeadership", reach: 7800000 },
          { tag: "FounderStory", reach: 3200000 },
          { tag: "BuildingInPublic", reach: 9600000 },
          { tag: "StartupJourney", reach: 5400000 },
          { tag: "LessonsLearned", reach: 4100000 },
          { tag: "WorkInProgress", reach: 6700000 },
          { tag: "FounderLife", reach: 2800000 },
          { tag: "BehindTheBusiness", reach: 1500000 },
          { tag: "MyWork", reach: 1200000 },
          { tag: "BusinessLessons", reach: 2300000 },
          { tag: "BrandStory", reach: 1700000 }
        ]
      }
    }
  ],
  tones: [
    { id: "playful", label: "Playful" },
    { id: "professional", label: "Professional" },
    { id: "inspirational", label: "Inspirational" },
    { id: "bold", label: "Bold" }
  ],
  templates: {
    playful: {
      hooks: [
        "Okay, we need to talk about {topic}… 👀",
        "POV: you just discovered {topic} and now there's no going back.",
        "Warning: {topic} may cause sudden happiness. Proceed with caution. 😄",
        "Nobody: …\nAbsolutely nobody: …\nMe: let me tell you about {topic}."
      ],
      bodies: [
        "It's the little thing that makes a big difference — especially if you're {audience}. Simple, fun, and honestly hard to resist once you've tried it.",
        "We made this for people like you: {audience}. No fuss, no overthinking — just something genuinely enjoyable that fits right into your day.",
        "Here's the truth: {topic} is one of those things you don't know you need until you try it. And once you do? Yeah. You'll get it."
      ],
      ctas: [
        "Tag a friend who needs this in their life 👇",
        "Drop a 🔥 in the comments if you're in!",
        "Tap the link in bio to grab yours before it's gone.",
        "Save this post — you'll want it later. Trust us."
      ]
    },
    professional: {
      hooks: [
        "Here's what most people get wrong about {topic}.",
        "A quick, practical look at {topic} — and why it matters for {audience}.",
        "If you're {audience}, this is worth two minutes of your time.",
        "{topic}: what it is, why it works, and how to get the most out of it."
      ],
      bodies: [
        "The value is straightforward: better quality, less wasted time, and a result you can rely on. We've built it around what {audience} actually need — not what looks good in a brochure.",
        "Three things set it apart: it saves time, it holds up under daily use, and it's priced fairly. For {audience}, that combination is hard to beat.",
        "We focus on the details that matter. Every part of {topic} was designed with {audience} in mind — practical, dependable, and easy to fit into a busy schedule."
      ],
      ctas: [
        "Questions? Leave a comment — we reply to every one.",
        "Learn more at the link in our bio.",
        "Message us to find the option that fits you best.",
        "Share this with someone who would find it useful."
      ]
    },
    inspirational: {
      hooks: [
        "Small steps. Big change. It starts with {topic}.",
        "You don't need to have it all figured out. You just need to start — and {topic} is a good place.",
        "Someone out there is waiting for you to show up. {topic} helps you do exactly that.",
        "Your future self will thank you for {topic}."
      ],
      bodies: [
        "Every big change starts with one small decision. For {audience}, that decision can be as simple as this — a small step today, a real difference over time.",
        "We believe good things grow from small beginnings. {topic} was made for {audience} who are ready to take that first step — no pressure, just progress.",
        "You don't have to be perfect. You just have to begin. {topic} is here for {audience} who are ready to move forward, one day at a time."
      ],
      ctas: [
        "Start today — your future self is already cheering you on.",
        "Save this for the day you need a little push.",
        "Share this with someone who's ready for their next step.",
        "Comment 'START' and we'll send you the first step."
      ]
    },
    bold: {
      hooks: [
        "Stop scrolling. {topic} is the upgrade you keep putting off.",
        "Let's be honest: you're still thinking about {topic}. Here's why you should stop thinking and start.",
        "{topic} isn't for everyone. It's for {audience} who want the real thing.",
        "Most people will scroll past this. The smart ones won't."
      ],
      bodies: [
        "No gimmicks. No empty promises. Just {topic}, done properly — built for {audience} who are tired of settling for average.",
        "Here's the deal: you can keep doing what you've always done, or you can try the thing that actually works. {topic} is that thing.",
        "We didn't make this to be 'nice'. We made it to be the best at what it does — and {audience} can tell the difference the moment they try it."
      ],
      ctas: [
        "Ready? Tap the link in bio. No more excuses.",
        "Comment 'YES' and we'll send you the details.",
        "Don't wait — the best time was yesterday, the second best is now.",
        "Prove us wrong. Try it and tell us what you think."
      ]
    }
  },
  sampleTopics: [
    { topic: "Handmade soy candles with autumn scents", audience: "women 25–45 who love cozy home decor", platform: "instagram", tone: "playful" },
    { topic: "New cold brew coffee subscription box", audience: "busy professionals who need great coffee at home", platform: "tiktok", tone: "bold" },
    { topic: "30-day beginner yoga challenge", audience: "people starting their fitness journey", platform: "instagram", tone: "inspirational" },
    { topic: "Eco-friendly reusable water bottles", audience: "eco-conscious shoppers", platform: "facebook", tone: "professional" },
    { topic: "Free webinar: how to price your freelance work", audience: "freelancers and new consultants", platform: "linkedin", tone: "professional" },
    { topic: "Small bakery's weekend sourdough special", audience: "local food lovers", platform: "facebook", tone: "playful" },
    { topic: "AI-powered invoice app for small businesses", audience: "small business owners drowning in admin", platform: "linkedin", tone: "bold" },
    { topic: "Handmade leather wallets, made to last 10 years", audience: "men who buy once and buy well", platform: "instagram", tone: "professional" },
    { topic: "Morning skincare routine for sensitive skin", audience: "women with sensitive skin", platform: "tiktok", tone: "playful" },
    { topic: "Local gym's 6-week transformation program", audience: "people who want real results, no gimmicks", platform: "facebook", tone: "inspirational" },
    { topic: "Vintage denim jackets, one of a kind", audience: "thrift and vintage fashion lovers", platform: "instagram", tone: "bold" },
    { topic: "Online course: photography basics in 7 days", audience: "hobby photographers", platform: "tiktok", tone: "inspirational" }
  ],
  // Extra niche tags that match a topic keyword — mixed into the Niche group.
  keywordTags: {
    coffee: [
      { tag: "CoffeeLovers", reach: 89000000 },
      { tag: "CoffeeTime", reach: 41000000 },
      { tag: "ColdBrew", reach: 12000000 },
      { tag: "CoffeeAddict", reach: 23000000 }
    ],
    candle: [
      { tag: "CandleLovers", reach: 18000000 },
      { tag: "CandleAddict", reach: 9000000 },
      { tag: "SoyCandle", reach: 6000000 },
      { tag: "CandleBusiness", reach: 3000000 }
    ],
    yoga: [
      { tag: "YogaLife", reach: 34000000 },
      { tag: "YogaEveryday", reach: 21000000 },
      { tag: "YogaChallenge", reach: 15000000 },
      { tag: "BeginnerYoga", reach: 8000000 }
    ],
    skincare: [
      { tag: "SkinCareRoutine", reach: 28000000 },
      { tag: "GlowUp", reach: 45000000 },
      { tag: "SensitiveSkin", reach: 11000000 },
      { tag: "SkinCareTips", reach: 19000000 }
    ],
    fitness: [
      { tag: "FitnessJourney", reach: 36000000 },
      { tag: "GymLife", reach: 58000000 },
      { tag: "WorkoutMotivation", reach: 29000000 },
      { tag: "FitFam", reach: 24000000 }
    ],
    bakery: [
      { tag: "Sourdough", reach: 14000000 },
      { tag: "HomeBaker", reach: 9000000 },
      { tag: "FreshBread", reach: 7000000 },
      { tag: "BakeryLife", reach: 5000000 }
    ],
    fashion: [
      { tag: "VintageFashion", reach: 26000000 },
      { tag: "ThriftFinds", reach: 18000000 },
      { tag: "DenimLove", reach: 8000000 },
      { tag: "SustainableFashion", reach: 22000000 }
    ],
    photography: [
      { tag: "PhotographyLovers", reach: 31000000 },
      { tag: "PhotoTips", reach: 12000000 },
      { tag: "LearnPhotography", reach: 9000000 },
      { tag: "CameraLife", reach: 7000000 }
    ],
    freelance: [
      { tag: "FreelancerLife", reach: 16000000 },
      { tag: "FreelanceTips", reach: 8000000 },
      { tag: "WorkFromAnywhere", reach: 21000000 },
      { tag: "Solopreneur", reach: 13000000 }
    ],
    eco: [
      { tag: "EcoFriendly", reach: 27000000 },
      { tag: "ZeroWaste", reach: 19000000 },
      { tag: "SustainableLiving", reach: 24000000 },
      { tag: "PlasticFree", reach: 11000000 }
    ],
    wallet: [
      { tag: "LeatherGoods", reach: 9000000 },
      { tag: "HandmadeLeather", reach: 4000000 },
      { tag: "MinimalistWallet", reach: 6000000 },
      { tag: "BuyItForLife", reach: 3000000 }
    ],
    gym: [
      { tag: "GymMotivation", reach: 33000000 },
      { tag: "Transformation", reach: 25000000 },
      { tag: "FitnessGoals", reach: 29000000 },
      { tag: "StrongerEveryDay", reach: 12000000 }
    ]
  },
  defaultTopic: {
    topic: "Handmade soy candles with autumn scents",
    audience: "women 25–45 who love cozy home decor",
    platform: "instagram",
    tone: "playful"
  }
};
