import type { PillarPage } from './types';

export const drugWithdrawalPillar: PillarPage = {
 slug: 'drug-withdrawal',
 title:
 'Drug Withdrawal — Substance by Substance, What to Expect and What is Risky | SimranShri',
 metaDescription:
 'Heroin, cocaine, marijuana, prescription drugs and sedatives: a clinically grounded guide to drug withdrawal symptoms, timelines, and which withdrawals require clinical supervision.',
 keywords: [
 'drug withdrawal',
 'heroin withdrawal symptoms',
 'cocaine withdrawal symptoms',
 'marijuana withdrawal symptoms',
 'Sedative withdrawal',
 'support withdrawal',
 'home detox dangers',
 ],

 schemaType: 'clinicalCondition',
 conditionName: 'Substance Withdrawal Syndrome',

 hero: {
 eyebrow: 'Drug Withdrawal',
 h1: 'Drug withdrawal does not look the same across substances — and the clinical risk is uneven too.',
 subtitle:
 'Heroin withdrawal is the most physically painful but rarely dangerous. Sedative withdrawal is one of the most dangerous and is often dismissed as anxiety. Cocaine withdrawal hides inside what looks like depression. This guide takes each substance in turn so families know what to expect — and where clinical supervision is non-negotiable.',
 image: '/cards/new/drug-addiction.png',
 imageAlt:
 'A quiet clinical observation room in soft natural light, conveying clinical care',
 },

 atAGlance: [
 { label: 'Most painful', value: 'Heroin and other opioids' },
 { label: 'Most clinically serious', value: 'sedatives' },
 { label: 'Most underestimated', value: 'Cannabis and prescription drugs' },
 { label: 'When to call clinically', value: 'Always, before the first attempt' },
 ],

 directAnswer: {
 question: 'What does drug withdrawal involve, and which drugs are dangerous to withdraw from?',
 answer:
 'Drug withdrawal is the body’s response when a substance it has adapted to is removed. Opioid withdrawal — heroin, smack, support — is intensely painful but rarely life-threatening. Sedative withdrawal — sedative substance misuse — can cause seizures and is clinically serious. Cocaine and other stimulants produce a profound psychological crash with suicide risk. Marijuana and prescription drugs produce real, often underestimated, withdrawal patterns of their own. The right care depends on the substance and the duration of use, which is why a clinical assessment precedes every safe detox.',
 },

 sections: [
 {
 id: 'why-substances-differ',
 eyebrow: '01 — Why substances differ',
 heading: 'A different physiology means a different withdrawal — and a different risk profile.',
 body: [
 {
 type: 'p',
 text: 'Substances act on different receptor systems in the brain, and the body adapts to each in different ways. When the substance is removed, the adaptation reveals itself as withdrawal. The shape of that withdrawal — physical, psychological, dangerous, painful — depends on which receptor systems were involved and how deeply the body had reorganised around them.',
 },
 {
 type: 'p',
 text: 'A useful framing: opioids hijack the body’s natural pain-relief and reward systems, so withdrawal floods every channel that used to be quiet. sedatives and alcohol act on the same inhibitory GABA system, so withdrawal is clinically serious in the same way. Cocaine acts on dopamine, so withdrawal is largely psychological — but the psychological collapse is severe enough that suicide risk is elevated. Cannabis and prescription drugs sit between these poles in ways that families consistently underestimate.',
 },
 {
 type: 'callout',
 variant: 'info',
 title: 'Two clinical rules',
 body: 'First: withdrawal severity does not predict addiction severity. A "mild" withdrawal does not mean the dependency is mild. Second: the most dangerous withdrawals are not always the most painful. Sedative withdrawal can be more dangerous than heroin withdrawal, even though it looks less dramatic.',
 },
 ],
 },
 {
 id: 'opioids',
 eyebrow: '02 — Opioids',
 heading: 'Heroin, smack, opioid or sedative misuse, prescription opioids.',
 body: [
 {
 type: 'p',
 text: 'Opioid withdrawal is the most physically distressing of the common withdrawals, but it is rarely clinically serious in an otherwise healthy adult. The clinical priority is comfort and retention — keeping the patient engaged through the worst window so they do not relapse to escape it.',
 },
 { type: 'h3', text: 'Onset and timeline' },
 {
 type: 'ul',
 items: [
 '6–12 hours after last short-acting dose (heroin, smack): early symptoms begin',
 '24–72 hours: peak symptom intensity — flu-like, painful, exhausting',
 'Day 4–7: acute symptoms subside; sleep and appetite begin to return',
 'Week 2–4: post-acute withdrawal — low mood, cravings, fatigue',
 'Long-acting opioids (opioid or sedative misuse): timeline shifts later by days',
 ],
 },
 { type: 'h3', text: 'What families will see' },
 {
 type: 'ul',
 items: [
 'Profuse sweating, watery eyes, runny nose, yawning',
 'Severe muscle and bone aches; restless legs, inability to sit still',
 'Vomiting, diarrhoea, abdominal cramps; significant fluid loss',
 'Insomnia despite exhaustion; anxiety and irritability',
 'Goosebumps and dilated pupils — visible physical signs',
 ],
 },
 { type: 'h3', text: 'How clinical supervision manages it' },
 {
 type: 'p',
 text: 'The standard protocol uses support (or in some cases support) on a supervised monitoring plan, with hydration and rest monitoringive care for nausea, sleep, anxiety, and muscle pain. Hydration is continuous because vomiting and diarrhoea cause significant fluid loss. The clinical goal is to keep the patient comfortable enough to remain in treatment — most relapses to opioids happen because the patient is escaping the unmanaged withdrawal, not because they want to use.',
 },
 {
 type: 'callout',
 variant: 'warn',
 title: 'The opioid relapse risk window',
 body: 'After a period of abstinence, tolerance drops rapidly. A dose the patient previously used routinely can cause overdose post-detox. This is the clinical reason structured aftercare and ongoing Counselling and relapse awareness support are not optional after opioid detox.',
 },
 ],
 },
 {
 id: 'cocaine',
 eyebrow: '03 — Cocaine and stimulants',
 heading: 'A psychological collapse hidden inside what looks like depression.',
 body: [
 {
 type: 'p',
 text: 'Cocaine withdrawal is unusual because it is largely psychological. The body does not produce the dramatic physical signs of opioid withdrawal, and families often think the patient is "just depressed" or "just tired". They are not — they are in withdrawal from a substance that hijacks dopamine reward systems, and the crash that follows is steep enough to carry meaningful suicide risk.',
 },
 { type: 'h3', text: 'Timeline and pattern' },
 {
 type: 'ul',
 items: [
 'First 24 hours: profound exhaustion, hypersomnia, increased appetite',
 'Day 1–3: acute crash — low mood, irritability, anhedonia (inability to feel pleasure)',
 'Week 1–2: cravings spike unpredictably, often triggered by sights and routines',
 'Week 3–8: peak relapse window — the "wall" — when motivation feels lowest',
 'Beyond week 8: cravings reduce in frequency and intensity but do not vanish',
 ],
 },
 { type: 'h3', text: 'Why clinical supervision matters anyway' },
 {
 type: 'p',
 text: 'There is no specific pharmacotherapy for cocaine withdrawal in the way there is for opioids or alcohol. What clinical supervision provides is psychiatric monitoring during the crash window — particularly for suicide risk — sleep support, structured therapy that begins immediately rather than after detox, and the relapse-prevention scaffolding that the eight-week "wall" makes essential.',
 },
 ],
 },
 {
 id: 'cannabis',
 eyebrow: '04 — Cannabis',
 heading: 'A real withdrawal that families and patients consistently dismiss.',
 body: [
 {
 type: 'p',
 text: 'Cannabis withdrawal is real, clinically recognised, and reliably underestimated — in part because the substance is widely framed as non-addictive. For daily long-term users, abstinence produces a recognisable withdrawal syndrome that is uncomfortable enough to drive relapse if not anticipated.',
 },
 { type: 'h3', text: 'Symptoms families will see' },
 {
 type: 'ul',
 items: [
 'Sleep disruption and vivid, often disturbing dreams (most common and persistent)',
 'Loss of appetite and weight loss in the first week',
 'Irritability, anxiety, restlessness, low mood',
 'Headaches, sweating, mild tremor',
 'Cravings, particularly in the evenings and around old use settings',
 ],
 },
 { type: 'h3', text: 'Timeline' },
 {
 type: 'p',
 text: 'Symptoms begin within twenty-four to seventy-two hours of last use, peak between days two and six, and largely resolve over two to three weeks. Sleep disturbance often persists longer. clinical supervision is supportive — sleep support, anxiety management, structured therapy — rather than pharmacological in the way opioid detox is.',
 },
 ],
 },
 {
 id: 'sedatives',
 eyebrow: '05 — sedatives',
 heading: 'The most underestimated dangerous withdrawal in Indian practice.',
 body: [
 {
 type: 'p',
 text: 'Sedative withdrawal — sedative substances — is among the most clinically serious withdrawals in clinical addiction counselling and rehabilitation, and is consistently underestimated because these substances may originally come through a clinical channel. Withdrawal can cause seizures and a clinically unstable state similar to alcohol withdrawal, because both substances act on the same GABA system.',
 },
 { type: 'h3', text: 'What makes it dangerous' },
 {
 type: 'ul',
 items: [
 'Long-term daily use down-regulates GABA; abrupt withdrawal causes hyperexcitability',
 'Withdrawal seizures can occur, particularly with high-dose or short-acting agents (support)',
 'Anxiety, panic, and insomnia rebound severely — often worse than baseline',
 'Perceptual disturbances, depersonalisation, and protracted withdrawal can persist for weeks',
 'Cold-turkey discontinuation is contraindicated for daily long-term users',
 ],
 },
 {
 type: 'p',
 text: 'The standard clinical protocol involves supervised supporting to a longer-acting sedative and reducing dose slowly over weeks rather than days. The pace is patient-specific. This is one of the few withdrawals where doing it slowly under clinical supervision is dramatically safer than doing it quickly.',
 },
 {
 type: 'callout',
 variant: 'warn',
 title: 'A note for families',
 body: 'If a family member has been taking opioid or sedative misuse, or support daily for months — even if originally started — do not stop the supportive care abruptly. The risk includes seizures and severe psychiatric destabilisation. A structured support is the safe path.',
 },
 ],
 },
 {
 id: 'prescription',
 eyebrow: '06 — Prescription drugs',
 heading: 'sedative substances — dependency that started inside a prescription.',
 body: [
 {
 type: 'p',
 text: 'Prescription drug dependency is among the fastest-growing patterns in Indian addiction counselling and rehabilitation, and is often the slowest to be recognised because the substance arrived through a legitimate clinical channel. support and support produce opioid withdrawals; support and support produce sedative-pattern withdrawals. The risk profiles match the underlying chemistry, not the prescription form.',
 },
 {
 type: 'p',
 text: 'supervised monitoring plans for prescription drug dependency are individualised: dose, duration of use, and whether multiple agents are in play all shape the protocol. The clinical priorities are the same as for the corresponding street substances — comfort, safety, and seamless transition into structured therapy.',
 },
 ],
 },
 {
 id: 'home-detox-risks',
 eyebrow: '07 — Home detox',
 heading: 'Why "we’ll just stop at home" usually doesn’t work.',
 body: [
 {
 type: 'p',
 text: 'Most patients who present to our admissions desk have already attempted home detox at least once. The conversations follow a recognisable arc: the patient stopped, the first day was manageable, the second day was hard, the third day produced symptoms severe enough to relapse — and the family interpreted the relapse as a failure of willpower. It is rarely that. Three structural reasons make home detox unreliable.',
 },
 {
 type: 'ul',
 items: [
 'No pharmacological bridge — the body has nothing to soften the transition the substance was masking',
 'No environmental separation — the same triggers, same people, same routines that sustained use are still present',
 'No clinical safety net — for alcohol and sedatives specifically, the clinical risk is real and unsupervised',
 ],
 },
 {
 type: 'p',
 text: 'withdrawal monitoring is not a moral upgrade on home detox. It is a different intervention. It changes the physiology, the environment, and the safety architecture all at once — which is why it works where home detox keeps failing.',
 },
 ],
 },
 ],

 cluster: {
 heading: 'Inside the drug withdrawal cluster.',
 intro:
 'Substance-specific guides for the most common questions families bring into the first call. Each is written with the same editorial care.',
 items: [
 {
 title: 'Withdrawal symptoms by substance — a comparison guide',
 href: '/blog/withdrawal-symptoms-substance-guide',
 blurb:
 'Side-by-side comparison of withdrawal patterns across alcohol, opioids, sedatives, cocaine, and cannabis.',
 status: 'live',
 },
 {
 title: 'What heroin withdrawal actually feels like',
 href: '/blog/heroin-withdrawal-experience',
 blurb:
 'A clinically accurate description for families: the timeline, the symptoms, and why patients describe it as "the worst flu of your life".',
 status: 'upcoming',
 },
 {
 title: 'Cocaine withdrawal symptoms and the "wall"',
 href: '/blog/cocaine-withdrawal-symptoms',
 blurb:
 'Why cocaine withdrawal is psychological more than physical, and why weeks three to eight are the relapse risk window.',
 status: 'upcoming',
 },
 {
 title: 'Marijuana withdrawal symptoms — yes, they are real',
 href: '/blog/marijuana-withdrawal-symptoms',
 blurb:
 'Sleep disruption, vivid dreams, irritability, appetite loss: the recognisable cannabis withdrawal pattern most families dismiss.',
 status: 'upcoming',
 },
 {
 title: 'Sedative withdrawal — the dangerous, underestimated support',
 href: '/blog/sedative-withdrawal',
 blurb:
 'Why support and support withdrawal is clinically serious, and how a supervised support protocol works.',
 status: 'upcoming',
 },
 {
 title: 'support and support — when prescription becomes dependency',
 href: '/blog/support-support-dependency',
 blurb:
 'Two of the most under-recognised opioid dependencies in India. Recognition, withdrawal, and structured exit.',
 status: 'upcoming',
 },
 {
 title: 'Home detox dangers — what families need to understand',
 href: '/blog/home-detox-dangers',
 blurb:
 'The clinical reasons home detox keeps failing, and the substances where home detox is clinically unsafe.',
 status: 'upcoming',
 },
 {
 title: 'Seizure risk during withdrawal — alcohol and sedatives',
 href: '/blog/seizure-risk-during-withdrawal',
 blurb:
 'The two withdrawals that carry seizure risk, what the seizure looks like, and why supervision matters.',
 status: 'upcoming',
 },
 ],
 },

 siblings: [
 {
 title: 'Signs of addiction — the four-part pattern families learn to read',
 href: '/signs-of-addiction',
 blurb: 'The clinical pattern beneath the symptoms, with substance-by-substance breakdowns.',
 },
 {
 title: 'Alcohol withdrawal — timeline, risks, and clinical supervision',
 href: '/alcohol-withdrawal',
 blurb: 'When a heavy drinker stops, the next 96 hours are the clinically serious part.',
 },
 {
 title: 'The withdrawal monitoring process explained',
 href: '/detox-process',
 blurb: 'How a structured detox works, what happens day by day, and why it is the safe path.',
 },
 ],

 treatmentBridge: [
 {
 title: 'Drug addiction treatment',
 href: '/drug-addiction-treatment',
 blurb: 'Multi-substance treatment with substance-specific clinical protocols.',
 },
 {
 title: 'Heroin and smack addiction treatment',
 href: '/heroin-smack-addiction-treatment',
 blurb: 'opioid withdrawal support with extended aftercare.',
 },
 {
 title: 'Cocaine addiction treatment',
 href: '/cocaine-addiction-treatment',
 blurb: 'Stimulant-specific clinical protocol with continued recovery arc.',
 },
 {
 title: 'Prescription drug addiction treatment',
 href: '/prescription-drug-addiction',
 blurb: 'sedative substances — gradual supervised support.',
 },
 {
 title: 'Emergency admission',
 href: '/emergency-admission',
 blurb: 'Same-day admission when the situation cannot wait.',
 },
 ],

 faqs: [
 {
 q: 'Which drug withdrawals are clinically serious?',
 a: 'Sedative withdrawal — sedative substances — is the most clinically serious category in regular clinical practice, with seizure risk comparable to alcohol withdrawal. Long-term high-dose dependency on these supportive care should never be discontinued abruptly. Opioid, cocaine, and cannabis withdrawals are uncomfortable but rarely life-threatening in an otherwise healthy adult.',
 },
 {
 q: 'How long does drug withdrawal last?',
 a: 'Acute symptoms typically run between three and ten days depending on substance and duration of use. Opioid withdrawal peaks at days two to four; cannabis at days two to six; cocaine within the first week, with a longer psychological tail. A second phase — post-acute withdrawal — involving low mood, sleep disruption, and cravings can persist for weeks regardless of substance.',
 },
 {
 q: 'Why does the patient relapse during withdrawal?',
 a: 'Most withdrawal-phase relapses are not failures of willpower — they are the patient escaping unmanaged symptoms. clinical supervision that controls pain, anxiety, vomiting, and sleep disruption removes the immediate driver of the relapse. This is the clinical reason withdrawal monitoring has dramatically better completion rates than home attempts.',
 },
 {
 q: 'Is support just replacing one drug with another?',
 a: 'Pharmacologically support is an opioid, but the relevant clinical fact is that it acts on opioid receptors without producing the rewarding "high" of heroin or smack. It blunts withdrawal, reduces craving, and stabilises the patient enough to remain in treatment. supervised correctly, it is a bridge out of dependency rather than a substitute for it.',
 },
 {
 q: 'Can cocaine withdrawal really cause suicidal thoughts?',
 a: 'Yes. The dopamine crash that follows cessation produces a profound anhedonia and low mood that can reach genuine clinical depression in the first one to two weeks. Suicide risk in the early withdrawal window is real, which is why psychiatric monitoring during cocaine detox is non-negotiable.',
 },
 {
 q: 'Is marijuana withdrawal really a clinical thing?',
 a: 'Yes. Cannabis withdrawal is recognised in the standard diagnostic manuals and presents with sleep disruption, irritability, appetite loss, and craving in daily long-term users. It is rarely dangerous, but it is uncomfortable enough to reliably drive relapse if not anticipated and supported.',
 },
 {
 q: 'What if my family member is using more than one drug?',
 a: 'Poly-substance dependency is common, and the protocol is sequenced rather than parallel. The most clinically risky withdrawal — typically sedatives or alcohol — is stabilised first, with the others supervised in sequence. A clinical assessment determines the order; this is one of the situations where home detox is unambiguously unsafe.',
 },
 {
 q: 'How soon should we call the admissions desk?',
 a: 'Call before any planned attempt to stop, and immediately if withdrawal symptoms have already begun. The most useful conversation happens while there is still time to plan the withdrawal monitoring properly. Once vomiting, tremor, or seizures are present, the situation has moved into the emergency window.',
 },
 ],
};
