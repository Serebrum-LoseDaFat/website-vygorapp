/**
 * Content for the creator program page at /creators.
 *
 * Audience note: this page is NOT for the consumer the homepage is written for.
 * It is read by influencers and partners deciding whether to work with Vygor and
 * what they are allowed to say. That is why it lives on its own route rather
 * than as a homepage section — dropping two thousand words of compliance rules
 * and segment playbooks into a conversion page would bury the download.
 *
 * PRODUCT FACTS: prices, platform support and what each tool does must stay in
 * step with `modules` and `pricing` in site.ts. If a fact changes there, change
 * it here too.
 *
 * CLAIMS: everything below either describes the product or states a rule the
 * team has set. Nothing here asserts an outcome, and the prohibited list exists
 * precisely to stop creators from asserting one.
 */

/**
 * Hero. The headline is the one the team wrote for creators — it frames the six
 * AI tools as the roles they stand in for, which is the angle a creator can
 * actually say on camera.
 *
 * `accent` must appear verbatim inside `title`; the page renders it in the brand
 * gradient, the same treatment the homepage hero uses.
 */
export const creatorsIntro = {
  kicker: "Creator program",
  title: "Your dietitian, trainer and coach — without the appointments.",
  accent: "without the appointments.",
  lead:
    "Vygor is a weight management super app: six tools working from the same plan, and the AI Macro Tracker and Contests are free to use. Partner with us and get the angles, the rules and the code you need to make content that actually converts. Start with a paid trial, then earn $900 a month as a long-term partner.",
  price: "Free to download. Premium is $79.99 a year.",
  /** Shown under the Apply button. */
  applyHint: "Include your TikTok handle and a link to one or two of your best talking-head videos.",
  /** Pre-filled body of the application email (carried into Gmail, Outlook and the mail app). */
  applyBody: "TikTok handle:\nLink to your best talking-head video(s):\nAnything else we should know:\n",
};

/**
 * What a creator gets in return: how the program runs and what it pays.
 *
 * These are the terms the team agreed in November 2026. If any figure changes
 * (fee per video, commission, payout timing), change it here; the page has no
 * other copy of them. The commission is 10% of Premium's first $79.99 payment,
 * so keep it in step with the price in site.ts.
 */
export const creatorBenefits = {
  kicker: "What you get",
  title: "How it works and what you earn.",
  lead: "We're looking for long-term partners. Every partnership starts with a short paid trial, so we both know it's a fit before the monthly role.",
  items: [
    {
      title: "Phase 1, paid trial: $100",
      body: "10 videos at $10 each, posted on your own TikTok over about 2 weeks. You keep the pay even if it's not a fit.",
    },
    {
      title: "Phase 2, monthly partner: $900 a month",
      body:
        "If the trial goes well: 30 videos a month at $30 each, posted on a TikTok or Instagram account dedicated to Vygor. We set the account up and send you the login. The account stays with Vygor. Posting on your own account as well is optional.",
    },
    {
      title: "10% commission: $7.19 per subscriber",
      body:
        "Your followers get 10% off Premium with your code, so their first year costs $71.99 instead of $79.99. You earn 10% of that, $7.19 per subscriber. Vygor has a 1-week free trial, so a subscriber counts once they stay past the trial and their first payment clears. Paid monthly, once per subscriber. Refunded or cancelled subscriptions don't count.",
    },
    {
      title: "Free Vygor Premium",
      body:
        "Premium free for as long as you work with us (worth $79.99 a year). Use it day to day, get to know every feature, and talk about the app from real experience.",
    },
  ],
  /** Optional fifth card. Leave null unless a new term is agreed. */
  commercial: null as { title: string; body: string } | null,
  /** Who should apply. Rendered as a checklist under the four cards. */
  fit: {
    title: "You're a fit if you",
    items: [
      "Talk naturally to camera, like you're FaceTiming a friend",
      "Have at least one talking-head video with 1,000+ views",
      "Make food, fitness, meal prep, wellness or busy-parent content",
      "Have an iPhone and live in the US (our audience is US-based)",
    ],
  },
};

/**
 * What a creator is actually promoting. Deliberately short: the full product
 * story is on the homepage, and this page links there rather than restating it.
 */
export const creatorProduct = {
  title: "Know what you are promoting.",
  lead:
    "Vygor is a weight management super app — six tools working from the same plan. The AI Macro Tracker and Contests are free, so your audience can try Vygor without paying. There is a 1-week free trial, then Premium at $79.99 a year.",
  /**
   * Three of these use their own source screenshot rather than the one the
   * homepage uses. Those screens bury the part that explains the tool below a
   * chart or a calendar, and sliding the phone up inside the card window to
   * reach it cut off the top of the device and left those three looking
   * misaligned beside the rest. The supplied sources put the relevant content
   * at the top instead, so every card frames its phone identically.
   *
   * `screen` is a slug from the generated asset manifest — each card previews
   * the tool it describes rather than an icon. `tagline` is what shows closed;
   * `body` only appears once the card is opened, so the grid stays scannable
   * instead of presenting six paragraphs at once.
   */
  tools: [
    {
      name: "AI Dietitian",
      tagline: "Hyper-personalized meal plans",
      screen: "creator-dietitian",
      body: "Meal plans generated for the member's own goals, with calories and macros worked out per meal. They adapt as weight, activity and preferences change, so the plan is never the same one they started with.",
    },
    {
      name: "AI Recipes",
      tagline: "Built around their macros and taste",
      screen: "recipes",
      body: "Recipes generated to fit their targets and what they actually like to eat, each with ingredients, step-by-step instructions and a nutrition breakdown. There is a video library in the app for anyone who would rather watch.",
    },
    {
      name: "AI Macro Tracker",
      tagline: "Free: log a meal from a photo",
      screen: "tracker",
      body: "Photograph the plate, scan a barcode, pick from the gallery or type it. Vygor returns the calories, carbs, protein and fat and files it against the day. This is the feature that demos best on camera.",
    },
    {
      name: "AI Trainer",
      tagline: "Workouts that progress session to session",
      screen: "exercise-plan",
      body: "Routines built around fitness level and the equipment actually available, with a warm-up, a main set and a cool-down. The session changes as they get stronger rather than repeating the same block.",
    },
    {
      name: "Contests",
      tagline: "Free: challenges they can run with followers",
      screen: "creator-contests",
      body: "Weight or step competitions with friends, family or an audience — a shared start, a target and a countdown. The most useful feature for a creator, because it turns a post into something their followers join.",
    },
    {
      name: "Analytics",
      tagline: "Trends they can actually read",
      screen: "creator-analytics",
      body: "Weight, BMI and body-fat trends across days, weeks and months, with a weekly read-back of the numbers so a plateau is distinguishable from one bad week.",
    },
  ],
} as const;

/**
 * Content guide: the section that groups Best practices, Segments, Video guide
 * and Compliance. Best practices, Segments and Compliance are evergreen: keep
 * campaigns out of them. Campaign-specific ideas live in creatorVideoGuide
 * (a guide's "campaign" tag); clear or change it when the campaign ends.
 */
export const creatorContentGuide = {
  "kicker": "Content guide",
  "title": "Everything you need to make the video.",
  "lead": "Start with the best practices, find your niche, watch the how-to and pick a video idea, then check the compliance rules before you post."
} as const;

/** Best practices: the guide's "Start here" tab. Replaced the old 8 craft rules. */
export const creatorBestPractices = {
  "kicker": "Best practices",
  "title": "Start here.",
  "lead": "What every Vygor video needs, whatever the topic and whenever you post. Read this once, then find your niche in Segments and pick an idea in the Video guide.",
  "glanceTitle": "The brief at a glance",
  "glance": [
    {
      "label": "The goal",
      "value": "Installs. Every video should make viewers want to download Vygor and start the free trial."
    },
    {
      "label": "Who’s watching",
      "value": "Adults, mostly women 35+: busy parents and anyone trying to lose weight, eat better or build healthier habits without paying for a dietitian or trainer."
    },
    {
      "label": "Who we work with",
      "value": "Creators whose niche matches ours (see Segments below) and who are natural at talking-to-camera videos."
    },
    {
      "label": "What to show",
      "value": "Any part of Vygor: the free AI Macro Tracker and Contests, or Premium’s AI Dietitian, AI Recipes and AI Trainer. Ideas are in the Video guide."
    },
    {
      "label": "Length",
      "value": "15–30 seconds, vertical 9:16. You talking to camera, plus a screen recording of the app."
    },
    {
      "label": "Call to action",
      "value": "Download Vygor on the App Store, start the 1-week free trial and use your offer code."
    }
  ],
  "beatsTitle": "Every video follows five beats in 15–30 seconds",
  "beats": [
    {
      "name": "Hook",
      "time": "0–2s",
      "what": "Stop the scroll: a bold line or a question your viewer relates to"
    },
    {
      "name": "Problem",
      "time": "2–5s",
      "what": "The everyday struggle Vygor solves"
    },
    {
      "name": "Demo",
      "time": "5–15s",
      "what": "Show the real Vygor app doing it"
    },
    {
      "name": "Result",
      "time": "15–20s",
      "what": "What you got: the plan, the macros, the answer"
    },
    {
      "name": "Payoff + CTA",
      "time": "20–30s",
      "what": "How it feels, then App Store, free trial and your code"
    }
  ],
  "beatsNote": "The demo is the heart of it: viewers should see the real app for at least 2–3 seconds.",
  "mustHavesTitle": "Must-haves in every video",
  "mustHavesLead": "Every video needs all six. We check these before approving a post.",
  "mustHaves": [
    {
      "title": "Caption tags",
      "body": "Add #vygorapp #ad and tag us @vygor.app (with the dot)",
      "link": null
    },
    {
      "title": "Say “Vygor” out loud",
      "body": "Say “Vygor” or “Vygor AI” at least once. It’s pronounced exactly like the word “vigor” (VIG-er), not “WHY-gor”.",
      "link": {
        "label": "Hear it here",
        "href": "https://www.google.com/search?q=how+to+pronounce+vigor"
      }
    },
    {
      "title": "Free trial or App Store",
      "body": "Mention “free trial” or “App Store” near the end",
      "link": null
    },
    {
      "title": "Your offer code",
      "body": "Say your offer code or show it on screen, and add it to the caption. Always use the code we give you.",
      "link": null
    },
    {
      "title": "Show the app",
      "body": "Keep the Vygor app on screen for at least 2–3 seconds",
      "link": null
    },
    {
      "title": "No weight-loss numbers",
      "body": "No “I lost X lbs” or similar claims. Talking about your goals is totally fine",
      "link": null
    }
  ],
  "captionTitle": "Caption and pinned comment",
  "captionLead": "Copy these, then swap in your own words and the code we give you.",
  "caption": "[Your hook line] 👀\nI’ve been using @vygor.app to [what it does for you]. Free trial on the App Store, code [YOUR CODE] 📌\n[A question for your viewers] 👇\n#vygorapp #ad #[your niche] #[your topic]",
  "pinned": "Download Vygor free on the App Store → link in bio. Use code [YOUR CODE] for 10% off Premium.",
  "captionNotes": [
    {
      "strong": "Link in bio:",
      "rest": "use the App Store link we send you. It carries your name so we can count the installs you drive."
    },
    {
      "strong": "What the code gives:",
      "rest": "10% off Vygor AI Premium yearly ($71.99 instead of $79.99 for the first year, after the free week). New subscribers only."
    }
  ],
  "filmingTitle": "Filming tips",
  "filming": [
    {
      "strong": "Film you and your screen.",
      "rest": "Face shots for the hook, problem and payoff; a screen recording for the demo."
    },
    {
      "strong": "Turn off HDR before recording",
      "rest": "(Settings → Camera). HDR screen recordings look dark and grey once posted."
    },
    {
      "strong": "Do Not Disturb on,",
      "rest": "so no notifications show up."
    },
    {
      "strong": "Cut the waiting.",
      "rest": "Trim loading screens; every tap should move the story forward."
    },
    {
      "strong": "Text in the middle of the frame,",
      "rest": "clear of TikTok’s buttons and caption area."
    },
    {
      "strong": "Real reactions,",
      "rest": "natural light, eye level."
    }
  ],
  "dos": [
    "Talk about building healthy habits",
    "“About 1 lb a week” (what the app shows)",
    "Show the real app and how you actually use it",
    "Share your own goals and routine",
    "Turn on TikTok’s Branded content toggle"
  ],
  "donts": [
    "“Lose 10 lb fast” or “in 30 days”",
    "“I lost X lbs” or any results claim",
    "Before-and-after photos or body comparisons",
    "“No effort needed” or guarantees",
    "Medical advice"
  ]
} as const;

/**
 * Video guide: one block per idea, each with its YouTube how-to video, video
 * ideas and a sample script. Links: /creators#smart-goals, /creators#macro-tracker.
 */
export const creatorVideoGuide = {
  "kicker": "Video guide",
  "title": "Watch the how-to, then pick an idea.",
  "lead": "Two parts: short how-to videos that show each feature tap by tap, then video ideas and sample scripts to make your own. More features (AI Recipes, AI Dietitian and more) will be added here.",
  "guides": [
    {
      "id": "smart-goals",
      "name": "SMART Goals",
      "intro": "Show how you turned a resolution into a SMART goal with a goal date and monthly milestones in Vygor.",
      "video": {
        "youtubeId": "U5crX0_iT1A",
        "url": "https://youtu.be/U5crX0_iT1A",
        "title": "How to Set Your 2027 SMART Goal in Vygor AI (Step by Step)",
        "heading": "How to set your goal",
        "note": "This 37-second video shows every tap, from opening the app to your first milestone. Watch it once before you record."
      },
      "path": {
        "strong": "The path in one line:",
        "rest": "Home → Goals & Progress → Goals tab → Set goal weight → current and goal weight → activity level → macro style → Continue → Save my Metabolic Baseline."
      },
      "ways": null,
      "ideasLead": "Pick the one that fits your channel and say it in your own words. Every idea keeps the same five beats.",
      "ideas": [
        {
          "name": "Same resolution, every year",
          "hook": "“Why does my resolution fail every single year?”",
          "show": "Last year’s note crumpled, then your goal set in Vygor and your next milestone",
          "bestFor": "Wellness and lifestyle creators"
        },
        {
          "name": "Resolution vs. plan",
          "hook": "“This is a wish. This is a plan.”",
          "show": "Split screen: a sticky note saying “get healthy” next to your Vygor plan with a goal date and milestone",
          "bestFor": "Habit and self-improvement creators"
        },
        {
          "name": "Set it with me in 60 seconds",
          "hook": "“Setting my 2027 goal, start to finish”",
          "show": "A sped-up screen recording of the whole setup, talking over it",
          "bestFor": "Tech, data and quantified-self creators"
        },
        {
          "name": "Busy-mom January reset",
          "hook": "“No time for a big resolution? Same.”",
          "show": "Setting your goal during nap time or school pickup; picking your activity level honestly",
          "bestFor": "Busy parents"
        },
        {
          "name": "Meal prep + milestone",
          "hook": "“Sunday prep for my first 2027 milestone”",
          "show": "Your Sunday prep, then the Daily Snapshot with your next milestone",
          "bestFor": "Meal-prep creators"
        },
        {
          "name": "Week 1 check-in (follow-up)",
          "hook": "“One week into my 2027 goal”",
          "show": "Your Daily Snapshot and milestone ring after a week of tracking",
          "bestFor": "Anyone posting a part 2"
        }
      ],
      "script": {
        "lead": "The “Same resolution, every year” idea, beat by beat. About 18 seconds.",
        "rows": [
          {
            "beat": "Hook",
            "time": "0–2s",
            "see": "You, facing the camera, overwhelmed",
            "text": "Why your resolution fails every year",
            "say": "“Why does my resolution fail every single year?”"
          },
          {
            "beat": "Problem",
            "time": "2–4s",
            "see": "You crumple a “2027 resolution” sticky note",
            "text": "It’s not willpower. The goal’s too big.",
            "say": "“It’s not willpower. The goal is just too big.”"
          },
          {
            "beat": "Demo",
            "time": "4–11s",
            "see": "Screen recording: setting your goal in Vygor",
            "text": "Pick a number · track it · a real date",
            "say": "“So I made it SMART in Vygor AI…”"
          },
          {
            "beat": "Result",
            "time": "11–14s",
            "see": "Your plan and next milestone, held still",
            "text": "One small goal a month",
            "say": "“…and it breaks it into one small goal a month.”"
          },
          {
            "beat": "Payoff + CTA",
            "time": "14–20s",
            "see": "You, smiling, phone in hand",
            "text": "Vygor on the App Store · code [YOUR CODE]",
            "say": "“Finally a goal I can actually hit. Vygor’s free to try on the App Store, use code [YOUR CODE].”"
          }
        ],
        "note": ""
      },
      "campaign": "Running now: New Year campaign, late December to mid-January"
    },
    {
      "id": "macro-tracker",
      "name": "Macro Tracker",
      "intro": "Show how fast it is to log a real meal and see the calories, protein, carbs and fat. The AI Macro Tracker is free, so viewers can try it straight away.",
      "video": {
        "youtubeId": "inNE0tlL0KU",
        "url": "https://www.youtube.com/watch?v=inNE0tlL0KU",
        "title": "How to Log a Meal in Vygor AI: 4 Easy Ways (Step by Step)",
        "heading": "Four ways to log a meal",
        "note": "This 45-second video shows all four ways to log a meal, and what you get back from each. Watch it once before you record."
      },
      "path": {
        "strong": "Where it is:",
        "rest": "Home → scroll to the Macro Tracker card. Pick the way that suits the meal."
      },
      "ways": {
        "title": "Four ways to log a meal",
        "rows": [
          {
            "way": "1. Photo (Scan with Camera or Upload)",
            "when": "You can clearly see each ingredient",
            "film": "Salmon bowl, salad, eggs and toast, fruit plate",
            "tip": "Shoot from above in good light, whole plate in frame; check portions before saving"
          },
          {
            "way": "2. Describe it (type or tap the mic)",
            "when": "Ingredients are mixed, hidden or homemade",
            "film": "Curry and rice, soup, smoothie, sandwich, restaurant meal",
            "tip": "Say how much and how it was cooked, e.g. “1 cup chicken curry, ½ cup rice, 1 naan”"
          },
          {
            "way": "3. Barcode",
            "when": "Packaged food with a label",
            "film": "Protein bar, yogurt cup, cereal, frozen meal",
            "tip": "After the scan, set how much you ate, e.g. half the bag"
          },
          {
            "way": "4. Recent & Favorites",
            "when": "You’ve logged it before",
            "film": "Your usual breakfast or coffee",
            "tip": "Star a meal once, then log it every morning in one tap"
          }
        ],
        "rule": "Quick rule: see what’s on the plate → Photo. Mixed or hidden → Describe it. In a package → Barcode. Logged it before → Recent / Favorites."
      },
      "ideasLead": "Pick the one that fits your channel and say it in your own words. Every idea keeps the same five beats.",
      "ideas": [
        {
          "name": "Guess the protein",
          "hook": "“Guess the protein in this plate 👇”",
          "show": "Your plate, a pause for guesses, then a photo scan reveals the numbers",
          "bestFor": "Food and recipe creators"
        },
        {
          "name": "One day, four ways to log",
          "hook": "“I logged a whole day without typing a single number”",
          "show": "Breakfast from Favorites, lunch by photo, a homemade dinner by voice, a snack by barcode",
          "bestFor": "What-I-eat-in-a-day creators"
        },
        {
          "name": "Homemade dinner, logged by voice",
          "hook": "“How do you log a curry? Just say it.”",
          "show": "Tap the mic, say what’s on the plate and how it was cooked, see the breakdown",
          "bestFor": "Home cooks, family dinner creators"
        },
        {
          "name": "Grocery haul, scanned",
          "hook": "“Scanning my grocery haul as I unpack”",
          "show": "Barcode scans as items come out of the bag",
          "bestFor": "Grocery haul and budget creators"
        },
        {
          "name": "Meal prep, logged once",
          "hook": "“Prep once, log all week in one tap”",
          "show": "Batch-cooked meals logged and starred, then logged again from Favorites on a weekday",
          "bestFor": "Meal-prep creators"
        },
        {
          "name": "Restaurant check",
          "hook": "“What’s actually in my restaurant order?”",
          "show": "Describe or photograph the meal at the table, then the macros",
          "bestFor": "Lifestyle and foodie creators"
        }
      ],
      "script": {
        "lead": "The “Guess the protein” idea, beat by beat. About 15 seconds.",
        "rows": [
          {
            "beat": "Hook",
            "time": "0–2s",
            "see": "Your plate from above, finished and good-looking",
            "text": "Guess the protein 👇",
            "say": "“Guess how much protein is on this plate.”"
          },
          {
            "beat": "Problem",
            "time": "2–4s",
            "see": "You shrug at the plate",
            "text": "Eyeballing portions? Most of us guess wrong.",
            "say": "“I always used to just guess.”"
          },
          {
            "beat": "Demo",
            "time": "4–9s",
            "see": "Screen recording: Scan with Camera → the meal card fills in",
            "text": "Photo → macros in seconds",
            "say": "“Now I snap it in Vygor AI…”"
          },
          {
            "beat": "Result",
            "time": "9–12s",
            "see": "The macro breakdown, held still",
            "text": "Protein: [your number] g (AI estimate)",
            "say": "“…and there it is. Did you guess right?”"
          },
          {
            "beat": "Payoff + CTA",
            "time": "12–15s",
            "see": "You, happy, phone in hand",
            "text": "Free macro tracker on the App Store · code [YOUR CODE]",
            "say": "“The macro tracker is free on the App Store. Code [YOUR CODE] gets you 10% off Premium.”"
          }
        ],
        "note": "The app shows an AI estimate. Say “about” or show “AI estimate” on screen, and adjust the portion if the photo read it slightly off."
      },
      "campaign": null
    }
  ],
  "howTo": {
    "id": "how-to",
    "title": "How-to videos",
    "lead": "Watch the one for your feature before you record, so you know every tap."
  },
  "ideasPart": {
    "id": "video-ideas",
    "title": "Video ideas",
    "lead": "Pick the idea that fits your channel and say it in your own words. Every idea keeps the same five beats from Best practices.",
    "creative": {
      "title": "✨ These are just ideas to get you started",
      "body": "They came off the top of our heads. You know your audience best, so be as creative as you like and make it your own: your style, your niche, your experience. The only things we ask are the six must-haves in Best practices and the do / don’t list. Everything else is up to you."
    }
  }
} as const;

/**
 * Non-negotiable. Placed before the segment playbooks on purpose: a creator who
 * reads only the angles for their own niche has still passed these rules first.
 */
export const creatorCompliance = {
  title: "Compliance applies to every post.",
  lead:
    "Vygor is a wellness app, not a medical product and not a medical device. It does not diagnose, treat or manage any condition, and no post may suggest otherwise.",
  approval:
    "During the trial, every post is reviewed before it goes live. Send your draft caption, your video or script, and your offer code, and expect a reply within two working days. Your videos may be reposted on Vygor's channels and boosted as ads.",
  required: [
    "#ad and #vygorapp on every post",
    "A real person on camera: no AI avatars or AI voices",
    "During the trial: written approval on the video and caption before publishing",
    "The offer code and tracking link we give you, in every post",
    "An honest, first-person account of using the app",
  ],
  prohibited: [
    "Specific weight loss claims, such as a number of pounds or a dress size",
    "Medical claims of any kind, such as treating PCOS or balancing hormones",
    "Before-and-after body transformation imagery",
    "The words cure, reverse or heal, and any claim of clinical proof",
    "Using another creator's promo code or tracking link",
  ],
} as const;

/**
 * Per-niche playbooks: the angle, hooks with a chance of working, formats that
 * suit the niche, and the do and do-not pair specific to it. These sit on top
 * of the global compliance rules and never override them.
 */
export const creatorSegments = [
  {
    id: "weight-loss",
    name: "Weight loss",
    summary:
      "Vygor is the whole system rather than one more tracker: a dietitian that builds the plan, a tracker that logs a meal from a photo, workouts, and contests that keep people going past the point most give up.",
    hooks: [
      "I stopped counting calories and did this instead.",
      "I have lost and regained the same ten pounds for years. Here is what finally changed.",
      "Thirty days in — here is what the data actually showed me.",
      "I challenged my friends to a weight contest. This is how it went.",
    ],
    formats: [
      "Habit-versus-habit comparison, never body imagery",
      "A week of check-ins",
      "A thirty, sixty or ninety day reflection",
      "A follower contest and its result",
    ],
    dos: [
      "Talk about habits and consistency",
      "Share your own experience of the app",
      "Show the contest feature",
    ],
    donts: [
      "Promise a number of pounds or a guaranteed result",
      "Post before-and-after body photos",
      "Say Vygor makes you lose weight — it is tools plus consistency",
    ],
  },
  {
    id: "nutrition",
    name: "Diet and nutrition",
    summary:
      "The strongest angle for nutrition creators: a dietitian that generates a plan with macros per meal, recipes built around taste and targets, and a tracker that reads a photo, a barcode or a line of text.",
    hooks: [
      "An AI built my meal plan around my actual goals. Here is what it gave me.",
      "I photographed my lunch and it got the macros right.",
      "One app replaced my food log and my meal-planning spreadsheet.",
      "I asked for a week of recipes that hit my macros. This is what I ate.",
    ],
    formats: [
      "Walkthrough of a plan being generated",
      "Photo-log demo with the macros appearing",
      "A week of eating powered by AI Recipes",
      "What a plan like this would otherwise cost",
    ],
    dos: [
      "Show the Dietitian and Recipes working",
      "Demonstrate photo and barcode logging",
      "Frame it as nutrition and habits together",
    ],
    donts: [
      "Position it as a replacement for a registered dietitian",
      "Say it fixes disordered eating",
      "Make condition-specific claims such as insulin resistance",
    ],
  },
  {
    id: "womens-health",
    name: "Women's health",
    summary:
      "Managing weight through PCOS, perimenopause or the postpartum period takes more than willpower. Vygor offers plans that adapt, macro tracking, workouts, and trends you can actually read.",
    hooks: [
      "Managing my weight with PCOS is nothing like just eat less.",
      "I gained weight in perimenopause. These are the habits that helped.",
      "Staying consistent is harder when your hormones are not cooperating.",
      "The one app that does not assume my body works like everyone else's.",
    ],
    formats: [
      "A personal story of your own journey",
      "What I wish I had known",
      "A day in the life, with the check-in as self-care",
      "A community question on staying consistent",
    ],
    dos: [
      "Center habit consistency",
      "Speak from personal experience",
      "Frame it as a support tool alongside medical care",
      "Acknowledge that every body is different",
    ],
    donts: [
      "Say Vygor treats PCOS, menopause or anything else",
      "Claim it balances hormones or eases symptoms",
      "Use the words cure, reverse or heal",
    ],
  },
  {
    id: "fitness",
    name: "Fitness and training",
    summary:
      "Both halves in one place: AI-built training and the nutrition to fuel it. Useful for showing an audience how the two fit together instead of living in four separate apps.",
    hooks: [
      "AI built my workout plan and my meal plan. I cancelled two subscriptions.",
      "Why people who train every day still struggle with their weight.",
      "I photographed my post-workout meal and the macros came back instantly.",
      "I set a step challenge for my followers. Here is what happened.",
    ],
    formats: [
      "A full day: workout in the morning, photo logs at meals",
      "Generating a week of workouts and meals together",
      "A thirty-day training and nutrition challenge",
      "A step or weight contest with your audience",
    ],
    dos: [
      "Show workouts progressing session to session",
      "Show the nutrition side fueling the training",
      "Use contests for audience challenges",
    ],
    donts: [
      "Claim it accelerates muscle gain or performance",
      "Make body composition claims",
      "Suggest it substitutes for a personal trainer",
    ],
  },
  {
    id: "wellness",
    name: "Wellness and lifestyle",
    summary:
      "Fits a healthy-life framing rather than a diet one: plans, recipes, training, tracking and trends that bend with real life instead of resetting when a week goes badly.",
    hooks: [
      "The one app that changed how I think about my health habits.",
      "I have tried every wellness routine. This is the only one that stuck.",
      "My soft approach to weight management — no restriction, just habits.",
      "I started a challenge with my community and the result surprised me.",
    ],
    formats: [
      "A morning routine with the check-in in it",
      "Apps that are genuinely part of my routine",
      "What thirty days of tracking taught me",
      "A community step or weight contest",
    ],
    dos: [
      "Talk about consistency and showing up for yourself",
      "Treat weight as one part of overall wellbeing",
      "Show it honestly inside your real routine",
    ],
    donts: [
      "Lean on diet culture, restriction or body pressure",
      "Claim specific outcomes",
      "Present it as a quick fix",
    ],
  },
  {
    id: "coaches",
    name: "Wellness coaches",
    summary:
      "A client-side tool that gets used between sessions — plans, tracking and programming, with sharing for visibility on progress, and contests for running group challenges across a roster.",
    hooks: [
      "I wanted an app that lets me see how clients are doing between sessions.",
      "I run accountability groups. Here is how I use Vygor for them.",
      "I set up a thirty-day contest for my coaching group.",
      "My clients can challenge each other now, not just track themselves.",
    ],
    formats: [
      "How I follow client progress",
      "Setting up a contest between groups",
      "A week in my practice, with the app in the workflow",
      "An open challenge for your audience",
    ],
    dos: [
      "Show sharing as an accountability tool",
      "Demonstrate contests for group challenges",
      "Be clear it supports your coaching rather than replacing it",
    ],
    donts: [
      "Imply it provides coaching, therapy or clinical guidance",
      "Claim specific client outcomes",
      "Show client data or anything identifying",
    ],
  },
  {
    id: "clinical",
    name: "Medical and clinical",
    summary:
      "The gap between clinical advice and follow-through is behavioral. Vygor is a patient-side habit tool that complements care. It is not a medical device and it is not clinically validated.",
    hooks: [
      "Why patients struggle to stick to healthy habits.",
      "The gap between knowing what to do and doing it.",
      "Behavior change is the strongest predictor of sustainable weight management.",
      "Willpower is not the problem.",
    ],
    formats: [
      "An explainer on habit formation",
      "Apps I actually mention to patients",
      "Why diets fail, and what behavior tools do differently",
      "An honest review of what it does and does not do",
    ],
    dos: [
      "Frame it as a habit tool, not an intervention",
      "State plainly that it is a wellness app, not a medical device",
      "Present it as complementary to clinical care",
      "Disclose the partnership prominently — this audience expects it",
    ],
    donts: [
      "Say it treats or manages any condition",
      "Imply clinical validation or regulatory clearance",
      "Overstate what it does — this audience will notice",
    ],
  },
  {
    id: "meal-prep",
    name: "Meal prep",
    summary:
      "The AI Dietitian plans the week's meals around their macros, AI Recipes fills in what to cook, and the free AI Macro Tracker logs each meal from a photo.",
    hooks: [
      "I let an AI plan my meal prep this week. Here's what it gave me.",
      "A week of lunches, one hour, every macro counted.",
      "I photographed my meal prep and it got the macros right.",
      "Meal prep for people who hate meal prep.",
    ],
    formats: [
      "A Sunday prep session from start to finish",
      "One AI plan turned into a week of boxes",
      "Photo-logging each box with the free Macro Tracker",
      "What I'd prep for a busy week",
    ],
    dos: [
      "Show the plan being made, then the cooking",
      "Show the free Macro Tracker reading a photo",
      "Treat macros as information, not rules",
    ],
    donts: [
      "Promise weight loss from a meal plan",
      "Call foods 'clean' or 'bad'",
      "Make medical claims about any diet",
    ],
  },
  {
    id: "busy-parents",
    name: "Busy parents",
    summary:
      "For parents with no spare hour: meal plans, recipes and workouts that fit around school runs and bedtimes, plus free Contests the whole family can join.",
    hooks: [
      "I don't have time to plan meals, so I let AI do it.",
      "The 20-minute dinner my kids actually ate.",
      "Our family step challenge, week one.",
      "How I track what I eat between school runs.",
    ],
    formats: [
      "A real weekday from start to finish",
      "A quick dinner from AI Recipes",
      "Family step contest updates",
      "A short at-home workout from AI Trainer",
    ],
    dos: [
      "Show real, busy routines",
      "Use free Contests for family challenges",
      "Keep it about time saved and habits",
    ],
    donts: [
      "Judge other parents' choices",
      "Show children's personal details",
      "Promise weight results",
    ],
  },
] as const;

/**
 * Submission and contact.
 *
 * The phone number and WhatsApp line from the internal brief are deliberately
 * omitted. Publishing a direct number on an indexable page invites automated
 * scraping, and it can be added later if the team decides it wants that. Email
 * is the reviewable, forwardable route and matches how the rest of the site
 * handles contact.
 */
export const creatorContact = {
  kicker: "Contact",
  title: "Talk to us.",
  lead:
    "One inbox for applications, drafts, questions about a claim, and anything the brief does not cover.",
  /** What to put in a submission. Kept as a checklist — it is a task, not prose. */
  submissionTitle: "Sending a draft for review",
  submissionLead: "During the trial, include all three and the first reply can be an approval rather than a question.",
  submission: [
    "Your draft caption, and the video file or the script",
    "The promo code and tracking link you were issued",
    "Where and roughly when you plan to post",
  ],
  turnaround: "Expect a reply within two working days.",
} as const;

/**
 * Onboarding: getting into the brand TikTok account (monthly partners).
 *
 * The web version of the PDF guide served from public/creators and linked for
 * download. Keep the two in step: if the steps change, update this text and
 * upload a new PDF under a NEW file name (public files are cached for a year).
 * Share /creators#onboarding (the older /creators#account-setup still works).
 */
export const creatorOnboarding = {
  kicker: "Onboarding",
  title: "Get set up with Vygor.",
  /** Shown under the heading: this section is for accepted monthly partners, not applicants. */
  audience: "For monthly partners. When your brand account is ready, you'll get an invite email from TikTok, then follow these steps.",
  lead: "Welcome to the Vygor Creator Program. We're so happy to have you with us! Getting set up takes two steps.",
  /** Step 1: full access to the app. We switch Premium on from our side, so creators never pay or share payment details with Apple. */
  appAccess: {
    label: "Step 1",
    title: "Get full access to the Vygor app",
    intro: "Need full access to the app? We switch on Vygor Premium for you from our end, free for the length of your creator partnership.",
    steps: [
      { title: "Download Vygor", body: "from the App Store and sign up." },
      { title: "Send us the email you signed up with.", body: "That's either your own email or, if you used “Sign in with Apple”, the private relay address Apple gave you." },
    ],
    /** How to find the Apple private relay address. Paths checked against Apple Support (102571, 105078), Dec 2026. */
    relay: {
      title: "Where to find your private relay address",
      steps: [
        "On your iPhone, open Settings and tap your name at the top.",
        "Tap Sign in with Apple, then tap Vygor.",
        "Your private relay address is shown there. It ends in @privaterelay.appleid.com or @private.icloud.com. Copy it and send it to us.",
      ],
    },
    cta: "Email us your sign-up email",
    emailSubject: "Vygor app access",
    emailBody: "The email I signed up to Vygor with:\n",
  },
  /** Step 2: the brand TikTok account (monthly partners). The PDF below covers this step. */
  tiktok: {
    label: "Step 2",
    title: "Get into your brand TikTok account",
    intro: "This guide gets you set up on your brand TikTok account. It takes about 10 minutes. There's no password to remember: you get a fresh login code each time you sign in.",
  },
  pdf: {
    href: "/creators/Vygor%20Creator%20Guide%20-%20Brand%20TikTok%20Account.pdf",
    filename: "Vygor Creator Guide - Brand TikTok Account.pdf",
    label: "Download the PDF guide",
    note: "The same guide with screenshots of every step. 5 pages.",
  },
  haveReady: {
    title: "Have ready",
    items: [
      "The email you shared with us for TikTok Business Center, and access to its inbox. Use the email you already have a Business Center account with. If you don't have one, you'll create a Business Center account in step A1 using the email you gave us. We use it to give you access to your new TikTok account.",
      "The TikTok app, updated to the latest version",
      "A browser on your phone or computer",
    ],
  },
  overview: {
    title: "How to get access to your brand account",
    note: "Highlighted steps involve a code. About 10 minutes in total.",
    steps: [
      { label: "In your browser", title: "Accept invite", detail: "Log in or sign up. First time only" },
      { label: "Browser · Code", title: "Get login code", detail: "Username + code. Lasts 5 minutes" },
      { label: "In the TikTok app", title: "Log in", detail: "Username, then the code as password" },
      { label: "TikTok app · Code", title: "Verify email", detail: "Enter the code sent to your email" },
    ],
  },
  parts: [
    {
      id: "part-a",
      label: "Part A",
      title: "In your browser (phone or computer)",
      groups: [
        {
          title: "A1. Accept our invite (first time only)",
          intro: "",
          steps: [
            { title: "Open the invite.", body: "Find the email “Invitation to join TikTok Business Center” from TikTok For Business. Tap Accept, or open the link under it." },
            { title: "Log in or sign up on business.tiktok.com.", body: "The invite opens the TikTok for Business login page. Use only the email you gave us: it's the only email linked to your account. Already have a TikTok for Business account with that email? Tap Log in. Don't have one? Tap Sign up, create one with that email and enter the code TikTok emails you." },
            { title: "Carry on with A2.", body: "Once you're in, you land on Select an account." },
          ],
        },
        {
          title: "A2. Get your login code",
          intro: "Go to business.tiktok.com and log in with the email you gave us. First time? You're already in from A1, so start at step 1.",
          steps: [
            { title: "Open our Business Center.", body: "On Select an account, tap the open icon next to Vygor_bc_cwywfh." },
            { title: "Tap Accounts", body: "in the left menu." },
            { title: "Tap TikTok accounts.", body: "Your account shows with its name and username." },
            { title: "Tap Get login code", body: "next to your account. Not “Go to Business Suite”." },
            { title: "Note the username and code.", body: "Check the username matches the one we sent you. The code expires in 5 minutes, so go straight to the TikTok app. Expired? Tap Resend password." },
          ],
        },
      ],
    },
    {
      id: "part-b",
      label: "Part B",
      title: "On your phone",
      groups: [
        {
          title: "In the TikTok app",
          intro: "",
          steps: [
            { title: "B1. Add account.", body: "Already logged in to TikTok? Go to Profile, tap your name, then Add account. Your personal account stays logged in." },
            { title: "B2. Tap Log in.", body: "Don't sign up. The account already exists." },
            { title: "B3. Tap Use phone / email / username.", body: "Don't use Facebook, Apple or Google." },
            { title: "B4. Enter the username, then the code.", body: "Tap Email / Username, type the username and tap Continue. A password box appears: type the one-time code you got from business.tiktok.com and tap Log in. Password wrong? The code has expired (each one lasts 5 minutes). Go back to business.tiktok.com and tap Resend password, or Get login code again." },
            { title: "B5. Verify your email.", body: "This is TikTok's standard security check. TikTok sends a code to the email you gave us, the one linked to your business.tiktok.com account. Enter that code in the app, and you're in." },
          ],
        },
      ],
    },
  ],
  check: { strong: "Before you post, check the name at the top of your profile.", rest: "Tap it any time to switch accounts." },
  grow: {
    title: "Get your account ready to grow",
    lead: "You're logged in. Two quick stages before your first post make a big difference to your views.",
    stages: [
      {
        title: "Day 1 · Set up your profile",
        meta: "15 minutes",
        text: "",
        items: [
          { title: "Photo:", body: "your face, not a logo. People follow people." },
          { title: "Display name:", body: "your name plus a niche word." },
          { title: "Bio:", body: "one casual line about who the account helps, with Vygor on a second line. For example: “Busy mom figuring out healthy eating 🍳 / using @vygorapp”." },
          { title: "Link and offer code:", body: "add your tracking link and your offer code (both provided by Vygor) to your bio." },
          { title: "SideShift:", body: "add the new handle in SideShift so we can track the account for the campaign." },
        ],
      },
      {
        title: "Days 2–3 · Warm up the account",
        meta: "30–60 minutes a day · no posting yet",
        text: "A brand-new account has no history, so TikTok doesn't know who to show it to. Skipping this step is why brand accounts get stuck around 200 views.",
        items: [
          { title: "Search your niche:", body: "terms like “healthy meals for busy moms”, “macro tracking”, “meal prep”." },
          { title: "Watch", body: "niche videos almost to the end." },
          { title: "Like and save", body: "the good ones." },
          { title: "Comment", body: "a few real comments. No spam." },
          { title: "Follow", body: "5–10 niche creators a day." },
          { title: "Skip", body: "anything off-topic. Every off-topic like confuses TikTok." },
        ],
      },
    ],
    ready: { strong: "You're ready to post when your For You feed is full of your niche.", rest: "Not there after day 3? Keep warming up for another day or two." },
  },
  stuck: {
    title: "Stuck?",
    rows: [
      { problem: "No invite email", fix: "Check spam, then message us to resend." },
      { problem: "No Get login code button", fix: "Message us. Your access isn't switched on yet." },
      { problem: "“Incorrect password”", fix: "Codes expire after 5 minutes. Get a new one (A2) and use it straight away." },
      { problem: "Logged out later", fix: "Repeat A2 and Part B." },
    ],
    dont: "Please don't change the account's email, phone, username or password, or share your login code.",
    help: "with a screenshot of where you're stuck, and we'll look into it.",
  },
  thanks: {
    title: "We're glad you're here",
    body: "Thank you for joining the Vygor Creator Program. We love working with you and can't wait to see what you create!",
  },
} as const;
