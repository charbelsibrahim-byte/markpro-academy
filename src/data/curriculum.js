// MarkPro Academy — Curriculum v2.0

export const LEARNING_PATHS = [
  { id:'beginner', title:'Complete Beginner', emoji:'🚀', description:'Start from zero. Build your marketing foundation in 2 hours.', color:'#10B981', phaseIds:[1,2,3] },
  { id:'get-hired', title:'Get a Marketing Job', emoji:'💼', description:'Job-ready skills and a portfolio that gets interviews.', color:'#6366F1', phaseIds:[1,2,3,4,5,8,11,15] },
  { id:'business-owner', title:'Market My Business', emoji:'🏪', description:'Practical marketing for small business owners.', color:'#F59E0B', phaseIds:[1,2,3,6,7,8,9,10,14] },
  { id:'ai-marketer', title:'AI-Powered Marketer', emoji:'🤖', description:'Use AI tools to work 10x faster as a marketer.', color:'#8B5CF6', phaseIds:[1,4,5,12,6,8,11] },
  { id:'freelancer', title:'Freelance Ready', emoji:'🎯', description:'Everything to land your first paying marketing client.', color:'#EC4899', phaseIds:[1,3,5,6,4,7,8,9,15] },
];

export const BADGES = [
  { id:'first_step', name:'First Step', emoji:'👟', description:'Complete your first lesson', condition: s => s.completedLessons.length >= 1 },
  { id:'curious_mind', name:'Curious Mind', emoji:'🧠', description:'Complete 5 lessons', condition: s => s.completedLessons.length >= 5 },
  { id:'dedicated', name:'Dedicated Learner', emoji:'📚', description:'Complete 15 lessons', condition: s => s.completedLessons.length >= 15 },
  { id:'halfway', name:'Halfway Hero', emoji:'🏃', description:'Complete 50% of all lessons', condition: s => s.completionPct >= 50 },
  { id:'campaign_master', name:'Campaign Master', emoji:'🎯', description:'Complete all lessons', condition: s => s.completionPct >= 100 },
  { id:'quiz_master', name:'Quiz Master', emoji:'🎓', description:'Score 100% on any quiz', condition: s => s.perfectQuizzes >= 1 },
  { id:'perfectionist', name:'Perfectionist', emoji:'💯', description:'Score 100% on 5 quizzes', condition: s => s.perfectQuizzes >= 5 },
  { id:'speed_learner', name:'Speed Learner', emoji:'⚡', description:'Complete 3 lessons in one day', condition: s => s.lessonsToday >= 3 },
  { id:'on_fire', name:'On Fire', emoji:'🔥', description:'Maintain a 3-day streak', condition: s => s.streak >= 3 },
  { id:'week_warrior', name:'Week Warrior', emoji:'📅', description:'Maintain a 7-day streak', condition: s => s.streak >= 7 },
  { id:'monthly_master', name:'Monthly Master', emoji:'🗓️', description:'Maintain a 30-day streak', condition: s => s.streak >= 30 },
  { id:'xp_100', name:'XP Starter', emoji:'✨', description:'Earn 100 XP', condition: s => s.totalXP >= 100 },
  { id:'xp_500', name:'XP Grinder', emoji:'💫', description:'Earn 500 XP', condition: s => s.totalXP >= 500 },
  { id:'xp_2000', name:'XP Expert', emoji:'🌟', description:'Earn 2000 XP', condition: s => s.totalXP >= 2000 },
  { id:'xp_5000', name:'XP Legend', emoji:'🏆', description:'Earn 5000 XP', condition: s => s.totalXP >= 5000 },
  { id:'phase1_done', name:'Foundations Built', emoji:'🏗️', description:'Complete Marketing Foundations', condition: s => s.completedPhases.includes(1) },
  { id:'phase3_done', name:'Brand Builder', emoji:'🎨', description:'Complete Branding', condition: s => s.completedPhases.includes(3) },
  { id:'phase8_done', name:'SEO Specialist', emoji:'🔍', description:'Complete SEO', condition: s => s.completedPhases.includes(8) },
  { id:'phase9_done', name:'Paid Ads Pro', emoji:'💰', description:'Complete Paid Advertising', condition: s => s.completedPhases.includes(9) },
  { id:'phase12_done', name:'AI Marketer', emoji:'🤖', description:'Complete AI in Marketing', condition: s => s.completedPhases.includes(12) },
  { id:'capstone_done', name:'Capstone Champion', emoji:'🎓', description:'Complete the Final Capstone', condition: s => s.completedPhases.includes(19) },
  { id:'ai_powered', name:'AI Powered', emoji:'🦾', description:'Use the AI Tutor 5 times', condition: s => (s.aiTutorSessions||0) >= 5 },
  { id:'quick_driller', name:'Quick Driller', emoji:'🎯', description:'Complete 5 Quick Practice sessions', condition: s => (s.quickDrillCount||0) >= 5 },
];

export const GOAL_RECOMMENDATIONS = {
  'Get a marketing job': [1,2,3,4,5,8,11,15],
  'Grow my business': [1,2,3,6,8,9,10,14],
  'Start freelancing': [1,3,5,6,8,9,15],
  'Master social media': [1,3,6,7,4,5,12],
  'Learn digital marketing': [1,2,4,6,8,9,10,11,12],
  'Build a personal brand': [1,3,4,5,6,7,12],
  'Understand marketing basics': [1,2,3,13],
  'Create content': [4,5,6,7,12],
};

export const PHASES = [
  // ─── PHASE 1 ──────────────────────────────────────────────
  {
    id:1, title:'Marketing Foundations', level:'Beginner', emoji:'🌱',
    description:'Understand what marketing really is and how it drives business growth.',
    lessons:[
      {
        id:'1-1', title:'What Is Marketing?', time:8, xp:50,
        intro:'Most people think marketing is just ads. It\'s so much more — and understanding the real definition will change how you see every brand interaction you have.',
        explanation:`Marketing is the process of identifying, anticipating, and satisfying customer needs profitably. It connects what a business offers to the people who need it most.

The simplest way to understand marketing: it's not about selling what you make — it's about making what people want, then communicating its value so clearly they choose you over everyone else.

**The 4 Ps of Marketing**
Every marketing decision can be traced back to four fundamental elements:

• **Product** — What are you selling? What problem does it solve? What makes it different?
• **Price** — How much does it cost? How does pricing affect perceived value?
• **Place** — Where do customers find and buy it? Online, in-store, via app?
• **Promotion** — How do you communicate its value? Ads, content, social media, word of mouth?

**Marketing vs Sales vs Advertising**
These three are often confused:
• Marketing creates awareness, interest, and desire — it builds the pipeline.
• Sales converts that interest into actual purchases.
• Advertising is just one tool within marketing — paid messages to reach an audience.

Think of it this way: marketing fills the room, sales closes the deal.

**Why Marketing Matters**
Without marketing, even the best product fails. History is full of superior products that lost to inferior ones with better marketing (Betamax vs VHS). Marketing is what makes customers aware, interested, and convinced to buy.`,
        realExample:`**Nike's "Just Do It" Campaign**
Nike wasn't the biggest sports brand in 1988 when it launched "Just Do It." The three-word slogan didn't describe a product feature — it described a feeling. It connected with every person who ever talked themselves out of going to the gym.

The campaign increased Nike's sales from $877 million to $9.2 billion over 10 years. That's the power of marketing that speaks to human psychology, not just product specs.`,
        workplaceScenario:`You've just joined a small bakery as their first marketing hire. The owner makes amazing sourdough but has zero online presence. Your first week task: map out the 4 Ps. What's the product differentiation? Is the price competitive? Where else could they sell? What promotion makes sense for their budget? This exercise is what real junior marketers do in their first week at any company.`,
        practicalTask:`Choose any brand you interact with daily. Write out their 4 Ps in a simple list. Then write one sentence about what their marketing seems to be saying about their brand. This is called a "brand positioning statement" in the industry.`,
        keyTerms:[
          {term:'Marketing', definition:'The process of identifying, anticipating, and satisfying customer needs profitably'},
          {term:'4 Ps', definition:'Product, Price, Place, Promotion — the four core elements of any marketing mix'},
          {term:'Brand Positioning', definition:'How a brand defines itself in the minds of its target customers relative to competitors'},
          {term:'Value Proposition', definition:'The unique value a product offers that solves a customer\'s problem better than alternatives'},
          {term:'Target Audience', definition:'The specific group of people most likely to buy your product or service'},
        ],
        keyTakeaway:'Marketing is not just promotion — it is the entire process of understanding customers, creating the right offer, and communicating its value clearly.',
        youtubeTopics:['Marketing explained for beginners','The 4 Ps of marketing','Marketing vs advertising vs sales','Nike Just Do It campaign history'],
        quiz:[
          {question:'A local restaurant makes excellent food but nobody knows about it. Which of the 4 Ps needs the most attention?',options:['Product','Price','Promotion','Place'],correct:2,explanation:'The product is strong. The gap is Promotion — communicating its existence and value to potential customers.'},
          {question:'What is the primary difference between marketing and sales?',options:['Marketing is digital, sales is in-person','Marketing creates awareness and interest; sales converts that into purchases','Marketing costs more than sales','Sales is more important than marketing'],correct:1,explanation:'Marketing builds the pipeline. Sales converts interest into revenue. Both are essential.'},
          {question:'Nike\'s "Just Do It" succeeded primarily because it:',options:['Had the biggest budget','Featured athletes only','Connected with a universal human feeling','Was the cheapest option'],correct:2,explanation:'Just Do It tapped into a universal psychological truth — the internal battle everyone has with motivation. It was emotional, not just functional.'},
          {question:'Which best describes a value proposition?',options:['The price of a product','A unique benefit that solves a customer problem better than alternatives','A company mission statement','Total revenue generated'],correct:1,explanation:'A value proposition is the clear statement of the unique benefit your product delivers, for whom, and how it\'s better than the alternative.'},
        ]
      },
      {
        id:'1-2', title:'The Customer Journey', time:10, xp:60,
        intro:'Your customer doesn\'t just wake up and buy. They go on a journey — and understanding every step of that journey is what separates average marketers from exceptional ones.',
        explanation:`The customer journey describes every touchpoint a person has with your brand, from the moment they first hear about you to the moment they become a loyal advocate.

**The 5 Stages of the Customer Journey**

1. **Awareness** — The customer discovers your brand exists via an Instagram ad, blog post, or word of mouth.
2. **Consideration** — They compare options. They research you, read reviews, check your website. This is where most businesses lose customers by having poor content or an unclear message.
3. **Decision** — They're ready to buy. Factors: trust, reviews, price, ease of purchase.
4. **Retention** — They've bought. Now what? Email follow-ups, loyalty programs, and excellent service turn one-time buyers into repeat customers.
5. **Advocacy** — Delighted customers tell others. Word of mouth is the most trusted form of marketing.

**The Marketing Funnel**
• Top of Funnel (TOFU): Awareness content — blog posts, social media, videos
• Middle of Funnel (MOFU): Consideration content — case studies, comparisons, demos
• Bottom of Funnel (BOFU): Decision content — offers, testimonials, free trials

**Why This Matters**
Before creating any content or running any ad, ask: which stage of the journey am I targeting? A brand awareness ad looks completely different from a conversion ad. Mixing them up is one of the most common beginner mistakes.`,
        realExample:`**Airbnb's Customer Journey**
Awareness: You see a friend's Instagram photo in a treehouse. Consideration: You Google "unique Airbnb stays," read 47 reviews. Decision: $89/night beats the $200 hotel. Retention: Airbnb emails tips for your destination. Advocacy: You post photos. Three friends ask "where did you stay?"

Every touchpoint was designed intentionally.`,
        workplaceScenario:`Your manager asks you to audit the customer journey for a new SaaS tool. Map out: where will customers first hear about it? What content do they need during consideration? What's the conversion moment? How will you retain them? What makes them advocate? This journey map becomes the foundation for your entire marketing strategy.`,
        practicalTask:`Think of the last time you bought something online you hadn't bought before. Write down every step from first discovery to purchase. How did you hear about it? What made you choose it? Did the brand do anything after the sale? This is a real customer journey audit marketers run for their own brands.`,
        keyTerms:[
          {term:'Customer Journey', definition:'The complete sequence of experiences a customer has with a brand from awareness to advocacy'},
          {term:'Marketing Funnel', definition:'A visualization of the customer journey stages, wider at awareness and narrowing to conversion'},
          {term:'TOFU/MOFU/BOFU', definition:'Top/Middle/Bottom of Funnel — stages requiring different content and messaging'},
          {term:'Touchpoint', definition:'Any interaction between a customer and a brand, from seeing an ad to receiving a receipt'},
          {term:'Advocacy', definition:'When a satisfied customer promotes your brand to others — the most valuable marketing outcome'},
        ],
        keyTakeaway:'Map the customer journey before creating any content or ad — every marketing asset should serve a specific stage, not just exist.',
        youtubeTopics:['Customer journey map explained','Marketing funnel TOFU MOFU BOFU','How to create a customer journey map','Airbnb customer experience strategy'],
        quiz:[
          {question:'A customer is reading detailed reviews and comparing your product to three competitors. Which journey stage are they in?',options:['Awareness','Consideration','Decision','Advocacy'],correct:1,explanation:'Comparing and researching options is the Consideration stage.'},
          {question:'What type of content is most appropriate for the Top of Funnel (TOFU)?',options:['Discount offers','Free trials','Educational content that builds awareness','Customer testimonials'],correct:2,explanation:'TOFU content should attract and educate people just discovering they have a problem. Hard-sell content is too early.'},
          {question:'A business focuses entirely on getting new customers and ignores post-purchase experience. What stage are they neglecting?',options:['Awareness','Consideration','Retention and Advocacy','Decision'],correct:2,explanation:'Neglecting Retention and Advocacy means losing repeat business and word-of-mouth referrals — extremely cost-effective growth channels.'},
          {question:'Why does Airbnb ask customers to review after their stay?',options:['Legal requirement','To feed the Advocacy stage and drive new Awareness','To test product quality','To increase prices'],correct:1,explanation:'Reviews serve as social proof converting new visitors during Consideration, and create organic word-of-mouth in Advocacy.'},
        ]
      },
      {
        id:'1-3', title:'Understanding Your Target Audience', time:10, xp:60,
        intro:'The biggest marketing mistake isn\'t bad ads — it\'s talking to the wrong people, or talking to everyone and connecting with no one.',
        explanation:`Target audience is the specific group of people most likely to buy your product or service. Defining it precisely is the single most important thing in marketing.

**Why "Everyone" Is Not a Target Audience**
If your target is "everyone," your message has to be generic enough to offend nobody — which means it resonates with nobody. Niching down doesn't mean fewer customers. It means your message hits harder with the people most likely to buy.

**Demographic vs Psychographic Targeting**
• **Demographics** — Age, gender, income, education, location, job title. These are facts about who they are.
• **Psychographics** — Values, interests, lifestyle, pain points, goals, fears. These are facts about how they think and feel.

Great marketing uses both. "Women aged 25-34 in the US" is a demographic. "Women building side businesses while working 9-5, overwhelmed by marketing but motivated by financial independence" is a psychographic + demographic combination you can actually write a compelling ad for.

**Building a Buyer Persona**
A buyer persona is a semi-fictional profile of your ideal customer. Give them a name, a story, a problem, and a goal.

Example: "Marketing Maya, 28, works in HR but wants to go freelance. No marketing experience but smart and motivated. Scrolls Instagram for inspiration, watches YouTube tutorials on weekends, worried about wasting money on wrong tools."

**Audience Research Methods**
• Interview existing customers (most valuable)
• Survey your email list
• Read competitor reviews
• Analyze social media comments
• Study Reddit and Quora threads`,
        realExample:`**Duolingo's Audience Targeting**
Duolingo didn't target "everyone who wants to learn a language." Their primary audience: people aged 18-35 who want casual language learning, are busy, like gamification, and won't pay for formal lessons. Every product decision — short lessons, streaks, cartoon characters, free tier — was built for that specific psychographic.

Result: 500 million users who tell their friends about it.`,
        workplaceScenario:`You're launching a fitness app. Your manager asks for three audience personas. You create: (1) "Busy Parent Paulo" — 38, wants 15-minute home workouts. (2) "Gym Newbie Nadia" — 24, intimidated by gym culture, wants guidance. (3) "Marathon Maria" — 32, training for her first marathon. Each persona gets different messaging, content types, and ad targeting.`,
        practicalTask:`Create a buyer persona for a business you know well. Give them a name, age, job, and location. Then write 3 bullet points: their biggest marketing challenge, their main goal, and where they spend time online. This is a real deliverable junior marketers create in their first week.`,
        keyTerms:[
          {term:'Target Audience', definition:'The specific group of people a business aims its marketing messages at'},
          {term:'Demographics', definition:'Measurable characteristics: age, gender, income, location, job title'},
          {term:'Psychographics', definition:'Psychological characteristics: values, interests, lifestyle, motivations, fears'},
          {term:'Buyer Persona', definition:'A detailed, semi-fictional profile of an ideal customer based on real data and research'},
          {term:'Niche', definition:'A narrowly defined segment of a market that a business focuses on'},
        ],
        keyTakeaway:'The more specifically you define your audience, the more powerfully your marketing resonates — specificity is the superpower most beginners miss.',
        youtubeTopics:['How to define target audience','Buyer persona creation tutorial','Psychographic vs demographic targeting','Market research for beginners'],
        quiz:[
          {question:'Why is "everyone" a poor target audience definition?',options:['It\'s too expensive','Generic messages appeal to no one deeply','Platforms don\'t allow broad targeting','Large audiences are harder to find'],correct:1,explanation:'When you try to speak to everyone, you use language generic enough to offend nobody — which means it doesn\'t connect deeply with anyone.'},
          {question:'"Values health, anxious about aging, follows fitness influencers, shops at Whole Foods" — this describes what type of data?',options:['Demographics','Geographic data','Psychographics','Behavioral data'],correct:2,explanation:'Psychographics describe how people think, feel, and live — values, interests, lifestyle, motivations.'},
          {question:'What is the primary purpose of a buyer persona?',options:['To meet legal data requirements','To make marketing decisions as if speaking to a real, specific person','To track sales by segment','To replace customer research'],correct:1,explanation:'A buyer persona humanizes the target audience. Writing for "Marketing Maya" makes it far easier to craft relevant, resonant content.'},
        ]
      },
      {
        id:'1-4', title:'Marketing Channels & The Mix', time:12, xp:70,
        intro:'Knowing marketing exists isn\'t enough. You need to know which channels to use, when, and how they work together — because the average buyer needs 7+ touchpoints before they buy.',
        explanation:`Marketing channels are the pathways you use to reach your audience. In 2024, there are more channels than ever — which means choosing the right ones matters more than ever.

**Organic vs Paid Channels**
• **Organic** — Content that earns attention without paying for reach: SEO, social media posts, email newsletters, YouTube. Slower to build but compounds over time.
• **Paid** — You pay for visibility: Google Ads, Facebook Ads, sponsored content. Immediate reach but stops when budget stops.

**The Main Marketing Channels**
🔍 **Search (SEO & Google Ads)** — Captures people actively looking for what you offer. Highest intent traffic.
📱 **Social Media** — Builds community and brand awareness. Platform choice depends on audience.
📧 **Email Marketing** — Highest ROI channel. Average: $42 for every $1 spent. You own your list.
📝 **Content Marketing** — Blog posts, videos, podcasts. Builds trust and SEO authority over time.
💰 **Paid Advertising** — Google Ads, Meta Ads, TikTok Ads. Fast reach, measurable results.
🤝 **Partnerships & Influencers** — Leverage other people's audiences for credibility and reach.

**Choosing Channels: The 3-Question Rule**
1. Is my audience there? (Audience fit)
2. Can I consistently create content for this channel? (Capacity fit)
3. Does the channel match my business stage? (Budget fit)

**Omnichannel Marketing**
The customer who saw your Instagram ad, then Googled your brand, then read your blog, then got a retargeting ad, then subscribed to email, then bought — that's omnichannel working perfectly.`,
        realExample:`**HubSpot's Channel Strategy**
HubSpot built a $1B+ company primarily through content and SEO. Their blog receives millions of monthly visitors searching marketing questions. Each reader becomes a potential lead for their software.

Channel mix: SEO blog (awareness) → Email nurture (consideration) → Free CRM trial (decision) → Customer success emails (retention). They didn't do every channel. They did the right channels exceptionally well.`,
        workplaceScenario:`You're a marketing coordinator for a B2B accounting software startup. Budget: $2,000/month. You select: LinkedIn Ads (finance professionals), Content Marketing (SEO authority), Email Newsletter (high ROI). You deprioritize TikTok (wrong audience) and Instagram (wrong fit). This channel prioritization is made regularly by real marketing teams.`,
        practicalTask:`Audit one brand you follow online. List every channel they use to reach you. Estimate which channel probably drives the most revenue. Identify one channel they're not using that you think they should. This is a real competitive analysis exercise.`,
        keyTerms:[
          {term:'Marketing Channel', definition:'A pathway used to deliver marketing messages to an audience — social media, email, search, etc.'},
          {term:'Organic Marketing', definition:'Marketing that earns attention without paying for reach'},
          {term:'Paid Advertising', definition:'Paying platforms to show your message to a defined audience'},
          {term:'Email ROI', definition:'Email marketing returns approximately $42 for every $1 spent — highest ROI of any channel'},
          {term:'Omnichannel', definition:'A seamless marketing approach where all channels work together to create a consistent customer experience'},
        ],
        keyTakeaway:'Don\'t try to be everywhere — be where your audience is, with content that fits the channel, executed consistently.',
        youtubeTopics:['Marketing channels explained','Omnichannel marketing strategy','Email marketing ROI statistics','How to choose marketing channels'],
        quiz:[
          {question:'A startup has $500/month and needs results within 30 days. Which channel is most appropriate?',options:['SEO blog content','Podcast hosting','Paid social ads','Organic Instagram'],correct:2,explanation:'Paid advertising delivers immediate, measurable results. SEO and organic content take 3-6 months minimum.'},
          {question:'Why is email marketing considered the highest ROI channel?',options:['It\'s most popular','You own your list — no algorithm controls reach — and subscribers have opted in','It\'s cheapest','It has the most targeting options'],correct:1,explanation:'Unlike social media where algorithm changes can kill reach overnight, you own your email list permanently. Combined with high intent, the result is consistently high conversion rates.'},
          {question:'Which channel best captures people ALREADY searching for your product?',options:['Instagram ads','TikTok videos','Google Search / SEO','Email newsletters'],correct:2,explanation:'Search captures demand that already exists — people actively typing "I need X." Social media and email create or nurture demand but can\'t match the intent of someone already searching.'},
        ]
      },
      {
        id:'1-5', title:'Marketing Metrics That Actually Matter', time:10, xp:70,
        intro:'Data without context is just noise. The marketers who advance fastest know which numbers to care about — and which ones are just vanity.',
        explanation:`Marketing metrics are the numbers that tell you whether your marketing is working. Not all metrics are equal — some measure real business impact, others just measure activity.

**Vanity Metrics vs Performance Metrics**
• **Vanity Metrics** — Numbers that look impressive but don't directly relate to business outcomes: followers, views, impressions.
• **Performance Metrics** — Numbers directly connected to business results: revenue, leads, conversion rate, CPA, CLV.

A post with 50,000 views but zero sales is worse than a post with 500 views and 50 sales.

**The Essential Marketing Metrics**

📊 **Conversion Rate (CVR)** — % of visitors who take the desired action. Formula: Conversions ÷ Total Visitors × 100. Industry average: 2-4% for ecommerce.

💵 **Cost Per Acquisition (CPA)** — How much it costs to acquire one customer. Formula: Total Ad Spend ÷ New Customers.

📈 **Return on Ad Spend (ROAS)** — Revenue for every $1 spent. Formula: Revenue from Ads ÷ Ad Spend. A 4:1 ROAS = $4 earned per $1 spent.

🔄 **Customer Lifetime Value (CLV)** — Total revenue one customer generates over their entire relationship with you.

📧 **Email Open Rate** — % who open your emails. Average: 20-25%. Below 15% = subject line problem.

**Setting Up a Marketing Dashboard**
Track weekly: Traffic (sources), Conversion rate, Cost per lead/acquisition, Revenue attributed to marketing, Email performance.`,
        realExample:`**Dollar Shave Club's Launch Metrics**
When their launch video got 12M views, the meaningful metric wasn't views. It was: CPA ($0 since the video was organic and cost $4,500), conversion rate (~0.1% of 12M views = 12,000 customers), and CLV (subscribers paid monthly for years).

The viral moment was exciting. The CLV math is what made it a business.`,
        workplaceScenario:`Your manager shows you: "Our Facebook campaign got 200,000 impressions and 5,000 clicks!" Before celebrating, you calculate: CTR = 2.5% (good). Then you check: 50 purchases. Conversion rate = 1% (below average). CPA = $1,000 ÷ 50 = $20 per customer. Is $20 good or bad? Depends on the product. If average order is $80, that's 4:1 ROAS — excellent. If average order is $15, you're losing money. This analysis chain is what real marketers run every week.`,
        practicalTask:`Find any company's public marketing case study. Identify three metrics. Label each as a vanity metric or performance metric and explain why. Then calculate one of the formulas from this lesson using the numbers you find.`,
        keyTerms:[
          {term:'Conversion Rate', definition:'Percentage of visitors who complete a desired action'},
          {term:'CPA (Cost Per Acquisition)', definition:'The total cost to acquire one new customer through marketing'},
          {term:'ROAS', definition:'Return on Ad Spend — revenue generated per dollar spent on advertising'},
          {term:'CLV (Customer Lifetime Value)', definition:'Total revenue one customer is expected to generate throughout their relationship with a brand'},
          {term:'Vanity Metric', definition:'A metric that looks impressive but doesn\'t directly indicate business impact'},
        ],
        keyTakeaway:'Always connect metrics to business outcomes — a million views means nothing if it generates zero revenue, while 100 conversions from 500 visitors is exceptional.',
        youtubeTopics:['Marketing KPIs explained','Vanity metrics vs actionable metrics','How to calculate ROAS and CPA','Google Analytics for beginners'],
        quiz:[
          {question:'An Instagram post gets 100,000 likes but generates 0 sales. This is an example of:',options:['Excellent content marketing','A vanity metric without business impact','A successful conversion campaign','High-intent traffic generation'],correct:1,explanation:'Likes are a vanity metric — they can signal content quality but don\'t directly translate to revenue.'},
          {question:'You spend $500 on ads and get 25 new customers. Your CPA is:',options:['$25','$10','$20','$50'],correct:2,explanation:'CPA = $500 ÷ 25 = $20 per customer.'},
          {question:'Why does Customer Lifetime Value (CLV) matter for ad budgeting?',options:['It determines audience size','It tells you the maximum you can profitably spend to acquire one customer','It measures social media engagement','It predicts next year\'s revenue'],correct:1,explanation:'If a customer is worth $500 over their lifetime, you can profitably spend much more to acquire them than a customer worth $20. CLV sets the ceiling for acquisition costs.'},
        ]
      },
    ]
  },

  // ─── PHASE 2 ──────────────────────────────────────────────
  {
    id:2, title:'Marketing Strategy', level:'Beginner', emoji:'🗺️',
    description:'Build a strategic foundation that drives all your marketing decisions.',
    lessons:[
      {
        id:'2-1', title:'How to Build a Marketing Strategy', time:14, xp:80,
        intro:'Tactics without strategy is the noise before defeat. A marketing strategy is the difference between random acts of content and a system that consistently generates customers.',
        explanation:`A marketing strategy is a comprehensive plan that connects your business goals to your marketing actions. It answers: who are we targeting, what do we offer them, how will we reach them, and how will we measure success?

**The 7-Step Marketing Strategy Framework**

1. **Define your business goals** — Be specific. "Increase revenue" is not a goal. "Get 100 new monthly customers by Q3" is a goal.
2. **Understand your competitive landscape** — Who else is competing for your customer's attention and money? What gaps exist?
3. **Define your target audience** — Build full personas with demographics and psychographics.
4. **Craft your positioning** — How do you want to be perceived? Your positioning statement: "For [target audience], [brand] is the [category] that [key benefit] because [reason to believe]."
5. **Choose your marketing channels** — Based on where your audience is, your budget, and your content capabilities.
6. **Set your messaging pillars** — Three to five core themes your marketing consistently communicates.
7. **Define KPIs and measurement** — How will you know it's working?

**The Competitive Analysis (SWOT)**
• **Strengths** — What does your brand do better than competitors?
• **Weaknesses** — Where are you at a disadvantage?
• **Opportunities** — What gaps in the market can you exploit?
• **Threats** — What external factors could hurt you?

**Positioning Statement Template**
"For [specific target audience] who [key problem], [Brand] is the [category] that [key benefit] because [proof]."

Example: "For early-career marketers who want practical skills fast, MarkPro Academy is the learning platform that combines real-world projects with AI coaching because every lesson is built around actual workplace tasks, not theory."`,
        realExample:`**Oatly's Market Entry Strategy**
Oatly entered the crowded oat milk market with bold positioning: not "milk alternative" but a radical sustainability statement. Their packaging openly criticizes the dairy industry. Strategy: target environmentally conscious millennials who feel guilty about their consumption choices. Channel: coffee shops first (high-visibility, trusted environment), retail second.

Their strategy worked because it was specific, consistent, and brave — not because they had the biggest budget.`,
        workplaceScenario:`You've been hired by a local gym competing with a large chain that just opened nearby. Using the 7-step framework: Goal = retain 80% of current members + add 30 new in 90 days. Competitive analysis = chain has equipment, gym has community and personal trainers. Positioning = "The gym where the trainer knows your name." Target = local professionals 30-50 who want results and community. Channels = local SEO, Instagram community stories, referral program.`,
        practicalTask:`Draft a one-page marketing strategy for a business you know. Use the 7-step framework. Don't overthink — a one-paragraph answer for each step is enough. The value is in doing it, not perfecting it.`,
        keyTerms:[
          {term:'Marketing Strategy', definition:'A comprehensive plan connecting business goals to marketing actions — who, what, how, measured how'},
          {term:'SWOT Analysis', definition:'Strategic framework evaluating Strengths, Weaknesses, Opportunities, Threats'},
          {term:'Positioning Statement', definition:'A concise description of how a brand differentiates itself in the minds of its target customers'},
          {term:'Messaging Pillars', definition:'Three to five core themes that all marketing content consistently communicates'},
          {term:'KPIs', definition:'Key Performance Indicators — specific metrics used to measure whether strategy is succeeding'},
        ],
        keyTakeaway:'Strategy before tactics: define who you\'re targeting, what you\'re offering, and how you\'re different before writing a single ad or posting a single piece of content.',
        youtubeTopics:['How to create a marketing strategy','SWOT analysis tutorial','Marketing positioning examples','Go-to-market strategy for startups'],
        quiz:[
          {question:'What is the most important first step when building a marketing strategy?',options:['Choosing social media platforms','Defining specific, measurable business goals','Designing your brand logo','Hiring a marketing team'],correct:1,explanation:'All strategy starts with goals. Without clear goals, you can\'t choose the right tactics, allocate budget correctly, or measure whether anything is working.'},
          {question:'A positioning statement should clearly define:',options:['Your product price','Who you\'re targeting, your category, your key benefit, and proof','Your company mission','Your advertising budget'],correct:1,explanation:'A good positioning statement answers: for whom, in what category, with what benefit, and why they should believe you.'},
          {question:'Oatly\'s strategy succeeded because:',options:['They had the lowest price','They had bold, specific positioning for a defined audience','They spent the most on advertising','They entered the market first'],correct:1,explanation:'Oatly entered a crowded market with specific positioning — sustainability champion, not just milk alternative — that resonated deeply with a defined audience.'},
        ]
      },
      {
        id:'2-2', title:'Campaign Planning & Execution', time:12, xp:75,
        intro:'A great idea without a plan is just a wish. Campaign planning turns marketing ideas into structured, measurable executions that actually deliver results.',
        explanation:`A marketing campaign is a coordinated set of activities with a specific goal, timeline, budget, and message.

**Anatomy of a Successful Campaign**

1. **Campaign Goal** — Single, specific, measurable: "Generate 200 email sign-ups" or "Drive $10,000 in sales in 2 weeks."
2. **Target Audience** — Which specific segment? Often more narrow than your usual audience.
3. **Key Message** — The one thing you want people to take away. One message, said multiple ways across channels.
4. **Creative Concept** — The idea that makes people stop scrolling.
5. **Channel Mix** — Which platforms will carry this campaign and why?
6. **Timeline & Content Calendar** — What posts, emails, ads go out on which days?
7. **Budget Breakdown** — How much allocated to each channel?
8. **Success Metrics** — Exactly how will you measure whether it worked?

**The Creative Brief**
Before any creative work begins, a brief documents everything the creative team needs. Core elements: Objective, Target audience, Key message (single sentence), Tone and style, Required elements, Formats needed, Due dates.

**The 70-20-10 Budget Rule**
• 70% to proven channels and approaches
• 20% to testing new opportunities
• 10% to experimental / high-risk ideas`,
        realExample:`**Spotify Wrapped Campaign**
Goal = increase engagement and sign-ups in December. Concept = show users their personal listening data in beautiful shareable cards. Channels = in-app + social cards + billboard ads. Result = billions of organic social shares, millions of new downloads.

Cost of campaign: primarily the engineering to build the feature. Returns: enormous organic reach because users love sharing their own story.`,
        workplaceScenario:`Your company is launching a new product in 6 weeks. You create a campaign brief: Goal (500 pre-orders), Target (existing customers + lookalike audiences), Message ("Finally, X without Y"), Creative concept (behind-the-scenes countdown series), Channels (email + Instagram + paid retargeting), week-by-week content calendar, $3,000 budget breakdown, and KPIs.`,
        practicalTask:`Plan a mini-campaign for a real or imaginary product launch. Use the 8-element framework on one page. Focus on having a clear single message and one strong creative concept. This is an exercise you'd be asked to do in a real marketing interview.`,
        keyTerms:[
          {term:'Marketing Campaign', definition:'A coordinated set of activities with a specific goal, timeline, budget, and message'},
          {term:'Creative Brief', definition:'A document defining objective, audience, message, tone, and requirements before creative work begins'},
          {term:'Content Calendar', definition:'A planned schedule of content publications across channels, typically by week or month'},
          {term:'Campaign KPIs', definition:'Specific metrics chosen to measure whether a campaign achieved its goal'},
          {term:'70-20-10 Rule', definition:'Budget allocation: 70% proven channels, 20% testing, 10% experimental'},
        ],
        keyTakeaway:'A campaign is not a collection of random posts — it\'s a coordinated system with one goal, one message, a clear timeline, and defined success metrics.',
        youtubeTopics:['Marketing campaign planning process','Creative brief template','Content calendar tutorial','Spotify Wrapped campaign breakdown'],
        quiz:[
          {question:'What is the most critical element of a marketing campaign?',options:['The creative visuals','A single, specific, measurable goal','The largest possible budget','Being on every channel'],correct:1,explanation:'Without a clear goal, you can\'t make good decisions about channels, message, budget, or timing.'},
          {question:'Why is a creative brief written before creative work begins?',options:['It\'s a legal requirement','It prevents wasted effort by aligning objectives and requirements upfront','It replaces the campaign plan','It sets the advertising budget'],correct:1,explanation:'A brief ensures everyone works toward the same objective with the same audience and message in mind. Without it, you waste time on revisions and misaligned work.'},
          {question:'The 70-20-10 budget rule allocates 10% to:',options:['Proven channels','Testing new opportunities','Experimental or high-risk ideas','Administrative costs'],correct:2,explanation:'The 10% is for experimental ideas that might fail but could deliver outsized returns. This keeps innovation in the budget without risking the majority of spend.'},
        ]
      },
      {
        id:'2-3', title:'Market Research Fundamentals', time:12, xp:75,
        intro:'The best marketing decisions are not made in boardrooms — they\'re made by listening to customers. Market research is how you stop guessing and start knowing.',
        explanation:`Market research is gathering information about your target market, competitors, and industry to make better business and marketing decisions.

**Primary vs Secondary Research**
• **Primary Research** — You collect data directly: interviews, surveys, focus groups, observations. More time-consuming but tailored to your specific questions.
• **Secondary Research** — Data collected by others: industry reports, competitor analysis, published statistics. Faster and cheaper.

**Research Methods**
📋 **Customer Surveys** — Ask existing customers. Tools: Typeform, Google Forms. Best for: quantitative data about satisfaction and preferences.
🎤 **Customer Interviews** — 30-minute conversations revealing the "why" behind behaviors. Best for: deep pain points and decision-making insights.
📊 **Competitor Analysis** — Review competitors' websites, ads, content, reviews, pricing. Tools: SimilarWeb, SpyFu, SEMrush free tier.
💬 **Social Listening** — Monitor what people say about your brand and industry. Tools: Google Alerts, Reddit, Twitter search.

**Finding Insights in Competitor Reviews**
One of the most underused research methods: read your competitor's 3-star and 4-star reviews on Amazon, App Store, or Trustpilot. These reveal exactly what customers wish was better — gaps you can fill.

**The Jobs-to-Be-Done Framework**
People don't buy products — they "hire" them to do a job. A milkshake isn't bought to satisfy hunger. It's hired for the long boring commute (easy to hold with one hand, lasts long, not messy). Understanding the "job" reveals marketing angles you'd never find in a survey.`,
        realExample:`**Airbnb's Research Before Scaling**
Before expanding, Airbnb's founders flew to New York and stayed in their own listings. They interviewed hosts. Discovery: photos were terrible — rooms looked uninviting. Fix: professional photography for hosts. Bookings immediately increased 2-3x.

A qualitative research insight (photos look bad) created more business impact than any marketing campaign.`,
        workplaceScenario:`You're planning an email campaign but don't know what content your subscribers want. You run a 3-question survey. 400 responses reveal: 68% say "not knowing where to start," most prefer step-by-step tutorials, most prefer under 300 words. Your next six email campaigns write themselves.`,
        practicalTask:`Run a mini competitor review analysis. Pick two competitors in any industry. Find their reviews on Google, App Store, or Trustpilot. Write down: the top 3 complaints (weaknesses you could exploit) and the top 3 praises (strengths you need to match). Agencies charge $500+ for this audit.`,
        keyTerms:[
          {term:'Primary Research', definition:'Data you collect directly from your target audience through surveys, interviews, or observations'},
          {term:'Secondary Research', definition:'Data collected by others that you use — industry reports, competitor analysis, published statistics'},
          {term:'Social Listening', definition:'Monitoring social media and online communities for mentions of your brand, competitors, or industry'},
          {term:'Jobs-to-Be-Done', definition:'Framework identifying the underlying "job" a customer accomplishes when they buy a product'},
          {term:'Competitor Analysis', definition:'Systematic review of competitors\' products, messaging, pricing, and marketing to identify gaps'},
        ],
        keyTakeaway:'Stop guessing what customers want — ask them, observe them, and read what they say about competitors. Research is the fastest shortcut to effective marketing.',
        youtubeTopics:['Market research methods for beginners','Jobs-to-be-done framework','How to analyze competitor reviews','Customer interview best practices'],
        quiz:[
          {question:'You want to understand why customers stop using your app after 2 weeks. Which research method is best?',options:['Large-scale survey with 1000 respondents','In-depth interviews with churned users','Competitor review analysis','Google Analytics traffic data'],correct:1,explanation:'Customer interviews reveal the "why" behind behavior. You need qualitative depth to understand churn.'},
          {question:'Reading competitor 3-star reviews is valuable because:',options:['It helps you copy their strategy','It reveals what customers wish was better — your positioning opportunity','It is secondary research you can use directly','It shows pricing data'],correct:1,explanation:'3-4 star reviews reveal gaps: positive enough to show what works (you must match), specific enough to reveal weaknesses (you can fill).'},
          {question:'The Jobs-to-Be-Done framework teaches us that customers:',options:['Always buy based on price','Hire products to accomplish a specific job in their lives','Only respond to rational arguments','Are loyal to brands they know best'],correct:1,explanation:'JTBD reveals that people don\'t buy products for features — they hire them to accomplish something. Understanding the job reveals unexpected marketing angles.'},
        ]
      },
    ]
  },

  // ─── PHASE 3 ──────────────────────────────────────────────
  {
    id:3, title:'Branding', level:'Beginner', emoji:'🎨',
    description:'Build a brand people remember, trust, and choose over competitors.',
    lessons:[
      {
        id:'3-1', title:'Brand Identity & Positioning', time:12, xp:75,
        intro:'Your brand is not your logo. It\'s the feeling people have when they think about you. And that feeling is either intentionally designed or accidentally formed.',
        explanation:`A brand is the sum of all associations, feelings, expectations, and perceptions that exist in a customer's mind about your business. It's what people say about you when you're not in the room.

**Brand Identity vs Brand Image vs Brand Equity**
• **Brand Identity** — How you present yourself: logo, colors, typography, voice, values. This is what you control.
• **Brand Image** — How customers actually perceive you. Gap between identity and image = brand problem.
• **Brand Equity** — The commercial value your brand name adds. High brand equity lets you charge premium prices.

**The Brand Identity System**
🎨 **Visual Identity** — Logo, color palette, typography, imagery style. Consistency is more important than beauty.
✍️ **Brand Voice** — How you write and speak. Formal or casual? Authoritative or friendly? Pick a voice and stick to it.
💡 **Brand Values** — What does your brand stand for? What would you refuse to do even if it made money?
🎯 **Brand Positioning** — Where do you sit in the market? Premium or accessible? Expert or relatable?

**The Brand Archetype Framework**
Every strong brand embodies an archetype:
• The Hero (Nike) — Inspires achievement
• The Rebel (Harley-Davidson) — Challenges convention
• The Sage (Google) — Provides knowledge
• The Caregiver (Johnson & Johnson) — Nurtures and protects
• The Creator (Apple) — Enables creativity
• The Jester (Old Spice) — Entertains and amuses`,
        realExample:`**BrewDog's Brand Identity**
BrewDog built a billion-pound craft beer brand with almost no traditional advertising. Brand identity: Rebel archetype. Voice: loud, provocative, anti-establishment. Values: quality, transparency, punk attitude. Visual: bold, raw, confrontational.

Brand consistency and authenticity at scale — no softening of voice as they grew. Their brand was so strong that fans bought equity and became unpaid advocates.`,
        workplaceScenario:`A local café asks you to help "rebrand." You audit their current identity: logo is fine, colors are generic coffee-brown, voice is inconsistent, values are unclear. Your advice: define three brand values first, then redesign visual system around those values. Then update all copy to reflect a consistent friendly-expert voice. Brand strategy always starts with values, not visuals.`,
        practicalTask:`Choose a brand you love. Write one paragraph describing: their archetype, their brand voice (3 adjectives), their three main brand values, and what makes their visual identity distinctive. Then answer: would you still recognize this brand if the logo was removed? Strong brands are recognizable beyond their logo.`,
        keyTerms:[
          {term:'Brand Identity', definition:'The visual and tonal elements a brand uses to present itself — logo, colors, typography, voice'},
          {term:'Brand Image', definition:'How customers actually perceive a brand — may differ from the intended brand identity'},
          {term:'Brand Equity', definition:'The commercial value added by brand recognition — allows premium pricing and customer loyalty'},
          {term:'Brand Voice', definition:'The consistent personality and tone a brand uses in all written and spoken communication'},
          {term:'Brand Archetype', definition:'A recognizable character type that a brand embodies — hero, rebel, sage, caregiver, creator, etc.'},
        ],
        keyTakeaway:'Define your brand values first, then design your visual identity and voice to express those values consistently — everything else follows from that foundation.',
        youtubeTopics:['Brand identity vs brand image','Brand archetypes explained','How to build a brand identity','BrewDog branding case study'],
        quiz:[
          {question:'What is brand equity?',options:['The design of a logo','The commercial value added by brand recognition','The total marketing budget','Number of social media followers'],correct:1,explanation:'Brand equity is the premium value a brand name adds. It\'s why people pay more for Nike than a generic shoe.'},
          {question:'A company thinks they\'re "friendly and approachable" but customers describe them as "cold and corporate." This gap is between:',options:['Brand equity and strategy','Brand identity and brand image','Brand voice and values','Marketing and advertising'],correct:1,explanation:'Brand identity is how you present yourself. Brand image is how customers perceive you. A gap means your execution isn\'t delivering your intended positioning.'},
          {question:'Harley-Davidson embodies which brand archetype?',options:['The Hero','The Caregiver','The Rebel','The Sage'],correct:2,explanation:'Harley-Davidson is the classic Rebel archetype — anti-establishment, freedom, breaking from convention.'},
        ]
      },
      {
        id:'3-2', title:'Brand Voice & Messaging', time:10, xp:70,
        intro:'Two brands can sell identical products and one will thrive while the other struggles — often the only difference is how they communicate. Brand voice is your most underrated competitive advantage.',
        explanation:`Brand voice is the consistent personality and tone your brand uses in every piece of communication — from a tweet to a legal page on your website.

**Voice vs Tone**
• **Voice** — Your brand's personality. It never changes. Casual, authoritative, witty, warm, direct.
• **Tone** — The emotional register of a specific message. Adapts to context: your voice can be friendly but your tone when addressing a customer complaint is empathetic, not casual.

Think of it like a person: your personality stays consistent, but you adjust your tone based on situation.

**Building a Brand Voice Guide**
Step 1: Define 3-4 voice attributes. Example: "Knowledgeable, Encouraging, Direct, Human."
Step 2: For each attribute, write what it means in practice and what it doesn't mean.
Step 3: Create voice examples for common scenarios.

**The Mailchimp Voice Framework**
Mailchimp's public voice guide is one of the best in the industry. Their voice: "Clear, Genuine, Translators." Famous rule: "We are knowledgeable but never pompous, fun but never silly."

**Messaging Pillars**
Pick 3-5 core messages your brand always communicates:
• What you do (functional)
• Who you're for (audience)
• How you're different (positioning)
• Why it matters (emotional)
• What you believe (values)`,
        realExample:`**Innocent Drinks' Brand Voice**
Innocent Drinks built a £100M smoothie brand with the most distinctive brand voice in the UK food industry. Their packaging talks directly to customers: "Shake well (hello bottle, hello hand)." Their email subject lines: "You're great, here's a smoothie."

Warm, funny, genuine, slightly eccentric — and completely consistent from their first bottle to their latest email. Customers recognized it before reading the brand name.`,
        workplaceScenario:`You're writing copy for a B2B SaaS startup that helps small businesses manage invoices. Current copy: "Leveraging cutting-edge AI technology, our platform facilitates seamless financial workflow optimization." Rewrite through clear brand voice: "Stop chasing late payments. Send invoices in 60 seconds, get paid in days." Same product. Completely different impact. Clear always beats clever.`,
        practicalTask:`Write three versions of the same announcement using three different brand voices: (1) Professional and formal. (2) Friendly and casual. (3) Bold and edgy. Notice how words, sentence length, punctuation, and energy completely change even though information is identical. This is a real copywriting exercise done in agencies.`,
        keyTerms:[
          {term:'Brand Voice', definition:'The consistent personality your brand expresses in all communication'},
          {term:'Tone', definition:'The emotional register of a specific message — adapts to context while voice stays consistent'},
          {term:'Voice Attributes', definition:'Three to four words that define your brand\'s communication personality'},
          {term:'Messaging Pillars', definition:'The core messages your brand consistently communicates across all content'},
          {term:'Copy', definition:'The written content used in marketing materials — website, ads, emails, social posts'},
        ],
        keyTakeaway:'Define your brand voice before writing a single piece of content — consistency builds recognition, and recognition builds trust.',
        youtubeTopics:['Brand voice examples','How to write a brand voice guide','Mailchimp voice and tone guide','Copywriting brand voice exercises'],
        quiz:[
          {question:'What is the difference between brand voice and tone?',options:['Voice is written, tone is verbal','Voice is consistent personality; tone adapts to the emotional context of each message','Voice is for social; tone for formal documents','They are the same thing'],correct:1,explanation:'Voice is your brand\'s permanent personality — it never changes. Tone is situational — a brand can be warm (voice) but empathetic and careful in a complaint response (tone).'},
          {question:'"Leveraging cutting-edge AI to optimize workflow facilitation" vs "Send invoices in 60 seconds." What does the second version demonstrate?',options:['A more expensive product','Clear, direct brand voice prioritizing the customer\'s outcome over jargon','A stronger SEO strategy','A more premium brand positioning'],correct:1,explanation:'Clear always beats clever. The second version speaks in customer language, communicates the direct benefit, and builds confidence.'},
        ]
      },
      {
        id:'3-3', title:'Rebranding & Brand Consistency', time:10, xp:70,
        intro:'A rebrand done wrong can erase years of brand equity. A rebrand done right can unlock years of growth. Knowing when and how to rebrand is an advanced marketing skill most beginners get wrong.',
        explanation:`Brand consistency means delivering the same brand experience across every touchpoint. It's what creates recognition and trust over time.

**Why Consistency Matters**
Research shows consistent brand presentation can increase revenue by up to 33%. When customers see the same visual language, hear the same voice, and experience the same values across every interaction, trust builds quickly.

**The Brand Consistency Checklist**
• Logo used correctly (not stretched, wrong colors)
• Color palette consistent across all platforms
• Fonts consistent across all materials
• Voice consistent (not formal on website, meme-posting on Instagram)
• Photography style consistent
• Values consistently reflected in all decisions

**When to Rebrand**
Signs a rebrand IS needed:
• Brand no longer reflects where the business has grown to
• Targeting a new, different audience
• Recovering from a PR crisis
• Merger or acquisition creating identity conflict
• Brand looks dated and is hurting trust

Signs a rebrand is NOT needed:
• You're just bored with your brand
• Sales are slow (rarely a brand problem)
• A new executive wants to put their stamp on things

**How to Rebrand Without Losing Equity**
Risk: losing the recognition you've built. Solution: evolution, not revolution. Keep what's recognizable, modernize what's dated. Apple simplified their logo in 1997 — they didn't replace it. Starbucks removed text from their logo gradually.`,
        realExample:`**Gap's Rebrand Disaster (2010)**
Gap spent $100 million on a rebrand, changed their iconic blue box logo to a new generic design overnight, and faced such intense public backlash they reverted within a week.

Lesson: Brand equity is built over decades. Customers feel ownership. Changing a beloved visual identity overnight — without warning or explanation — breaks trust.`,
        workplaceScenario:`A 10-year-old accounting firm wants to "look more modern." They want a complete rebrand — new name, logo, website. Your advice: don't rebrand. Evolve. Keep the established name (10 years of Google authority!). Modernize the logo subtly. Rewrite website copy with clearer voice. Update photography to real team photos instead of stock. Same brand, dramatically improved presentation.`,
        practicalTask:`Choose a brand that has gone through a rebrand (Netflix, Instagram, Twitter/X, Pepsi, Gap, or Airbnb). Research: when did they rebrand, what changed, how did customers react, do you think it was the right decision? Write a 200-word verdict. This is the type of analysis marketers do when advising clients.`,
        keyTerms:[
          {term:'Brand Consistency', definition:'Delivering the same visual and verbal brand experience across every customer touchpoint'},
          {term:'Brand Evolution', definition:'Gradual, incremental improvements to brand presentation that maintain recognition while modernizing'},
          {term:'Rebrand', definition:'Changing core elements of a brand\'s identity — name, logo, colors, voice — to reflect a new direction'},
          {term:'Brand Guidelines', definition:'A document defining exactly how brand elements should be used — essential for consistency'},
          {term:'Brand Equity', definition:'Accumulated value built through years of consistent presentation and positive experiences'},
        ],
        keyTakeaway:'Consistency builds trust, trust builds loyalty, loyalty protects brand equity — rebrand only when the business has genuinely changed, not because you\'re bored.',
        youtubeTopics:['Brand consistency importance','Famous rebrand failures and successes','Gap logo rebrand failure case study','How to create brand guidelines'],
        quiz:[
          {question:'What does research show is the revenue impact of consistent brand presentation?',options:['5% increase','15% increase','Up to 33% increase','No measurable impact'],correct:2,explanation:'Consistent brand presentation can increase revenue by up to 33%. Consistency builds recognition and trust, which directly reduces hesitation at the point of purchase.'},
          {question:'Gap\'s 2010 rebrand failed primarily because:',options:['The new logo was too expensive','They changed a beloved identity overnight without warning, breaking trust customers had in the brand','Their social media strategy was wrong','They targeted the wrong audience'],correct:1,explanation:'Gap\'s mistake was treating a brand element customers felt ownership over as just a design decision. An overnight switch caused immediate backlash.'},
          {question:'When is a rebrand MOST justified?',options:['When the CEO is bored with the logo','When sales are temporarily declining','When the business has genuinely grown into a new audience or direction','Every five years as a regular update'],correct:2,explanation:'Rebranding is justified when there\'s a real strategic reason: new audience, post-crisis recovery, post-merger identity conflict, or genuinely outdated brand hurting trust.'},
        ]
      },
    ]
  },

  // ─── PHASE 4 ──────────────────────────────────────────────
  {
    id:4, title:'Content Marketing', level:'Intermediate', emoji:'✍️',
    description:'Build audiences through content that educates, entertains, and converts.',
    lessons:[
      {
        id:'4-1', title:'Content Strategy That Drives Results', time:14, xp:80,
        intro:'Content marketing is the long game short-term marketers ignore — and that\'s exactly why it\'s such a competitive advantage for the ones who commit to it.',
        explanation:`Content marketing is the strategic approach of creating and distributing valuable, relevant content to attract and retain a clearly defined audience — with the ultimate goal of driving profitable customer action.

**The Content Marketing Flywheel**
1. You create valuable content → 2. It gets found via search, social, or sharing → 3. New people discover your brand → 4. They trust you because you helped them → 5. They become customers → 6. They share your content → Cycle accelerates

**Content Formats and Their Strengths**
📝 **Blog Posts** — Best for SEO and long-form education. Takes 3-6 months to gain traction but compounds forever.
🎥 **Video** — Best for demonstrating, storytelling, personality. YouTube is the second largest search engine.
🎧 **Podcasts** — Best for deep relationships. High listener loyalty and conversion rates.
📊 **Infographics** — Best for data and processes. Highly shareable.
📧 **Email Newsletters** — Best for nurturing an existing audience. High ROI, owned channel.
📱 **Short-form Video** — Best for awareness and reach. Algorithm-dependent but high reach.

**The Content Strategy Framework**
1. **Audience Insight** — What does your audience want to learn or be helped with?
2. **Content Pillars** — 3-5 topics you'll consistently cover
3. **Format Selection** — Which formats does your audience prefer?
4. **Publishing Frequency** — Consistency beats volume. One great post per week beats seven mediocre ones.
5. **Distribution Plan** — How will people find this? SEO, social, email, paid promotion
6. **Measurement** — Traffic, engagement, leads, conversions

**The 3 Types of Content**
• **Educational** — Teaches something: "How to..."
• **Entertaining** — Engages emotions: Stories, humor, behind-the-scenes
• **Inspirational** — Motivates action: Case studies, transformations, big ideas`,
        realExample:`**HubSpot's Content Empire**
HubSpot built a $27B company primarily through content marketing. Strategy: create the best marketing education content on the internet, make it all free, and let readers become product leads.

Their blog gets 7 million monthly visitors. Cost of that traffic if purchased via ads: estimated $300M+ per year. They earn it through content.`,
        workplaceScenario:`You're a content marketer at a B2B HR software startup. Brief: grow organic traffic from 2,000 to 10,000 monthly visitors in 12 months. Strategy: define 4 content pillars (Recruitment, Employee Experience, HR Tools, Career Development). Publish 2 SEO-optimized blog posts per week. Build an email newsletter. Create 1 video per month. Track: traffic, email signups, and content-attributed leads.`,
        practicalTask:`Choose any topic you know well. Create a content plan for 4 weeks: one blog post topic, one social media video idea, one email newsletter concept, and one infographic idea — all on the same topic cluster. This is how professional content teams plan.`,
        keyTerms:[
          {term:'Content Marketing', definition:'Creating and distributing valuable content to attract an audience and drive profitable customer action'},
          {term:'Content Pillar', definition:'A core topic or theme that a brand consistently creates content about'},
          {term:'Content Cluster', definition:'A group of related content pieces built around a central topic to maximize SEO and audience value'},
          {term:'Content Flywheel', definition:'The compounding cycle where valuable content attracts audience, builds trust, and generates more audience'},
          {term:'Distribution', definition:'How content is amplified and delivered to its intended audience — SEO, social, email, paid'},
        ],
        keyTakeaway:'Content marketing is not about publishing more — it\'s about publishing consistently valuable content on a few focused topics, then distributing it well.',
        youtubeTopics:['Content marketing strategy tutorial','HubSpot content marketing case study','Content pillar strategy','How to build a content calendar'],
        quiz:[
          {question:'What distinguishes content marketing from advertising?',options:['Content marketing is free, advertising is paid','Content marketing provides genuine value; advertising primarily promotes the brand','Content marketing uses social media; advertising uses TV','Content marketing is slower'],correct:1,explanation:'The core distinction is value: content marketing helps the audience. Advertising primarily promotes the brand.'},
          {question:'HubSpot\'s content strategy succeeds because:',options:['They have the biggest advertising budget','They create the best marketing education and offer it free','Their product is cheaper','They only publish video content'],correct:1,explanation:'HubSpot\'s strategy: be the most helpful marketing resource on the internet. Readers trust them before they ever see a product demo.'},
          {question:'Which content format has the best long-term compounding returns?',options:['TikTok videos','Instagram Stories','SEO-optimized blog posts','Paid social posts'],correct:2,explanation:'A well-written SEO blog post can rank on Google and drive traffic for years. Social content peaks within days. For long-term compounding returns, SEO content is unmatched.'},
        ]
      },
      {
        id:'4-2', title:'Building a Content Creation System', time:12, xp:80,
        intro:'The brands that win at content don\'t have more creativity — they have better systems. A content system lets you publish consistently without burning out or running out of ideas.',
        explanation:`Consistency is the most important content marketing rule. But consistency is hard without a system.

**The Content Repurposing Pyramid**
Create once, distribute everywhere. Start with the highest-effort format, then break it into smaller pieces:

Tier 1: Long-form blog post or YouTube video (90 min effort)
↓
Tier 2: LinkedIn article + podcast episode (30 min each)
↓
Tier 3: 5 Instagram carousel slides + 3 Twitter threads (60 min)
↓
Tier 4: 10 Stories + quote graphics (30 min)

One piece of content becomes 20+ pieces. This is how solo creators compete with media companies.

**The Content Calendar System**
Weekly Template:
• Monday: Write/film main content piece
• Tuesday: Edit and prepare
• Wednesday: Publish + social promotion
• Thursday: Repurpose into secondary formats
• Friday: Analyze performance, plan next week

**Batching**
Create content in batches: one day per month to write all blog posts, one morning per week to film all videos. Batching is 3x more efficient than creating one piece at a time.

**The Idea Bank**
Keep a running list of ideas in a simple document (Notion, Notes, Trello). Every time a customer question comes up in emails, calls, or social comments — add it to the bank. Your customers tell you what to create if you listen.`,
        realExample:`**Gary Vaynerchuk's Content System**
Gary Vee's team records him for one day. From that, they create: 30+ social media posts, 5+ YouTube videos, multiple podcast clips, LinkedIn posts, email newsletter, blog content.

He calls this "document, don't create." The content exists in his day — the team captures and distributes it. Repurposing at scale.`,
        workplaceScenario:`You're a one-person marketing team with 10 hours/week for content. Instead of trying to do everything, you build a system: Monday (2h) = write one 1000-word post. Wednesday (1h) = post on LinkedIn with key excerpts. Thursday (1h) = create 5 Instagram stories from the post. Friday (1h) = send email newsletter featuring the post. Remaining 5h = keyword research and next week's outline. Consistent, repurposed, manageable.`,
        practicalTask:`Take one piece of content you've already created. Break it down: what 5 social media posts could come from it? What video script? What email newsletter section? What infographic? This repurposing exercise shows that most teams have more content potential than they realize.`,
        keyTerms:[
          {term:'Content Repurposing', definition:'Adapting a single piece of content into multiple formats for different channels'},
          {term:'Content Calendar', definition:'A planned schedule mapping what content will be published, on which channels, on which dates'},
          {term:'Content Batching', definition:'Creating multiple pieces of content in one session for efficiency and consistency'},
          {term:'Idea Bank', definition:'A running list of content ideas collected from customer questions, industry news, and social listening'},
          {term:'Content System', definition:'The processes, tools, and workflows that make consistent content creation manageable'},
        ],
        keyTakeaway:'Build a content system before you need one — consistency beats creativity, and systems enable consistency without burnout.',
        youtubeTopics:['Content repurposing strategy','Gary Vaynerchuk content strategy','How to build a content calendar','Content batching for creators'],
        quiz:[
          {question:'The Content Repurposing Pyramid recommends starting with:',options:['Short-form social media content','Long-form, high-effort content that can be broken down','Email newsletters','Paid advertising campaigns'],correct:1,explanation:'Start at the top of the pyramid with your highest-quality, most permanent content. A long-form post contains enough material to break into dozens of smaller pieces.'},
          {question:'Why is batching content more efficient than creating one piece at a time?',options:['It requires less creativity','Context-switching has a cognitive cost — batching keeps you in creation mode for longer','Batching is required by social media algorithms','It is cheaper to produce'],correct:1,explanation:'Every time you switch tasks, there\'s a cognitive startup cost. Batching keeps you in writing mode or filming mode — which is 3x more efficient than creating, editing, promoting, then repeating individually.'},
        ]
      },
    ]
  },

  // ─── PHASE 5 ──────────────────────────────────────────────
  {
    id:5, title:'Copywriting', level:'Intermediate', emoji:'🖊️',
    description:'Write words that persuade, convert, and build trust at scale.',
    lessons:[
      {
        id:'5-1', title:'Copywriting Fundamentals', time:14, xp:80,
        intro:'Every ad you\'ve ever responded to, every email you\'ve clicked, every website that made you buy — all shaped by a copywriter\'s decisions. Copywriting is the highest-leverage marketing skill.',
        explanation:`Copywriting is the craft of writing words that persuade people to take action. It's not about being clever or eloquent — it's about understanding psychology and communicating the right message to the right person at the right time.

**The Core Principle: Clarity Over Cleverness**
The goal of copy is not to impress the reader — it's to get them to take the next step. Confusing copy, no matter how creative, fails.

**AIDA Framework**
• **Attention** — Stop the scroll. The headline is everything. 80% of people read headlines; only 20% read the rest.
• **Interest** — Give them a reason to keep reading. Connect to their problem.
• **Desire** — Show them what life looks like with your solution.
• **Action** — Tell them exactly what to do next.

**The 5 Elements of Powerful Copy**
1. **A magnetic headline** — Must promise a specific benefit, create curiosity, or call out your audience directly.
2. **A relatable opening** — Start with their problem, not your solution.
3. **Benefits, not features** — "24-hour battery" is a feature. "Never search for a charger in a meeting again" is a benefit.
4. **Social proof** — Reviews, testimonials, numbers, logos.
5. **A clear CTA** — Tell them exactly what to do. Use one CTA per page.

**PAS Framework (Problem-Agitate-Solution)**
• **Problem** — Identify the reader's exact pain point
• **Agitate** — Make them feel the cost of not solving it
• **Solution** — Present your offering as the answer

**The Power of Specificity**
Vague: "Our tool saves you time."
Specific: "Our tool saves the average user 4.7 hours per week on reporting."
Specific numbers and details are 3x more credible than general claims.`,
        realExample:`**Dollar Shave Club's First Email**
Subject: "Shave Time. Shave Money."
Opening: "Are you still paying $20 for a razor blade?"
Body: Listed exact cost savings, specific features, social proof (millions of members), and a clear CTA.

The copy had personality, spoke directly to a frustration, used specific numbers, and made the next step obvious. Response rate: off the charts.`,
        workplaceScenario:`You're asked to rewrite a product page for a project management tool. Current headline: "Transform Your Team's Productivity With Our Innovative Platform." Rewrite using AIDA: "Stop losing track of who's doing what. [Attention] If your team still relies on email chains and spreadsheets, you're losing 6 hours per week per person. [Interest] With [Tool], every task and deadline lives in one place. [Desire] Set it up in 20 minutes. Try free for 30 days. [Action]"`,
        practicalTask:`Find one piece of "bad" copy in the wild — a website, ad, or email using vague language or leading with features instead of benefits. Rewrite it using either AIDA or PAS. This is a real portfolio exercise that gets people hired as copywriters.`,
        keyTerms:[
          {term:'Copywriting', definition:'The craft of writing persuasive words that motivate a specific audience to take a desired action'},
          {term:'AIDA', definition:'Attention, Interest, Desire, Action — the classic copywriting structure for ads and sales pages'},
          {term:'PAS', definition:'Problem, Agitate, Solution — a copywriting framework starting with the customer\'s pain point'},
          {term:'CTA (Call to Action)', definition:'A clear instruction telling the reader what to do next — "Buy Now," "Sign Up Free," "Download Guide"'},
          {term:'Benefits vs Features', definition:'Features describe what a product does; benefits describe what it does for the customer\'s life'},
        ],
        keyTakeaway:'Lead with the customer\'s problem, not your product\'s features — the best copy makes the reader feel understood before they feel sold to.',
        youtubeTopics:['Copywriting fundamentals for beginners','AIDA framework explained','Benefits vs features copywriting','David Ogilvy copywriting principles'],
        quiz:[
          {question:'"4K Ultra HD 120Hz display" vs "See every detail like you\'re there — movies so smooth they feel real." Which is benefit-led?',options:['The first one','The second one','Both are benefit-led','Neither is benefit-led'],correct:1,explanation:'The first describes technical specs (features). The second describes the customer experience (benefit). People buy the experience, not the specification.'},
          {question:'Why does specificity improve copywriting?',options:['Specific numbers are easier to remember','Specific claims are more credible and create a more vivid picture','Specific copy ranks better in search engines','Specific copy is required by advertising standards'],correct:1,explanation:'"Saves you time" is forgettable. "Saves the average user 4.7 hours per week" is a believable, specific claim a reader can visualize. Specificity builds credibility.'},
          {question:'The PAS framework starts by:',options:['Presenting the solution','Identifying the reader\'s specific pain point','Describing product features','Listing customer testimonials'],correct:1,explanation:'PAS starts with Problem — the reader\'s exact pain point. This creates immediate connection because the reader feels understood before they\'ve even seen your offer.'},
        ]
      },
      {
        id:'5-2', title:'Ad Copywriting & Landing Pages', time:12, xp:80,
        intro:'Ad copy that converts and landing pages that sell are among the most valuable skills in digital marketing — and they\'re provably improvable through A/B testing.',
        explanation:`Ad copywriting and landing page copywriting are specialized applications of the fundamentals — with specific constraints and best practices.

**Ad Copywriting: The 3-Second Rule**
You have approximately 3 seconds to stop a scroll. Your ad must: signal relevance, create curiosity or promise value, and not look like an ad.

**Facebook/Instagram Ad Copy Structure**
• **Hook** (first line): The scroll-stopper. Ask a provocative question, make a bold claim, or call out your audience directly.
• **Body**: 2-3 sentences expanding on the hook.
• **CTA**: One clear action: "Click to learn more" or "Shop now."

**Google Search Ad Copy Structure**
• **Headline 1**: Main keyword or problem
• **Headline 2**: Key benefit or offer
• **Headline 3**: CTA or differentiator
• **Description**: Expand with proof and specifics (under 90 characters)

**Landing Page Copy Framework**
1. **Above the fold**: Headline + subheadline + CTA + hero image
2. **Social proof**: Numbers, logos, testimonials
3. **Problem statement**: Agitate the pain
4. **Solution overview**: Benefits first, features second
5. **How it works**: 3-step process makes it feel simple
6. **Testimonials**: Specific, result-focused quotes
7. **FAQ**: Address objections before they become reasons not to buy
8. **Final CTA**: Repeat the offer and action

**A/B Testing Copy**
Test two versions of the same element (headline, CTA, opening line) against each other. Change one variable at a time. Need minimum 100 conversions per variant before concluding.`,
        realExample:`**Basecamp's Landing Page Copy**
Basecamp's homepage opened with: "Basecamp — the calmer way to run your business." Not "The most powerful project management tool." The word "calmer" spoke directly to their audience's core frustration: chaos.

They led with the emotional benefit. Conversion rates were among the highest in their category.`,
        workplaceScenario:`You're running Facebook Ads for an online yoga course. You A/B test two headlines: Version A: "Online Yoga Course — Learn at Home." Version B: "Why 97% of People Who Try Yoga Quit in Week 3 (And How to Be Different)." After 1,000 clicks each: Version A CTR = 1.2%. Version B CTR = 3.8%. You scale Version B. The curiosity-gap hook tripled performance.`,
        practicalTask:`Write a Facebook ad for a product you love. Write three versions of the hook (first line only): one using a question, one making a bold claim, and one calling out the audience directly. This is a standard copywriting brief deliverable in any agency.`,
        keyTerms:[
          {term:'Hook', definition:'The opening line of an ad — its job is to stop the scroll and compel reading'},
          {term:'Above the Fold', definition:'The section of a webpage visible without scrolling — the highest-impact real estate'},
          {term:'A/B Testing', definition:'Running two versions of a marketing element simultaneously to determine which performs better'},
          {term:'Curiosity Gap', definition:'A copywriting technique that withholds information to create an irresistible urge to find out more'},
          {term:'Landing Page', definition:'A dedicated web page designed to convert visitors into leads or customers through focused copy and CTA'},
        ],
        keyTakeaway:'Great ad copy does one thing: make the right person stop and want to know more — everything else is just detail.',
        youtubeTopics:['Facebook ad copywriting tutorial','Landing page copy that converts','A/B testing copy beginner guide','Basecamp landing page copywriting'],
        quiz:[
          {question:'In Facebook/Instagram ad copy, what is the primary job of the "hook"?',options:['To describe product features','To stop the scroll and signal relevance within 3 seconds','To list the price','To include the brand logo'],correct:1,explanation:'The hook is everything in social media ads. You have approximately 3 seconds. The hook must stop the scroll, create curiosity, and make the reader want to know more.'},
          {question:'Why should landing pages include FAQs near the bottom?',options:['For SEO purposes','To address objections before they become reasons not to buy','To fill the page with content','Because Google requires them'],correct:1,explanation:'Every unanswered objection is a reason for a visitor to leave without converting. FAQs proactively answer key doubts, removing friction from the conversion.'},
        ]
      },
    ]
  },

  // ─── PHASE 6 ──────────────────────────────────────────────
  {
    id:6, title:'Social Media Marketing', level:'Intermediate', emoji:'📱',
    description:'Build engaged communities and convert social followers into customers.',
    lessons:[
      {
        id:'6-1', title:'Social Media Strategy', time:14, xp:80,
        intro:'Most businesses treat social media as a broadcast channel. The ones that win treat it as a community. The strategy is completely different.',
        explanation:`Social media marketing is the use of social platforms to connect with your audience, build your brand, drive website traffic, and generate leads or sales.

**Platform Selection**
📸 **Instagram** — Visual content, lifestyle, B2C brands. Ages 18-35. Content: photos, Reels, Stories, carousels.
🎵 **TikTok** — Short video, entertainment, Gen Z and Millennials. High organic reach. Content: entertaining, authentic short videos.
💼 **LinkedIn** — Professional network, B2B, thought leadership. Ages 25-55. Content: articles, industry insights.
🐦 **Twitter/X** — Real-time conversation, news, tech. Good for brand personality and opinions.
▶️ **YouTube** — Long-form video, tutorials. World's second largest search engine. Content lives forever.
🟦 **Facebook** — Older demographics, local businesses, communities, events.

**The Social Media Strategy Framework**
1. Choose 2-3 platforms where your audience is most active
2. Define your content mix: 80% value-add, 20% promotional
3. Post consistently — frequency matters less than consistency
4. Engage actively — respond to comments and DMs within 24 hours
5. Analyze and optimize — check what works monthly and double down

**Community vs Audience**
Audience = passive followers. Community = engaged participants.

Building community requires: asking questions, responding to every comment, featuring followers, sharing user-generated content, and creating inside references your regulars will love.`,
        realExample:`**Duolingo's TikTok Strategy**
Duolingo grew to 7 million+ TikTok followers by treating their brand mascot, Duo the owl, as a character — not a brand. They posted entertainment content, memes, and pop culture commentary rather than language lesson content.

Their insight: people follow brands that entertain them. The language learning was the product. The entertainment was the marketing.`,
        workplaceScenario:`You're managing social media for a restaurant. Strategy: Instagram (food photos and kitchen videos) + TikTok (behind-the-scenes) + Facebook (local community and events). NOT on Twitter (wrong audience) or LinkedIn (irrelevant). 5 posts per week total. Respond to every comment within 2 hours. Realistic and manageable.`,
        practicalTask:`Audit your own or a brand's social media presence. For each platform they use: (1) Is their target audience actually there? (2) Is their content type suited to this platform? (3) Are they posting consistently? (4) Are they engaging with comments? Score each platform 1-5. Identify the one they're doing best and the one to drop or dramatically improve.`,
        keyTerms:[
          {term:'Social Media Marketing', definition:'Using social platforms to build brand awareness, engage audiences, and drive business results'},
          {term:'Content Mix', definition:'The ratio of content types — typically 80% educational/entertaining and 20% promotional'},
          {term:'Organic Reach', definition:'The number of people who see your content without paid promotion'},
          {term:'Engagement Rate', definition:'Percentage of your audience that interacts with your content (likes + comments + shares ÷ followers)'},
          {term:'Community Building', definition:'Creating active participation and belonging among your social audience — beyond passive following'},
        ],
        keyTakeaway:'Pick two platforms, post consistently valuable content, engage every comment — doing this well on two platforms beats doing it poorly on six.',
        youtubeTopics:['Social media strategy for small business','Duolingo TikTok strategy breakdown','How to build social media community','Instagram vs TikTok for brands'],
        quiz:[
          {question:'What is the 80/20 rule for social media content?',options:['80% paid, 20% organic','80% value-add/entertainment, 20% promotional','80% photos, 20% videos','80% selling, 20% branding'],correct:1,explanation:'The 80/20 rule prevents social accounts from becoming advertising billboards. 80% of content should add value or entertain; only 20% should be explicitly promotional.'},
          {question:'Duolingo\'s TikTok success came from:',options:['Posting language lessons every day','Creating entertainment content featuring their brand mascot as a character','Spending most on paid TikTok ads','Posting in multiple languages'],correct:1,explanation:'Duolingo understood that people follow entertainment, not ads. By giving their mascot personality and creating entertainment content, they built one of the most followed brand accounts on TikTok.'},
          {question:'What distinguishes a community from an audience?',options:['Community is larger','An audience is passive; a community actively engages and feels belonging','Community requires a paid platform','An audience uses multiple platforms; community uses one'],correct:1,explanation:'Passive followers who never interact are an audience. When followers comment, reply to each other, tag friends, and create content themselves — that\'s a community. Community converts at dramatically higher rates.'},
        ]
      },
      {
        id:'6-2', title:'Creating Content That Gets Shared', time:12, xp:80,
        intro:'Virality is not luck. The most shared content follows predictable psychological patterns. Learn them, and you\'ll stop wondering why some content explodes while yours doesn\'t.',
        explanation:`Viral content is content that gets shared exponentially — each share leading to more shares. Understanding what drives sharing is one of the most valuable skills in social media marketing.

**The 6 STEPPS of Viral Content (Jonah Berger)**
1. **Social Currency** — People share things that make them look good, smart, or interesting.
2. **Triggers** — Content associated with everyday triggers gets shared regularly.
3. **Emotion** — High-arousal emotions drive sharing: awe, anger, anxiety, amusement. Low-arousal emotions (contentment, sadness) don't.
4. **Public** — Content made for sharing, not private consumption.
5. **Practical Value** — Genuinely useful information people want to pass on to friends.
6. **Stories** — Humans are wired for narrative. Information in a story is retained 22x better than raw facts.

**Formats That Drive Shares**
• **Listicles** — Easy to consume, easy to share.
• **Before/After** — Transformation content is inherently compelling.
• **Surprising Statistics** — "Only 20% of marketers know this..."
• **Challenges and Trends** — Participation creates social currency.
• **Strong Takes** — Having a clear opinion invites responses.

**The Algorithm and Virality**
Social algorithms reward early engagement. If a post gets strong engagement in the first 30-60 minutes, the algorithm shows it to more people. This means: post when your audience is online, front-load your best content in the caption's first line.`,
        realExample:`**The ALS Ice Bucket Challenge**
Raised $115 million in 8 weeks using all 6 STEPPS: Social Currency (being nominated by someone cool), Triggers (summer, cold water, friends), Emotion (laughter + cause connection), Public (designed to be filmed and shared), Practical Value (raised awareness), Story (personal nomination narratives).

Zero advertising budget. Engineered virality.`,
        workplaceScenario:`You're running social media for a fintech startup. You create a Twitter thread: "I analyzed 50 startup pitch decks that raised $1M+. Here are the 7 things every single one had in common. (Thread 🧵)" This thread spreads because: Social Currency (sharing makes you look knowledgeable), Practical Value (genuinely useful for founders), and Story (each point is a mini case study). Gets 5,000 retweets. Cost: 2 hours to write.`,
        practicalTask:`Find three pieces of content that went viral recently. For each one, identify which of Jonah Berger's 6 STEPPS triggered the sharing. This analysis trains your eye for what makes content spread.`,
        keyTerms:[
          {term:'STEPPS Framework', definition:'Six psychological drivers of sharing: Social Currency, Triggers, Emotion, Public, Practical Value, Stories'},
          {term:'Social Currency', definition:'Content people share because it makes them look good, smart, or interesting'},
          {term:'Virality', definition:'When content spreads exponentially as each viewer shares it with their own audience'},
          {term:'Algorithm', definition:'The system platforms use to decide which content to show to which users based on engagement signals'},
          {term:'Engagement Rate', definition:'The percentage of an account\'s audience that actively interacts with content'},
        ],
        keyTakeaway:'Viral content is not random — it triggers specific psychological drivers (social currency, emotion, practical value, story) — design for those drivers intentionally.',
        youtubeTopics:['Why things go viral Jonah Berger','Contagious book key ideas','How to create viral content','ALS Ice Bucket Challenge marketing breakdown'],
        quiz:[
          {question:'According to Jonah Berger\'s research, which emotion is LEAST likely to drive sharing?',options:['Awe','Anger','Anxiety','Contentment'],correct:3,explanation:'Low-arousal emotions like contentment don\'t drive action. High-arousal emotions — awe, anger, anxiety, excitement — create the physiological state that makes people want to share.'},
          {question:'The ALS Ice Bucket Challenge succeeded primarily because:',options:['It had a large paid advertising budget','It was engineered to trigger multiple sharing drivers simultaneously','It only targeted young people','It offered cash prizes'],correct:1,explanation:'The challenge triggered STEPPS simultaneously: social currency (being nominated), public participation (designed to be filmed), and strong emotional connection to the cause.'},
        ]
      },
    ]
  },

  // ─── PHASE 7 ──────────────────────────────────────────────
  {
    id:7, title:'Creative Tools: Canva & CapCut', level:'Beginner', emoji:'🎬',
    description:'Create professional visuals and videos without a design background.',
    lessons:[
      {
        id:'7-1', title:'Canva for Marketers', time:12, xp:70,
        intro:'Professional-looking marketing materials used to require a graphic designer. Canva changed that. Knowing how to use Canva well is now a fundamental marketing skill.',
        explanation:`Canva is a drag-and-drop design tool that lets anyone create professional marketing materials without design training. Used by over 150 million people worldwide.

**What Marketers Create in Canva**
Social media posts, Stories, presentations, pitch decks, marketing flyers, email headers, YouTube thumbnails, blog header images, business cards, infographics, brand kits.

**Setting Up Your Brand Kit First**
Before designing anything, set up your Brand Kit:
1. Upload your logo (PNG with transparent background)
2. Set your brand colors (add hex codes)
3. Set your brand fonts (primary and secondary)
4. Add brand images

Now every template automatically uses your brand.

**The 5 Design Principles for Non-Designers**
1. **Hierarchy** — Make the most important element the biggest. Guide the eye.
2. **White Space** — Empty space is not wasted. It creates breathing room and premium feel.
3. **Alignment** — Everything should align to an invisible grid.
4. **Contrast** — Light text on dark, or dark text on light. Never confusing combinations.
5. **Consistency** — Same fonts, same colors, same style across all materials.

**Canva Pro Features Worth Knowing**
• Background Remover (instantly removes photo backgrounds)
• Magic Resize (resize any design to any format instantly)
• Brand Kit (brand colors and fonts auto-apply)
• Content Planner (schedule to social from Canva)
• AI Image Generator (create custom images from text prompts)

**Creating Templates for Efficiency**
Create 5 core template designs that match your brand. When you need content, you only change text and images — not the entire design. This is how professional marketing teams move fast.`,
        realExample:`**Hootsuite's Canva Workflow**
Hootsuite's social media team uses Canva templates to create 25+ social posts per week. Workflow: design a template system for each platform format. Content creators update text and images; the design stays consistent. Time per post: under 5 minutes. Consistent brand without a full-time designer.`,
        workplaceScenario:`You're the only marketing person at a startup. You need: 3 Instagram posts, 1 LinkedIn announcement, 1 email header, and 1 presentation slide deck this week. Without Canva: 10+ hours. With a properly set up Canva account and brand kit: 3 hours total. Knowing this tool is worth more than most marketing certificates in practical day-to-day work.`,
        practicalTask:`Create a free Canva account. Find a social media post template. Set your brand colors. Create one Instagram post for a product or service you care about. Use all 5 design principles. Screenshot the result. This is the kind of practical output a real marketing job requires from day one.`,
        keyTerms:[
          {term:'Canva', definition:'A web-based drag-and-drop design tool for creating professional visual content without design expertise'},
          {term:'Brand Kit', definition:'A saved set of brand assets in Canva — logo, colors, fonts — that auto-apply to templates'},
          {term:'Design Hierarchy', definition:'Arranging visual elements so the most important information is most prominent'},
          {term:'White Space', definition:'Empty space in a design that creates breathing room and a more premium, readable feel'},
          {term:'Magic Resize', definition:'Canva Pro feature that instantly resizes any design to any format while maintaining proportions'},
        ],
        keyTakeaway:'Set up your brand kit first, create 5 reusable templates, then all future content creation becomes fast and consistently on-brand.',
        youtubeTopics:['Canva tutorial for beginners 2024','Canva brand kit setup','Canva templates social media','Design principles for non-designers'],
        quiz:[
          {question:'What should a marketer set up first before creating any content in Canva?',options:['A paid subscription','A Brand Kit with logo, colors, and fonts','A social media account','A design portfolio'],correct:1,explanation:'Setting up a Brand Kit means all your future designs automatically use your brand colors and fonts. It\'s a one-time setup that saves hours of future work.'},
          {question:'Which design principle explains why "empty space" in a design is valuable?',options:['Hierarchy','White Space','Alignment','Contrast'],correct:1,explanation:'White space gives elements room to breathe, makes designs easier to read, and creates a premium feel. Beginners fill every inch; professionals use emptiness to communicate confidence.'},
        ]
      },
      {
        id:'7-2', title:'CapCut & Short-Form Video', time:12, xp:70,
        intro:'Short-form video is the highest-reach content format on the internet right now. CapCut is how millions of marketers produce it quickly, on mobile, for free.',
        explanation:`CapCut is a free video editing app (mobile and desktop) used by hundreds of millions of creators. It's the primary editing tool for TikTok, Instagram Reels, and YouTube Shorts creators.

**Why Short-Form Video Dominates**
• Average person watches 17 hours of video per week
• Short-form video gets 2.5x more engagement than long-form
• TikTok's algorithm gives organic reach even to accounts with 0 followers
• Reels and Shorts amplify reach beyond existing followers

**CapCut Core Features**
✂️ **Trim and Cut** — The basic building block. Remove silences, cut between shots.
📝 **Auto Captions** — CapCut transcribes speech and creates captions automatically. Essential: 85% of social video is watched without sound.
🎵 **Music Library** — Licensed music directly usable on social platforms.
✨ **Text Effects** — Animated text for hooks, key points, and CTAs.
🔍 **Smart Background Remove** — Removes backgrounds without a green screen.
🎬 **Templates** — Pre-built edits where you just replace clips and text.

**The 3-Second Hook Formula for Short Video**
The first 3 seconds determine if someone watches or swipes. Proven hooks:
• "I can't believe [X]"
• "The [profession] secret they never teach you"
• "You're doing [X] wrong. Here's why"
• Show the finished result first, then teach how
• Jump cut directly into action — no slow intros

**The ACCA Video Structure**
• **Attention** (0-3 sec): Hook that stops the scroll
• **Context** (3-10 sec): Who this is for and why it matters
• **Content** (10-50 sec): The actual value or story
• **Action** (last 5 sec): What to do next (follow, save, link in bio)`,
        realExample:`**Alex Hormozi's Short-Form Content System**
Alex Hormozi built a $100M+ business empire partly through short-form video. System: record long-form conversations and podcasts, then clip the 60-second "golden moments" and post as Reels/TikToks. Each clip has auto-captions, bold text emphasis on key points, and ends with a clear CTA. Posts 2-3 clips per day. Each "new" post takes 10 minutes to repurpose.`,
        workplaceScenario:`You need to create one TikTok per day for a product launch campaign. Workflow: film on your phone, import to CapCut, add auto captions, add 3 text highlights on key points, add background music at 15% volume, export at 1080p. Total time: 20 minutes per video. Professional output without expensive equipment.`,
        practicalTask:`Download CapCut (free, mobile or desktop). Record a 30-60 second video about something you know. Add auto-captions. Add one text effect. Add background music. Export and save. You've just created a complete short-form video. This skill is now required for virtually every junior marketing role.`,
        keyTerms:[
          {term:'CapCut', definition:'A free video editing app for creating short-form social media videos with professional effects'},
          {term:'Short-Form Video', definition:'Video content under 3 minutes, optimized for TikTok, Instagram Reels, and YouTube Shorts'},
          {term:'Auto Captions', definition:'Automatic speech-to-text transcription creating subtitles — critical since most social video is watched muted'},
          {term:'Hook', definition:'The first 3 seconds of a video that determines whether a viewer stays or swipes past'},
          {term:'Aspect Ratio', definition:'The proportional dimensions of video: 9:16 for vertical (TikTok/Reels), 16:9 for horizontal (YouTube)'},
        ],
        keyTakeaway:'Master the 3-second hook, always add captions, and use templates to speed up editing — consistency of output beats perfection of individual videos.',
        youtubeTopics:['CapCut tutorial for beginners','TikTok marketing strategy 2024','Short-form video hook formula','How to edit Reels on mobile'],
        quiz:[
          {question:'Why are auto-captions essential for social media videos?',options:['They improve Google search ranking','85% of social media video is watched without sound','They are required by platform terms','They make videos longer'],correct:1,explanation:'85% of social media video is watched with sound off — in offices, on public transport, in bed. Without captions, you lose most of your potential audience.'},
          {question:'What makes the first 3 seconds of a short-form video critical?',options:['That\'s when the algorithm measures engagement','It\'s the window where viewers decide to stay or swipe — losing them here loses them forever','The first 3 seconds get the most views','Captions can only appear in the first 3 seconds'],correct:1,explanation:'TikTok and Instagram Reels algorithms measure "scroll-stop rate" heavily. If viewers swipe within 3 seconds, the algorithm shows the video to fewer people. A strong hook literally determines your video\'s reach.'},
        ]
      },
    ]
  },

  // ─── PHASE 8 ──────────────────────────────────────────────
  {
    id:8, title:'SEO', level:'Intermediate', emoji:'🔍',
    description:'Get found on Google without paying for ads. Build traffic that compounds over time.',
    lessons:[
      {
        id:'8-1', title:'SEO Fundamentals', time:14, xp:85,
        intro:'SEO is the most powerful marketing channel most businesses underinvest in. A single well-ranked page can drive thousands of customers per month for years — for free.',
        explanation:`Search Engine Optimization (SEO) is the practice of optimizing your website to rank higher in search engine results for relevant searches — driving organic (free) traffic.

**How Google Decides Who Ranks**
Google's algorithm considers 200+ factors. The three most important:
1. **Relevance** — Does your page answer the search query better than alternatives?
2. **Authority** — Do other trusted websites link to your page? (Backlinks)
3. **User Experience** — Does the page load fast? Is it mobile-friendly? Do users stay or immediately leave?

**Keyword Research: The Foundation**
Before writing any content, know what people are actually searching for. Tools: Google Search Console (free), Ubersuggest (free tier), Ahrefs (paid).

Key concepts:
• **Search Volume** — How many people search this term monthly
• **Keyword Difficulty** — How hard is it to rank (0-100)
• **Search Intent** — What does the searcher actually want? (Informational, Commercial, Transactional, Navigational)

**On-Page SEO Checklist**
Every page should have:
✅ Target keyword in title tag (H1)
✅ Target keyword in meta description
✅ Target keyword naturally in first paragraph
✅ Descriptive alt text on all images
✅ Internal links to other relevant pages
✅ Fast loading speed (under 3 seconds)
✅ Mobile-responsive design

**The "10x Content" Principle**
Google wants to rank the best possible answer to every query. Your content should be 10x better than whatever currently ranks: more comprehensive, more accurate, more useful, better formatted.

**Technical SEO Basics**
• Site Speed (Google PageSpeed Insights — free)
• HTTPS (SSL certificate — the padlock in browser)
• Mobile-Friendly (Google's index is mobile-first)
• Sitemap (tells Google about all your pages)`,
        realExample:`**Backlinko's SEO Case Study**
Brian Dean built Backlinko from 0 to hundreds of thousands of monthly visitors by writing one post per month — but making each post the most comprehensive guide on the internet for that keyword. His post on "SEO Techniques" is 5,000+ words with 50+ specific tactics. It ranks #1 for multiple high-volume keywords and has held for years.

Volume didn't win. Depth won.`,
        workplaceScenario:`You're asked to improve organic traffic for an online cooking school. Keyword research reveals "how to learn cooking online" (8,100 searches/month, medium difficulty). You write a 2,500-word guide targeting this keyword. You optimize: title tag, meta description, headings, images, internal links. Submit to Google Search Console. Within 3-6 months: page ranks on page one and drives 500+ monthly visitors for free.`,
        practicalTask:`Go to answerthepublic.com for any topic you're interested in. Find 5 keywords with search volume above 500/month and relatively low competition. Write down the search intent for each (informational, commercial, transactional). This keyword list is what a real SEO strategy is built on.`,
        keyTerms:[
          {term:'SEO', definition:'The practice of optimizing website content and structure to rank higher in search engine results pages'},
          {term:'Keyword', definition:'A word or phrase that users type into search engines when looking for information'},
          {term:'Search Intent', definition:'The underlying goal of a searcher — informational, commercial, transactional, or navigational'},
          {term:'Backlinks', definition:'Links from other websites pointing to yours — a key signal of authority for Google'},
          {term:'On-Page SEO', definition:'Optimization of elements on your actual webpage: titles, headings, content, images, internal links'},
        ],
        keyTakeaway:'SEO compounds over time — a page you optimize today can drive free traffic for years, which is why starting early and focusing on depth over volume wins.',
        youtubeTopics:['SEO basics 2024','Keyword research for beginners','How Google ranks websites','On-page SEO tutorial'],
        quiz:[
          {question:'The three most important ranking factors for Google are:',options:['Budget, team size, and website age','Relevance, authority (backlinks), and user experience','Social media followers, ad spend, and domain name','Content length, post frequency, and image quality'],correct:1,explanation:'Google\'s algorithm weighs relevance (does your page best answer the query?), authority (do trusted sites link to you?), and user experience (does the page load fast, work on mobile, keep users engaged?).'},
          {question:'Search intent refers to:',options:['How many times a keyword is searched','The underlying goal of the searcher — what they actually want to accomplish','The length of the search query','Whether the search includes your brand name'],correct:1,explanation:'Matching search intent is critical. A page about "best running shoes" should be a comparison guide (commercial intent), not a history of running shoes. Mismatching intent = not ranking, even with perfect technical SEO.'},
          {question:'Why does Backlinko\'s strategy of one deep post per month beat ten shallow posts?',options:['Google rewards monthly posting schedules','Google aims to rank the best, most comprehensive answer — depth beats volume','Monthly posts get more backlinks automatically','Google penalizes websites that post too often'],correct:1,explanation:'Google\'s goal is to show searchers the best possible answer. A 5,000-word definitive guide consistently outranks multiple thin articles. For SEO, make the best thing on the internet for each keyword you target.'},
        ]
      },
      {
        id:'8-2', title:'Link Building & Local SEO', time:12, xp:80,
        intro:'Getting backlinks is the hardest part of SEO — and the most rewarding. Understanding link building and local SEO unlocks two growth channels most competitors ignore.',
        explanation:`**Link Building: Why Backlinks Are Critical**
Backlinks are the internet's version of a vote of confidence. When a high-authority website links to yours, it signals to Google: "This resource is trustworthy." Quality matters far more than quantity. One link from a top news site is worth more than 100 links from low-quality directories.

**Link Building Strategies That Work**
🏆 **Create Link-Worthy Content (Link Bait)**
• Original research and statistics (journalists need sources)
• Comprehensive "ultimate guides"
• Free tools and calculators
• Unique data visualizations and infographics

📧 **Email Outreach**
Find websites that have linked to similar content and pitch your better version:
1. Search for existing articles on your topic
2. Find who linked to them (using Ahrefs or Moz)
3. Email the linking site: "I made a more comprehensive version — worth linking to?"

🤝 **Guest Posting** — Write articles for other websites. You provide value; they provide a backlink.

**Local SEO: Dominating Google Maps**
For businesses with a physical location, Local SEO is often more valuable than traditional SEO.

**Google Business Profile (Non-Negotiable)**
Fully complete your Google Business Profile:
• Business name, address, phone, website
• Business hours (including holidays)
• Photos (inside, outside, products, team)
• Services or menu items
• Regular Google Posts (weekly updates)
• Respond to EVERY review

**The Power of Reviews**
Reviews affect:
• Local search ranking (more reviews = higher rank)
• Click-through rate (people choose highest-rated option)
• Conversion rate (97% of people read reviews before buying)

Tactic: After each positive customer interaction, send a direct link to your Google review page. Ask personally. Conversion rate is 10x higher than a generic "please review us."`,
        realExample:`**Ahrefs' Link Bait Strategy**
Ahrefs publishes original research articles with data only they have access to: "We studied X million websites and found..." These get linked to by thousands of journalists and bloggers who need to cite statistics.

Their free SEO tools (backlink checker, keyword generator) also generate thousands of links from bloggers recommending free tools. Result: one of the highest-authority domains in marketing.`,
        workplaceScenario:`You run marketing for a local dental practice. Local SEO plan: Fully complete Google Business Profile. Ask every happy patient via text to leave a review (include direct review link). Respond to all existing reviews within 24 hours. Publish one GBP post per week. Add 30 photos. Within 3 months: Google Maps ranking moves from page 2 to top 3 for "dentist [city name]." New patients per month: +40%.`,
        practicalTask:`If you know a local business: audit their Google Business Profile. Is it 100% complete? How many reviews? When did they last post? Compare to their top two competitors. Identify the 3 biggest gaps. This audit is something marketing consultants charge $300-500 for.`,
        keyTerms:[
          {term:'Backlinks', definition:'Links from external websites pointing to yours — the primary off-page authority signal for Google'},
          {term:'Link Building', definition:'The practice of acquiring backlinks from other websites to improve search authority'},
          {term:'Link Bait', definition:'Content designed specifically to attract natural backlinks — original research, tools, or comprehensive guides'},
          {term:'Google Business Profile', definition:'Google\'s free tool for managing how a local business appears in Google Search and Maps'},
          {term:'Local SEO', definition:'SEO strategies specifically for businesses targeting customers in a specific geographic area'},
        ],
        keyTakeaway:'One great piece of original research can earn more backlinks than a hundred average blog posts — invest in link-worthy content, then ask strategically for links.',
        youtubeTopics:['Link building strategies for beginners','Google Business Profile optimization','Local SEO for small businesses','How to get backlinks without cold email'],
        quiz:[
          {question:'Why does one link from a major news site outweigh 100 links from low-quality sites?',options:['News sites pay Google for better link value','Link authority is determined by the linking site\'s own authority and trustworthiness','News sites index faster','Low-quality sites hurt rankings'],correct:1,explanation:'Google\'s PageRank algorithm passes authority proportionally. A link from a high-authority domain (BBC, NYT, Forbes) passes significantly more ranking power than links from spammy directories.'},
          {question:'What is the most effective way to get more Google reviews for a local business?',options:['Offering discounts for reviews','Purchasing reviews online','Asking personally after positive interactions and providing a direct review link','Adding a generic review button to the website'],correct:2,explanation:'Personal ask + direct link is the highest-converting approach. It leverages the customer\'s goodwill at the moment they\'re most satisfied. Generic website widgets get nearly zero conversions.'},
        ]
      },
      {
        id:'8-3', title:'Technical SEO & Content Optimization', time:12, xp:80,
        intro:'Technical SEO is the foundation that lets your great content actually rank. Without it, you\'re building on sand — even perfect content won\'t perform on a technically broken site.',
        explanation:`Technical SEO refers to optimizing the technical aspects of your website so search engines can crawl, index, and rank it effectively.

**Core Technical SEO Elements**

⚡ **Site Speed**
Google has used page speed as a ranking factor since 2018. More importantly, a 1-second delay in page load time reduces conversions by 7%.

How to check: Google PageSpeed Insights (free). Common fixes:
• Compress images (use WebP format)
• Enable browser caching
• Minify CSS and JavaScript
• Use a CDN (Content Delivery Network)
• Choose fast web hosting

📱 **Mobile-First Indexing**
Google primarily uses the mobile version of your site for indexing and ranking. If your site isn't mobile-friendly, you're penalized regardless of how good your desktop experience is.

Test: Google's Mobile-Friendly Test tool (free).

🔒 **HTTPS**
Sites without SSL certificates (no padlock in browser) are marked as "Not Secure" by Chrome and penalized in Google rankings. Most hosting providers offer free SSL via Let's Encrypt.

🗺️ **XML Sitemap**
A file that lists all your important URLs and tells Google to crawl them. Generate with Yoast SEO (WordPress) or xml-sitemaps.com. Submit via Google Search Console.

🤖 **Robots.txt**
A file telling search engine crawlers which pages to index and which to skip. Incorrectly configured robots.txt can accidentally block Google from indexing your entire site.

**Content Optimization for Existing Pages**
Improving existing content is often faster than creating new content. For pages on page 2-3 of Google:
1. Add more comprehensive coverage of the topic
2. Update with current data and examples
3. Improve internal linking
4. Add structured data markup
5. Improve meta title and description to increase CTR

**Core Web Vitals**
Google's user experience metrics that affect rankings:
• **LCP (Largest Contentful Paint)** — How fast does the main content load? Goal: under 2.5 seconds
• **FID (First Input Delay)** — How fast does the page respond to clicks? Goal: under 100ms
• **CLS (Cumulative Layout Shift)** — How much does the page content jump around while loading? Goal: under 0.1`,
        realExample:`**Asos's Technical SEO Recovery**
Fashion giant Asos accidentally blocked Google from indexing their site with a robots.txt error. They lost 75% of their organic traffic overnight before discovering the issue. Recovery took months.

Lesson: Technical SEO mistakes have catastrophic consequences. Regular audits using free tools like Screaming Frog or Google Search Console can catch these issues before they become emergencies.`,
        workplaceScenario:`You inherit a client website with 2,000 pages but only 500 ranking in Google. Using Screaming Frog (free for under 500 URLs): you find 200 broken internal links, 50 pages with duplicate meta titles, and 30 pages blocked in robots.txt by mistake. Fixing these technical issues — without creating a single new piece of content — increases indexed pages by 40% and organic traffic by 25% within 90 days.`,
        practicalTask:`Run a free technical SEO audit on any website you own or manage. Use Google PageSpeed Insights (free) to check load speed. Use Google's Mobile-Friendly Test to check mobile optimization. Use Google Search Console to check for crawl errors. Write down the top 3 issues you find. This audit identifies quick wins that most site owners never address.`,
        keyTerms:[
          {term:'Technical SEO', definition:'Optimizing the technical aspects of a website so search engines can crawl, index, and rank it effectively'},
          {term:'Core Web Vitals', definition:'Google\'s user experience metrics: LCP (load speed), FID (interactivity), CLS (visual stability)'},
          {term:'XML Sitemap', definition:'A file listing all important URLs on a website, submitted to search engines to ensure complete indexing'},
          {term:'Robots.txt', definition:'A file telling search engine crawlers which pages to index and which to skip'},
          {term:'Mobile-First Indexing', definition:'Google\'s approach of primarily using the mobile version of a site for indexing and ranking decisions'},
        ],
        keyTakeaway:'Fix technical SEO issues before creating new content — a technically sound site where all content gets indexed outperforms a technically broken site with great content.',
        youtubeTopics:['Technical SEO checklist 2024','Google PageSpeed Insights tutorial','Core Web Vitals explained','How to fix crawl errors in Google Search Console'],
        quiz:[
          {question:'What is the most dangerous technical SEO mistake a website can make?',options:['Having a slow site speed','Accidentally blocking Google from indexing the site via robots.txt','Not having a sitemap','Having duplicate content'],correct:1,explanation:'An incorrect robots.txt "Disallow: /" blocks Google from crawling the entire site. The site can disappear from search results overnight. This is one of the most damaging mistakes a website can make — and it\'s a single line of code.'},
          {question:'Why did Google introduce Core Web Vitals as ranking factors?',options:['To reward websites that spend on Google Ads','To prioritize user experience metrics that predict whether visitors will stay and engage','To penalize slow servers','To reward mobile app development'],correct:1,explanation:'Core Web Vitals measure the actual user experience: how fast content loads, how quickly the page responds to interaction, and how stable the layout is. Google uses these signals to rank pages that provide genuinely good experiences.'},
        ]
      },
    ]
  },
];
