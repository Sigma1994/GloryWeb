export const PRACTICE_INFO = {
  practiceName: 'Glory to the Mind',
  practitionerName: 'Gloria Odhiera',
  credentialTitle: 'Counselling Psychologist',
  domain: 'https://glorytothemind.com',
  email: 'bookings@glorytothemind.com',
  web3FormsAccessKey: 'e5770a5b-5dce-4d02-b922-f830775966ed',
  whatsappNumberDisplay: '+254 725 059 982',
  whatsappDigits: '254725059982',
  whatsappDefaultUrl:
    'https://wa.me/254725059982?text=Hello%20Gloria%2C%20I%20visited%20glorytothemind.com%20and%20would%20like%20to%20inquire%20about%20a%20therapy%20consultation.',
  locationShort: 'Nairobi & Online via Zoom',
  cpbNote: 'CPB Licensed Practitioner (Act No. 14 of 2014)',
  associationNote: 'Member, Kenya Counselling & Psychological Association (KCPA)',
  languages: 'English & Kiswahili',
  hoursWeekday: 'Monday to Friday · 8:30 AM to 6:00 PM EAT',
  hoursSaturday: 'Saturday · 9:00 AM to 1:00 PM EAT',
};

export function buildWhatsAppBookingUrl(customMessage: string): string {
  return `https://wa.me/${PRACTICE_INFO.whatsappDigits}?text=${encodeURIComponent(customMessage)}`;
}

export interface ValidationItem {
  id: string;
  iconName: 'flame' | 'wind' | 'heart-handshake' | 'compass' | 'shield-check' | 'briefcase';
  title: string;
  description: string;
}

export const WHO_I_HELP_ITEMS: ValidationItem[] = [
  {
    id: 'burnout',
    iconName: 'flame',
    title: 'Quiet Burnout & High-Functioning Exhaustion',
    description:
      'Looking composed at work in Westlands or Upper Hill while feeling chronically depleted, irritable, or emotionally numb behind closed doors.',
  },
  {
    id: 'anxiety',
    iconName: 'wind',
    title: 'Overthinking, Anxiety & Panic',
    description:
      'Racing thoughts at 3:00 AM, chest tightness, or constant fear of letting everyone down, paired with practical nervous-system regulation.',
  },
  {
    id: 'couples',
    iconName: 'heart-handshake',
    title: 'Couples & Relationship Strain',
    description:
      'Rebuilding communication, navigating unspoken expectations, cultural or extended-family pressures, or healing after breaches of trust.',
  },
  {
    id: 'grief',
    iconName: 'compass',
    title: 'Grief, Loss & Major Life Transitions',
    description:
      'Unpacking bereavement, retrenchment, relocation, or parenthood shifts at your own pace, without being rushed to move on.',
  },
  {
    id: 'boundaries',
    iconName: 'shield-check',
    title: 'Intergenerational & Boundary Stress',
    description:
      'Managing family financial expectations, caregiving load, and enmeshment while learning how to set healthy boundaries without crippling guilt.',
  },
  {
    id: 'workplace',
    iconName: 'briefcase',
    title: 'Workplace & Leadership Well-being',
    description:
      'Helping founders, HR leaders, and Kenyan NGO or corporate teams prevent silent attrition through grounded psychological training.',
  },
];

export type ServiceOptionValue =
  | 'Free 15-Min Intro Call'
  | 'Individual Therapy: Online via Zoom'
  | 'Individual Therapy: In-Person (Nairobi)'
  | 'Couples Counselling (1 to 1.5 Hrs)'
  | 'Corporate / EAP Consultancy';

export interface ServiceTier {
  id: string;
  kicker: string;
  title: string;
  price: string;
  unit: string;
  featured?: boolean;
  points: string[];
  ctaLabel: string;
  bookingValue: ServiceOptionValue;
}

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'individual',
    kicker: 'In-Person (Nairobi) · Online via Zoom',
    title: 'Individual Therapy',
    price: 'KES 2,000',
    unit: 'per 1 to 1.5 hour session',
    featured: true,
    points: [
      'CBT, ACT & Trauma-Informed Care tailored to your pace',
      '60 to 90 minutes via private Zoom call or customized Nairobi arrangement',
      'Practical grounding exercises and flexible weekly or bi-weekly scheduling',
    ],
    ctaLabel: 'Book Individual Session',
    bookingValue: 'Individual Therapy: Online via Zoom',
  },
  {
    id: 'couples',
    kicker: '1 to 1.5 Hour Session · In-Person or Zoom',
    title: 'Couples Counselling',
    price: 'KES 3,500',
    unit: 'per 1 to 1.5 hour session',
    points: [
      'Emotionally Focused & Gottman-informed relational framework',
      'Balanced, neutral mediation via Zoom or tailored Nairobi arrangement',
      'Structured communication and conflict-repair tools',
    ],
    ctaLabel: 'Book Couples Session',
    bookingValue: 'Couples Counselling (1 to 1.5 Hrs)',
  },
  {
    id: 'corporate',
    kicker: 'Organisations, NGOs & Leadership Teams',
    title: 'Corporate & EAP Consultancy',
    price: 'Custom Quote',
    unit: 'workshops or monthly retainers',
    points: [
      'Burnout prevention and psychologically safe manager training',
      'Critical incident, grief, and organisational change debriefing',
      'Confidential employee counselling retainers with clear billing',
    ],
    ctaLabel: 'Request Corporate Proposal',
    bookingValue: 'Corporate / EAP Consultancy',
  },
];

export type ResourceCategory =
  | 'all'
  | 'Anxiety & Grounding'
  | 'Burnout & Boundaries'
  | 'Relationships'
  | 'Grief & Transitions';

export interface WellnessResource {
  id: string;
  category: Exclude<ResourceCategory, 'all'>;
  readTime: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
  reflectionPrompt: string;
}

export const WELLNESS_RESOURCES: WellnessResource[] = [
  {
    id: 'sensory-grounding-3am',
    category: 'Anxiety & Grounding',
    readTime: '4 min guide',
    title: 'Steadying a Racing Mind at 3:00 AM: Sensory Grounding Beyond Advice to "Just Relax"',
    summary:
      'When your sympathetic nervous system perceives threat late at night, logic rarely works first. Here is a gentle body-first sequence to signal safety.',
    imageUrl: '/src/assets/images/wellness_morning_journal_1796029931299.jpg',
    imageAlt: 'Open clothbound journal and mug of spiced Kenyan tea by a sunlit window',
    keyTakeaways: [
      'Lower physiological arousal before attempting to solve life problems in the dark.',
      'Extend your exhale longer than your inhale to activate vagal calming.',
      'Anchor attention in concrete sensory texture rather than abstract "what-if" loops.',
    ],
    bodyParagraphs: [
      'Anxiety often peaks when external noise quiets down. Lying awake in Nairobi traffic silence or right before an early Monday commute, the brain reviews unfinished obligations as though they are immediate physical emergencies.',
      'Begin by placing both feet flat on the floor or pressing the back of your palms gently against your mattress. Name five neutral objects you can see in dim light, four textures your skin is touching, three distinct sounds in the distance, two subtle scents, and one steady exhale.',
      'If thoughts keep returning to tomorrow’s inbox or family responsibilities, keep a small notepad beside your bed. Write a single factual line ("Follow up on invoice at 9:00 AM") so your working memory knows it does not have to stand guard until sunrise.',
    ],
    reflectionPrompt: 'Where in your body do you first notice tension before your thoughts begin to race?',
  },
  {
    id: 'boundaries-without-guilt',
    category: 'Burnout & Boundaries',
    readTime: '5 min guide',
    title: 'Caring for Family Without Losing Yourself: Navigating Financial & Emotional Boundaries',
    summary:
      'In communal Kenyan households, saying no can feel like betrayal. Learn how to separate genuine love from unsustainable self-erasure.',
    imageUrl: '/src/assets/images/wellness_quiet_botanical_1796029931608.jpg',
    imageAlt: 'Quiet sunlit Nairobi veranda with terracotta planters and olive greenery',
    keyTakeaways: [
      'A boundary defines how you stay sustainable; it is not a punishment for people you love.',
      'Replace vague apologies with clear, predictable commitments you can honour calmly.',
      'Separate guilt (discomfort with new limits) from actual wrongdoing.',
    ],
    bodyParagraphs: [
      'Many high-functioning adults carry invisible second shifts: covering relatives’ emergencies, absorbing parental anxiety, and remaining endlessly reachable after hours. Over time, resentment quietly replaces warmth.',
      'Sustainable generosity requires predictability. Instead of absorbing every unscheduled crisis until burnout hits, try structuring support around a clear monthly envelope and calm language: "I care deeply about how this week goes for you. I cannot cover the full amount right now, and here is what I am able to contribute on Friday."',
      'Guilt often spikes the very first two times you protect your rest or finances. That discomfort does not mean your boundary is unkind. It simply means your nervous system is adjusting to a healthier rhythm.',
    ],
    reflectionPrompt: 'Which recurring obligation currently leaves you feeling drained rather than connected?',
  },
  {
    id: 'burnout-vs-tiredness',
    category: 'Burnout & Boundaries',
    readTime: '4 min guide',
    title: 'When a Weekend Off No Longer Helps: Recognizing Quiet Burnout Early',
    summary:
      'Sleep fixes ordinary tiredness. Burnout involves emotional detachment, cynicism, and a shrinking sense of capability that requires deeper recovery.',
    imageUrl: '/src/assets/images/wellness_morning_journal_1796029931299.jpg',
    imageAlt: 'Calm morning reflection space with linen notebook and warm ceramic tea cup',
    keyTakeaways: [
      'Notice early cognitive signals: decision fatigue, dread on Sunday afternoon, and irritability over small requests.',
      'Distinguish rest (stopping output) from restoration (activities that replenish agency and connection).',
      'Audit hidden energy leaks before adding another productivity system.',
    ],
    bodyParagraphs: [
      'High achievers rarely collapse overnight. More often, they keep delivering deadlines while quietly losing access to joy, curiosity, and patience with loved ones.',
      'If three days away from your laptop leaves you just as foggy on Monday morning, your nervous system likely needs more than sleep. It needs psychological safety, reduced chronic vigilance, and a space where you do not have to perform competence for anyone.',
      'Start small this week: protect one 30-minute window daily without screens or problem-solving, and name one expectation you can renegotiate rather than silently absorb.',
    ],
    reflectionPrompt: 'What would change if your worth were not measured solely by how much pressure you can endure?',
  },
  {
    id: 'repairing-after-conflict',
    category: 'Relationships',
    readTime: '5 min guide',
    title: 'Pausing Before Words Wound: A Simple Repair Ritual for Kenyan Couples',
    summary:
      'Healthy couples still disagree sharply. What protects intimacy is knowing how to take a respectful 20-minute reset and return without stonewalling.',
    imageUrl: '/src/assets/images/wellness_warm_connection_1796029930307.jpg',
    imageAlt: 'Kenyan couple sharing warm morning conversation over coffee at a wooden table',
    keyTakeaways: [
      'When heart rate climbs above ~100 bpm, empathy and problem-solving temporarily go offline.',
      'A structured time-out includes a clear return time so neither partner feels abandoned.',
      'Lead repair conversations with your own vulnerability rather than a courtroom case.',
    ],
    bodyParagraphs: [
      'In heated arguments over finances, in-laws, parenting, or unspoken loneliness, partners often shift into defending or shutting down. Continuing the conversation while flooded rarely brings clarity.',
      'Agree in advance on a calm reset phrase: "I care about sorting this out, and I’m getting too overwhelmed to listen well right now. Give me 25 minutes to settle, and I will come back at 8:30."',
      'When you return, speak from the inside out ("I felt alone when..." rather than "You never..."). Small, consistent repairs build far more safety than pretending conflict never happens.',
    ],
    reflectionPrompt: 'What helps you and your partner signal when a conversation needs a pause rather than an escalation?',
  },
  {
    id: 'grief-unhurried-pace',
    category: 'Grief & Transitions',
    readTime: '4 min guide',
    title: 'Honouring Unhurried Grief After Bereavement, Retrenchment, or Relocation',
    summary:
      'Social pressure often expects you to look "strong" weeks after a major loss. Grief moves in waves, not tidy calendar stages.',
    imageUrl: '/src/assets/images/wellness_quiet_botanical_1796029931608.jpg',
    imageAlt: 'Peaceful shaded courtyard veranda with olive branches and warm morning sunlight',
    keyTakeaways: [
      'Grief encompasses non-death losses too: redundancy, ending a long relationship, or leaving home.',
      'Dual-process coping balances moments of feeling sorrow with brief pockets of ordinary daily routine.',
      'You do not have to earn support by falling apart first.',
    ],
    bodyParagraphs: [
      'After funerals end or transition announcements pass, friends return to daily routines while the quiet reality of absence settles in. Many adults feel pressured to stay composed for children, parents, or colleagues.',
      'Healthy grief is not a linear climb out of sadness; it is an oscillation between confronting what hurts and gently engaging with present life. Giving yourself fifteen unhurried minutes to mourn, without forcing positivity, reduces the exhaustion of holding everything back.',
      'Working alongside a therapist gives you one reliable hour where nobody needs you to be the strong one in the room.',
    ],
    reflectionPrompt: 'What part of your current transition has not yet been given room to be spoken aloud?',
  },
  {
    id: 'first-session-guide',
    category: 'Anxiety & Grounding',
    readTime: '3 min guide',
    title: 'What Actually Happens in Your First Therapy Session (And What You Never Have to Force)',
    summary:
      'Demystifying your first 60 to 90 minutes with Gloria Odhiera so uncertainty never keeps you from reaching out.',
    imageUrl: '/src/assets/images/kilimani_sanctuary_room_1796029930946.jpg',
    imageAlt: 'Sunlit therapy consultation space with two comfortable linen armchairs',
    keyTakeaways: [
      'There is no interrogation or checklist reading; we move strictly at your comfort level.',
      'We clarify what feels heaviest right now and agree on practical short-term goals.',
      'Confidentiality boundaries are explained plainly in the first five minutes.',
    ],
    bodyParagraphs: [
      'Many first-time clients worry they will be asked to recount painful childhood memories within ten minutes, or judged for struggling despite having a good job or supportive family.',
      'Your first 60 to 90 minute session is simply a warm, structured conversation. We start by reviewing privacy and confidentiality clearly, then explore what prompted you to reach out this week and what relief would look like over the next few months.',
      'You are always in control of what you share and when. By the end of session one, we outline a gentle cadence and one grounding practice you can use immediately.',
    ],
    reflectionPrompt: 'If therapy worked well for you over the next three months, what would feel noticeably lighter?',
  },
];

export interface TestimonialItem {
  id: string;
  initials: string;
  contextPlaceholder: string;
  quote: string;
}

/**
 * Placeholder client reflections using first-letter initials only.
 * Replace quote text and initials with verified client feedback shared with written consent.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    initials: 'M***** W*****',
    contextPlaceholder: 'Individual Therapy · Online, Nairobi',
    quote:
      'I kept putting off therapy because I didn’t want to sit somewhere and feel like a patient. Our first call felt more like a steady conversation with someone who actually listens without rushing to fix you. Four months in, I’m sleeping through the night again and stopped apologising every time I say no to work messages at 8 p.m.',
  },
  {
    id: 'testimonial-2',
    initials: 'D***** O*****',
    contextPlaceholder: 'Individual Therapy · Nairobi',
    quote:
      'Talking about family expectations and money pressure felt impossible with friends because everyone just tells you to pray harder or tough it out. Gloria never dismissed that part of my life. She helped me separate loving my parents from carrying every single crisis on my own shoulders.',
  },
  {
    id: 'testimonial-3',
    initials: 'C***** & T***** K*****',
    contextPlaceholder: 'Couples Counselling · Nairobi',
    quote:
      'We didn’t come in because our marriage was ending. From the outside, everything looked fine: we were paying bills, raising our kids, and getting through busy weeks. Yet every small disagreement over money, extended family, or coming home late was turning into three days of cold silence. The tension sat over the whole house, and we were both tired of walking on eggshells. Gloria helped us notice how quickly we slipped into defence mode instead of actually hearing each other. Learning how to pause mid-argument, take twenty minutes to settle, and genuinely come back to finish the conversation changed our home. Having a calm, neutral space to practice talking without anyone taking sides made all the difference.',
  },
];

export interface ExpectStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const EXPECT_STEPS: ExpectStep[] = [
  {
    number: '01',
    title: 'Send a Brief Note',
    subtitle: '2 minutes · Private form or WhatsApp',
    description:
      'Fill out the short intake form below or message Gloria directly on WhatsApp (+254 725 059 982). No need to write your life story; just share what is bringing you in and your preferred window.',
  },
  {
    number: '02',
    title: 'Free 15-Minute Intro Call',
    subtitle: 'Within 24 business hours · Zero pressure',
    description:
      'We have a brief phone or Zoom chat to check mutual fit, agree on the most suitable arrangement (online via Zoom or a private onsite setting), and confirm your preferred time.',
  },
  {
    number: '03',
    title: 'Your First Session (1 to 1.5 Hrs)',
    subtitle: 'Online via Zoom or Tailored Nairobi Arrangement',
    description:
      'We meet at a steady, unhurried pace for 60 to 90 minutes. You leave session one with clear confidentiality reassurance, shared goals, and practical grounding tools you can use right away.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'confidentiality',
    question: 'Is what I share genuinely confidential, even from family or my employer?',
    answer:
      'Yes. Everything you share in therapy is protected by clinical psychology ethics under the Counsellors and Psychologists Act (No. 14 of 2014) and the Kenya Data Protection Act (2019). Nothing is ever disclosed to family members, HR departments, employers, or insurers without your explicit written consent. The only narrow legal exceptions involve imminent risk of serious harm to yourself or another person, or mandatory child-protection obligations, which we discuss transparently in our first five minutes together.',
  },
  {
    id: 'teletherapy',
    question: 'Are online Zoom sessions as effective as meeting in person in Nairobi?',
    answer:
      'Research consistently shows online counselling achieves outcomes comparable to in-person sessions for anxiety, depression, burnout, grief, and couples communication. Private Zoom video calls save hours of Nairobi traffic and make consistent care accessible across Mombasa, Kisumu, Eldoret, Nakuru, and the Kenyan diaspora. Where in-person sessions are preferred, location arrangements are thoughtfully tailored to suit your privacy and convenience at the psychologist’s discretion.',
  },
  {
    id: 'mpesa-payment',
    question: 'How do I pay, and do I need to pay before the session?',
    answer:
      'Payment is straightforward via M-Pesa (Paybill or Till details shared securely upon booking confirmation) or Bank Transfer (PesaLink/EFT). Sessions are confirmed upon payment ahead of your scheduled hour, and official practice receipts are issued for corporate wellness or medical insurance reimbursement where eligible. Kindly give at least 24 hours’ notice if you need to reschedule so another client can use that slot.',
  },
  {
    id: 'first-session',
    question: 'What happens during the very first session?',
    answer:
      'There is no clinical interrogation and no pressure to revisit painful experiences before you feel safe. We begin by reviewing confidentiality, exploring what prompted you to seek support right now, mapping your personal goals, and establishing one or two immediate grounding practices. You set the pace.',
  },
  {
    id: 'unsure',
    question: 'What if I am not sure whether therapy is right for me right now?',
    answer:
      'That uncertainty is completely normal. You can start by reading the free Mental Wellness Resources on this page or requesting a complimentary 15-minute intro call via the form or WhatsApp (+254 725 059 982). There is zero obligation to book a full session until you feel comfortable and ready.',
  },
];

export interface JournalEntry {
  id: string;
  number: string;
  topic: string;
  readTime: string;
  title: string;
  hook: string;
  pullQuote: string;
  paragraphs: string[];
  closingNote: string;
}

export const GLORIA_JOURNALS: JournalEntry[] = [
  {
    id: 'journal-strong-one-tax',
    number: '01',
    topic: 'High-Functioning Exhaustion',
    readTime: '2 min read',
    title: 'The "Strong One" Tax: Why the Most Reliable Person in the Room Often Suffers Quietly',
    hook:
      'You pay the bills, meet every deadline, and soothe everyone else, yet inside you feel strangely hollow.',
    pullQuote:
      'Being capable is not proof that you are okay. Often, competence is simply the neatest place to hide exhaustion.',
    paragraphs: [
      'In my work as a counselling psychologist, some of the most depleted adults I meet are the ones everybody else leans on. Their colleagues describe them as calm under pressure. Their siblings call them first during an emergency. On paper, their lives look steady, organized, and enviable. Yet once the door closes or the Zoom camera turns on, the mask drops in seconds.',
      'We rarely talk about the hidden cost of being "the strong one." From childhood, many of us learned that love and safety came from being low-maintenance, dependable, and unbothered. You stopped asking for help early because someone else always seemed to have a bigger crisis. Over time, carrying everyone else stopped feeling like a choice and started feeling like your identity.',
      'The problem with high-functioning burnout or quiet depression is that nobody intervenes when you are still performing well. People applaud your resilience while you are running on fumes. You tell yourself you cannot possibly be struggling because you still get up, go to work in Westlands or Upper Hill, smile at church, and send M-Pesa when asked. Inside, though, joy feels flat, small setbacks trigger sudden irritation, and Sunday evenings arrive with a quiet dread in your chest.',
      'Healing begins the moment you give yourself permission to be human before you collapse. You do not have to earn support by falling apart at work or losing your temper at home. Strength does not mean carrying everything silently until your body forces you to stop. Sometimes the bravest decision a capable adult can make is sitting down in a confidential space and admitting, "I look fine to everyone else, and I am genuinely tired."',
    ],
    closingNote:
      'Notice who you allow yourself to lean on this week, even in one small conversation.',
  },
  {
    id: 'journal-faith-and-therapy',
    number: '02',
    topic: 'Faith & Mental Health',
    readTime: '2 min read',
    title: 'Praying Harder vs. Healing Deeper: Why Faith and Therapy Were Never Meant to Compete',
    hook:
      'Being told to "just pray about it" can make sincere people feel broken when anxiety or grief refuses to lift.',
    pullQuote:
      'Seeking psychological care does not signal weak faith; it honours the complexity of how the human mind and nervous system heal.',
    paragraphs: [
      'One of the quietest hurdles keeping Kenyans out of therapy is spiritual guilt. Many thoughtful, faithful people worry that booking a session with a psychologist means admitting they do not trust God enough. Often, when they finally risk sharing panic attacks or lingering sorrow with friends, they are met with well-meaning but stinging advice: "Just pray harder and cast that spirit away."',
      'Over time, that message creates a cruel double burden. First, you are hurting from grief, trauma, or depression. Second, you begin feeling ashamed because your prayers have not magically erased what your nervous system is carrying. When you treat a fractured bone, nobody accuses you of lacking faith for visiting an orthopaedic doctor and wearing a cast while you pray. Yet when the pain sits in our thoughts, sleep, or emotional memory, we expect instant relief without care.',
      'In my practice, faith and clinical psychology sit together peacefully. Prayer anchors meaning, hope, and community, while therapy helps you untangle the lived patterns beneath your distress: unspoken childhood wounds, chronic survival stress, toxic boundaries, or unresolved loss. Understanding why your chest tightens around conflict does not shrink your spirituality; it equips you with clarity and steadiness.',
      'God works through wisdom, skilled companionship, and honest truth-telling just as often as through quiet miracles. You are allowed to hold onto your beliefs while also sitting with a trained clinician who listens without preaching, shaming, or minimizing what you feel. Healing the mind is not rebellion against faith; it is responsible stewardship of the life you have been trusted with.',
    ],
    closingNote:
      'You never have to leave your convictions at the door to receive evidence-based care.',
  },
  {
    id: 'journal-family-boundaries',
    number: '03',
    topic: 'Family & Money Pressure',
    readTime: '2 min read',
    title: 'Loving Your Family Without Funding Every Crisis: Unpacking the Emotional Weight of Obligation',
    hook:
      'When care turns into silent dread every time a relative calls, love is no longer the only thing in the room.',
    pullQuote:
      'A boundary is not a wall built out of anger; it is the structure that keeps your love honest instead of resentful.',
    paragraphs: [
      'Around payday in Nairobi, I notice a quiet shift in how many clients carry their shoulders. Before the salary even settles, mental arithmetic begins: school fees for a cousin, medical bills upcountry, urgent favours framed as tests of loyalty. In a culture shaped by ubuntu and shared survival, stepping up for family can be deeply meaningful. Yet when every emergency lands on one person with zero boundaries, generosity quietly mutates into panic and resentment.',
      'What makes this pattern so heavy is not just the money; it is the unspoken guilt attached to saying "not this time." Many adults secretly avoid family gatherings or freeze when certain names light up their phone screen, then immediately hate themselves for feeling irritated. They ask, "Am I becoming selfish?" almost always before asking, "Am I running dry?"',
      'Psychological boundaries do not ask you to stop caring for your parents, siblings, or extended family. They simply separate genuine love from the belief that you are responsible for absorbing every crisis at the expense of your own sleep, marriage, and future stability. Real care is sustainable; forced rescue eventually breeds cold distance.',
      'Healthy limits sound surprisingly gentle in practice. They sound like deciding in advance what monthly support fits your life cleanly, communicating clearly without over-explaining, and tolerating the temporary discomfort when someone is disappointed. You are allowed to love your people deeply and still protect the quiet peace of your own home.',
    ],
    closingNote:
      'Ask yourself where obligation has started crowding out genuine, joyful connection with those you love.',
  },
  {
    id: 'journal-silent-divorces',
    number: '04',
    topic: 'Couples & Intimacy',
    readTime: '2 min read',
    title: 'Silent Divorces Under One Roof: The Quiet Damage of Three-Day Cold Silences',
    hook:
      'Most marriages do not break during loud arguments; they slowly freeze inside polite, unaddressed distance.',
    pullQuote:
      'Peace is not the absence of disagreement. Real peace is knowing an argument will not cost you warmth for the rest of the week.',
    paragraphs: [
      'When couples walk into therapy, they often expect we will focus on one dramatic betrayal or huge disagreement. More often, what has hollowed out their home is something far quieter: the three-day freeze. One partner says something sharp over bills, chores, or late evenings. The other shuts down to avoid a bigger fight. By morning, both are paying school runs and splitting errands like polite business partners, while the emotional temperature in the house drops below zero.',
      'Stonewalling often disguises itself as maturity. People tell themselves, "At least we do not shout in front of the children." Yet children and partners feel unspoken tension immediately. Walking on eggshells around your own spouse slowly teaches both people that vulnerability is unsafe, so you stop bringing small hurts forward while they are still easy to mend.',
      'In couples counselling, we work less on winning debates and far more on how you repair after heat rises. Taking twenty minutes apart to calm a racing heart is healthy when both partners promise to come back and finish talking. Freezing someone out for days with zero return time is different; it quietly erodes trust until loneliness sets in inside the same bedroom.',
      'Rebuilding closeness rarely starts with grand romantic gestures. It starts with learning how to say, "I shut down yesterday because I felt unheard, not because I stopped caring," and having a neutral space to practice listening without turning every sentence into a courtroom defence.',
    ],
    closingNote:
      'Warmth returns fastest when both partners treat misunderstanding as something to untangle together, not a verdict on the relationship.',
  },
  {
    id: 'journal-revenge-bedtime',
    number: '05',
    topic: 'Sleep & Nervous System',
    readTime: '2 min read',
    title: 'Why Scrolling Until 2:00 AM Is Rarely About Laziness: Understanding Hidden Hypervigilance',
    hook:
      'You feel bone-tired all afternoon, yet the moment the house goes quiet, your thumb refuses to lock the phone.',
    pullQuote:
      'Late-night scrolling is often the only hour of the day when nobody expects you to produce, solve, or hold anyone together.',
    paragraphs: [
      'Clients frequently confess their late-night phone habits with deep embarrassment. They spend ten exhausting hours managing teams, Nairobi traffic, family calls, and endless WhatsApp groups. By 9:30 PM their eyelids are heavy, yet at 1:30 AM they are still wide awake watching short videos they will not even remember tomorrow morning. Then the alarm rings at 5:30 AM and self-criticism begins all over again.',
      'Calling this laziness misses what the nervous system is actually doing. Psychologists sometimes call it "revenge bedtime procrastination," though underneath it usually sits something simpler: hunger for unpoliced autonomy. When every waking hour belongs to bosses, clients, children, or relatives, midnight feels like the only quiet slice of time that belongs purely to you.',
      'At the same time, screens keep a tired brain slightly stimulated so uncomfortable emotions do not catch up in the dark. The silence of bedtime is often when unacknowledged loneliness, grief, or next-week dread knocks loudest. Staying numbly occupied until exhaustion knocks you out feels safer than lying awake with an unquiet mind.',
      'Changing this pattern does not respond well to harsh discipline or deleting every app in anger. It responds to giving your nervous system real off-ramps earlier in the evening: twenty minutes of unscheduled stillness before bed, gentler boundaries around late work chats, and learning how to decompress without needing total numbness first. Rest feels safe again once your days hold room for you too.',
    ],
    closingNote:
      'Before tonight ends, give yourself fifteen screen-free minutes simply to exhale from the day.',
  },
];

