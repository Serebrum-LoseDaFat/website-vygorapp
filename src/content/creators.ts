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

/** Craft guidance. Applies to every segment and every platform. */
export const creatorPractices = [
  {
    title: "Hook in the first two seconds",
    body:
      "Open on a bold statement, a question, a problem, a surprising result or a strong visual. Nothing you say after second three matters if the first two did not land.",
  },
  {
    title: "One idea per video",
    body:
      "Build each video around a single audience problem, a single benefit and a single action. Two ideas in one video usually means neither is remembered.",
  },
  {
    title: "Show, do not tell",
    body:
      "Get the app on screen early and let people watch it being used. Watching the macro tracker read a photo beats any sentence describing it.",
  },
  {
    title: "Keep it native",
    body:
      "Your own voice, vertical framing, natural delivery, captions, quick pacing. Corporate polish reads as an advert and gets scrolled past.",
  },
  {
    title: "End with one clear action",
    body:
      "Say exactly what to do next — download, try it, tap the link. An implied call to action is a missed one.",
  },
  {
    title: "15 to 30 seconds, talking to camera",
    body:
      "Talk straight to the camera in a vertical video of 15 to 30 seconds. That's long enough for a hook, one quick demo of the app and a clear action, and short enough that people watch to the end.",
  },
  {
    title: "How often to post",
    body:
      "Trial: 10 videos over about 2 weeks. Pick the days and times that work best for your audience and your TikTok. Monthly: 30 videos a month, about one a day.",
  },
  {
    title: "Sound like yourself",
    body:
      "Vygor is practical, optimistic and honest, not hype-driven or clinical. Speak from your own experience, skip the superlatives, and never promise a result you cannot stand behind.",
  },
] as const;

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
    "Your own offer code and tracking link in every post",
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
