import type { PillarPage } from './types';

export const alcoholWithdrawalPillar: PillarPage = {
 slug: 'alcohol-withdrawal',
 title:
 'Alcohol Withdrawal — Timeline, Symptoms, and Why clinical supervision Matters | SimranShri',
 metaDescription:
 'A clinically grounded guide to alcohol withdrawal: hour-by-hour timeline, symptoms by severity, the real risk of seizures and delirium tremens, and why heavy drinkers cannot safely detox at home.',
 keywords: [
 'alcohol withdrawal',
 'alcohol withdrawal timeline',
 'can alcohol withdrawal kill',
 'alcohol withdrawal symptoms',
 'delirium tremens',
 'alcohol withdrawal seizure',
 'alcohol detox at home',
 ],

 schemaType: 'clinicalCondition',
 conditionName: 'Alcohol Withdrawal Syndrome',

 hero: {
 eyebrow: 'Alcohol Withdrawal',
 h1: 'Alcohol withdrawal is the clinically serious part of recovery — and the reason home detox keeps failing.',
 subtitle:
 'For a long-term heavy drinker, the body has adapted around the alcohol. Removing it abruptly leaves the nervous system in a hyper-excitable state that can cause seizures and, in a small but real minority of cases, delirium tremens. This guide explains the timeline, the symptoms families will see, and the clinical supervision that makes withdrawal safe.',
 image: '/cards/new/alcohol-addiction.png',
 imageAlt:
 'A quiet hospital corridor in soft natural light, conveying clinical calm',
 },

 atAGlance: [
 { label: 'Onset', value: '6–12 hours after last drink' },
 { label: 'Peak risk window', value: '24–96 hours' },
 { label: 'Standard clinical protocol', value: 'supervised sedatives + support' },
 { label: 'Home detox safety', value: 'Unsafe for daily heavy drinkers' },
 ],

 directAnswer: {
 question: 'What happens during alcohol withdrawal, and is it dangerous?',
 answer:
 'Alcohol withdrawal begins six to twelve hours after the last drink and peaks between twenty-four and ninety-six hours later. For occasional drinkers, symptoms are uncomfortable but not dangerous. For long-term daily heavy drinkers, the same window carries genuine clinical risk — seizures in three to ten percent of cases, and delirium tremens in three to five percent without clinical supervision. Modern withdrawal monitoring uses supervised sedatives and support to make this window safe; it is the reason home detox keeps failing for serious dependency.',
 },

 sections: [
 {
 id: 'why-dangerous',
 eyebrow: '01 — Why withdrawal is dangerous',
 heading: 'Why alcohol is unusual in how it leaves the body.',
 body: [
 {
 type: 'p',
 text: 'Of the substances families confront in addiction, alcohol is unusual: opioid withdrawal is more painful, but alcohol withdrawal is more dangerous. The difference is neurological. Sustained heavy drinking down-regulates the brain’s GABA inhibitory system and up-regulates excitatory glutamate. The body adapts to the depressant effect by becoming progressively more excitable, so that the net experience feels normal as long as the alcohol is present.',
 },
 {
 type: 'p',
 text: 'When the alcohol is removed abruptly, the depressant effect lifts but the excitable adaptation remains. The nervous system runs hot. Tremor, sweat, anxiety, and rapid pulse appear within hours. In severe cases, the same physiology produces seizures within twenty-four to forty-eight hours and delirium tremens — a state of disorientation, hallucination, and cardiovascular instability — within forty-eight to ninety-six hours. None of this is rare enough to chance.',
 },
 {
 type: 'callout',
 variant: 'warn',
 title: 'Why home detox is unsafe for daily heavy drinkers',
 body: 'Mortality from unmanaged delirium tremens has historically been fifteen to thirty-five percent; with modern clinical monitoring it falls to under five percent. The difference is the clinical supervision, not the willpower. A daily heavy drinker should not attempt withdrawal at home.',
 },
 ],
 },
 {
 id: 'timeline',
 eyebrow: '02 — Timeline',
 heading: 'Hour by hour: what the family will see.',
 body: [
 {
 type: 'p',
 text: 'The timeline is reliable enough across patients that knowing it gives families a useful map. The numbers below describe a long-term daily drinker undergoing unsupervised withdrawal; in a withdrawal monitoring the same biology is present but the symptoms are blunted by supportive care.',
 },
 { type: 'h3', text: '6–12 hours' },
 {
 type: 'p',
 text: 'Mild tremor in the hands, anxiety, sweating, restlessness, mild nausea, headache, and an elevated pulse. Many drinkers recognise this state because it is what the morning drink usually relieves.',
 },
 { type: 'h3', text: '12–24 hours' },
 {
 type: 'p',
 text: 'Symptoms intensify. Tremor becomes coarser; anxiety can escalate to panic. Some patients begin to experience mild perceptual disturbances — the sensation of insects on the skin, or auditory distortions — which are early warning signs that the nervous system is becoming destabilised.',
 },
 { type: 'h3', text: '24–72 hours' },
 {
 type: 'p',
 text: 'The peak risk window for seizures. Three to ten percent of unsupervised heavy drinkers will have a withdrawal seizure in this window. Blood pressure and pulse are significantly elevated. Insomnia is severe. Confusion may begin to appear.',
 },
 { type: 'h3', text: '72–96 hours' },
 {
 type: 'p',
 text: 'In approximately three to five percent of unsupervised cases, delirium tremens develops in this window. Symptoms include severe disorientation, vivid hallucinations, fever, and cardiovascular instability. This is a clinical emergency.',
 },
 { type: 'h3', text: 'Day 5–7' },
 {
 type: 'p',
 text: 'For most patients, acute symptoms begin to subside. Sleep starts to regularise. Appetite returns. The dangerous part of withdrawal is largely behind the patient.',
 },
 { type: 'h3', text: 'Day 7–14 — post-acute' },
 {
 type: 'p',
 text: 'A second phase appears: low mood, intermittent cravings, cognitive dullness, irritability, and disrupted sleep. These post-acute symptoms can persist for weeks. They are not dangerous, but they are the clinical reason structured therapy and family work begin during this window — to give the patient a structured environment in which to ride them out.',
 },
 ],
 },
 {
 id: 'symptoms',
 eyebrow: '03 — Symptoms',
 heading: 'What families will see, organised by system.',
 body: [
 { type: 'h3', text: 'Physical' },
 {
 type: 'ul',
 items: [
 'Tremor (most reliably visible in the hands, especially in the morning)',
 'Sweating, particularly at night and on the face and palms',
 'Elevated pulse and blood pressure',
 'Nausea, vomiting, loss of appetite',
 'Headache, photophobia, generalised weakness',
 ],
 },
 { type: 'h3', text: 'Neurological' },
 {
 type: 'ul',
 items: [
 'Disrupted sleep, vivid dreams, dreams about drinking',
 'Mild perceptual disturbances ("formication" — sensation of insects on skin)',
 'Auditory or visual distortions in moderate withdrawal',
 'Confusion, disorientation, and hallucinations in severe withdrawal',
 'Withdrawal seizures (typically generalised tonic-clonic, 24–48 hours in)',
 ],
 },
 { type: 'h3', text: 'Psychological' },
 {
 type: 'ul',
 items: [
 'Acute anxiety and panic, often disproportionate to context',
 'Irritability and emotional volatility',
 'Difficulty concentrating; intrusive thoughts of drinking',
 'Profound restlessness and inability to settle',
 'Low mood that intensifies in the post-acute phase',
 ],
 },
 ],
 },
 {
 id: 'who-at-risk',
 eyebrow: '04 — Who is at risk',
 heading: 'Who needs withdrawal monitoring, and why "moderate" is not the right yardstick.',
 body: [
 {
 type: 'p',
 text: 'The clinical decision about whether a patient needs withdrawal monitoring is not made on the basis of how the family describes the drinking. It is made on the basis of pattern, duration, and prior withdrawal history. The criteria below are the ones an addiction psychiatrist will use.',
 },
 {
 type: 'ul',
 items: [
 'Daily heavy drinking — typically more than six to eight units per day — for months or years',
 'A history of any prior withdrawal symptom (tremor, anxiety, vomiting on missed doses)',
 'A prior withdrawal seizure or any episode of delirium tremens',
 'Co-occurring clinical illness — particularly liver disease, cardiac disease, or diabetes',
 'Concurrent use of sedatives, opioids, or other depressants',
 'Older age, malnutrition, or significant weight loss',
 ],
 },
 {
 type: 'callout',
 variant: 'teal',
 title: 'A practical rule',
 body: 'If the person needs to drink in the morning to feel normal, they need withdrawal monitoring. Morning drinking is the single most reliable indicator that the body has adapted around the alcohol — and that abrupt removal will produce withdrawal that is not safe to manage at home.',
 },
 ],
 },
 {
 id: 'clinical-care',
 eyebrow: '05 — How clinical supervision manages it',
 heading: 'What a sedative support actually does.',
 body: [
 {
 type: 'p',
 text: 'The standard-of-care protocol for alcohol withdrawal uses sedatives on a supervised monitoring plan. sedatives act on the same GABA system that the alcohol acted on, producing a controlled, gradual handoff. The patient does not feel "high"; they feel stable. The dose is high at the start of detox — enough to suppress the hyperactivity that causes seizures — and steps down over five to ten days.',
 },
 {
 type: 'p',
 text: 'Alongside the support, three other clinical priorities are continuous. support is supplemented because heavy drinkers are almost universally deficient and untreated deficiency causes Wernicke’s encephalopathy. Hydration and electrolytes are managed because acute withdrawal disrupts both. Vital signs and a withdrawal-severity score are checked every four to six hours through the acute window so that doses can be titrated to the actual physiology rather than to a textbook.',
 },
 {
 type: 'p',
 text: 'Done well, the patient experiences withdrawal as uncomfortable but not dangerous. Tremor is muted. Sleep is preserved. Anxiety is controlled. The patient remains conscious and oriented throughout, which is also what makes the transition into structured therapy at the end of detox seamless rather than wrenching.',
 },
 {
 type: 'callout',
 variant: 'info',
 title: 'How this looks at SimranShri',
 body: 'Detox at SimranShri is psychiatrist-led with twenty-four-hour monitoring. Vitals and CIWA-Ar withdrawal scores are checked through the acute window; sedative dose is titrated in real time. The patient moves into structured therapy in week two without re-admission, because detox and the main programme are continuous within the same facility.',
 },
 ],
 },
 {
 id: 'first-week-family',
 eyebrow: '06 — What families experience',
 heading: 'The first week from the family’s side.',
 body: [
 {
 type: 'p',
 text: 'Most families ask, reasonably, what they will see and hear in the first week. The honest answer is: not very much, by design. During detox, the patient is largely resting and receiving clinical supervision. Phone access is restricted because the patient needs sleep more than they need conversation. Family updates come daily through the care coordinator — vitals, mood, intake, sleep — but the patient is not on calls.',
 },
 {
 type: 'p',
 text: 'This restraint is not a policy of distance. It is the clinical reality that most patients in acute withdrawal feel weak, shaky, and emotionally raw, and do not want to be seen in that state by the people who love them. By day five to seven, the patient stabilises enough to begin structured therapy and family sessions — usually starting in week two — open as soon as the patient is ready to engage.',
 },
 ],
 },
 ],

 cluster: {
 heading: 'Inside the alcohol withdrawal cluster.',
 intro:
 'Substance-specific guides for the most common questions families bring into the first call. Each is written with the same editorial care.',
 items: [
 {
 title: 'What happens during alcohol detox — a guide for families',
 href: '/blog/what-happens-during-alcohol-detox',
 blurb:
 'The withdrawal monitoring process explained without jargon: timeline, protocol, what the family will see in the first week.',
 status: 'live',
 },
 {
 title: 'Alcohol withdrawal timeline — hour by hour',
 href: '/blog/alcohol-withdrawal-timeline',
 blurb:
 'A more detailed hour-by-hour breakdown for families who want to know exactly what to expect when.',
 status: 'upcoming',
 },
 {
 title: 'Can alcohol withdrawal kill? An honest answer',
 href: '/blog/can-alcohol-withdrawal-kill',
 blurb:
 'Yes, in a small but real minority of unsupervised cases. Why, when, and how clinical supervision reduces the risk to near zero.',
 status: 'upcoming',
 },
 {
 title: 'Delirium tremens — the dangerous minority case',
 href: '/blog/delirium-tremens-explained',
 blurb:
 'Who is at risk, when it appears, and why it is the single most important reason for clinical supervision.',
 status: 'upcoming',
 },
 {
 title: 'Withdrawal seizures — what families should know',
 href: '/blog/alcohol-withdrawal-seizures',
 blurb:
 'When seizures appear, what they look like, and why they are not the same as epilepsy.',
 status: 'upcoming',
 },
 {
 title: 'Sleeping problems during alcohol detox — and why they pass',
 href: '/blog/sleep-problems-alcohol-detox',
 blurb:
 'Sleep disruption is one of the most distressing parts of early withdrawal. The clinical reason it happens, and how it resolves.',
 status: 'upcoming',
 },
 {
 title: 'Withdrawal symptoms by substance — a comparison',
 href: '/blog/withdrawal-symptoms-substance-guide',
 blurb:
 'Alcohol, opioids, sedatives, cocaine, cannabis: substance-specific timelines and what clinical supervision manages.',
 status: 'live',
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
 title: 'Drug withdrawal — substance by substance',
 href: '/drug-withdrawal',
 blurb: 'Heroin, cocaine, marijuana, prescription drugs: how withdrawal differs and what clinical supervision it requires.',
 },
 {
 title: 'The withdrawal monitoring process explained',
 href: '/detox-process',
 blurb: 'How a structured detox works, what happens day by day, and why it is the safe path.',
 },
 ],

 treatmentBridge: [
 {
 title: 'Alcohol addiction treatment',
 href: '/alcohol-addiction-treatment',
 blurb: 'Government approved residential alcohol rehabilitation, family therapy, continued aftercare.',
 },
 {
 title: 'withdrawal monitoring program',
 href: '/detox-program-india',
 blurb: 'Psychiatrist-led, 24×7 monitored withdrawal monitoringification.',
 },
 {
 title: 'Withdrawal management',
 href: '/withdrawal-management',
 blurb: 'Substance-specific withdrawal protocols under continuous clinical supervision.',
 },
 {
 title: 'Emergency admission',
 href: '/emergency-admission',
 blurb: 'When withdrawal has already begun and the situation cannot wait.',
 },
 ],

 faqs: [
 {
 q: 'How long does alcohol withdrawal last?',
 a: 'Acute alcohol withdrawal typically lasts five to seven days, with the highest clinical risk concentrated in the first ninety-six hours. A second phase — post-acute withdrawal — involves low mood, sleep disruption, and intermittent cravings, and can persist for several weeks. The dangerous part is short; the uncomfortable part is longer.',
 },
 {
 q: 'Can alcohol withdrawal really kill someone?',
 a: 'Yes, though it is uncommon and overwhelmingly preventable with clinical supervision. Mortality from unmanaged delirium tremens has historically been fifteen to thirty-five percent; with modern hospital-level management it falls to under five percent. The relevant population is daily heavy drinkers attempting unsupervised withdrawal — not occasional drinkers stopping for a week.',
 },
 {
 q: 'Why can’t we just do this at home with rest and fluids?',
 a: 'Rest and fluids do not change the underlying neurological hyperexcitability that drives withdrawal seizures and delirium tremens. The sedative support does — by acting on the same GABA system the alcohol was acting on, providing a controlled handoff. Without that pharmacology, the body has nothing to bridge the transition.',
 },
 {
 q: 'How long does the patient stay in detox before therapy starts?',
 a: 'Detox typically runs five to seven days. Structured therapy and family sessions begin in week two, as soon as the patient is clinically stable and able to engage. At structured residential facilities, detox and the main programme are continuous within the same admission — there is no discharge in between.',
 },
 {
 q: 'Will the patient be in pain during detox?',
 a: 'With proper clinical monitoring, no. Tremor, anxiety, and sleep disruption are blunted by the sedative support; nausea is managed with anti-emetics; nutrition and hydration are continuous. The patient describes the experience as uncomfortable rather than painful — and importantly, not dangerous.',
 },
 {
 q: 'Can family visit during detox?',
 a: 'Visits are restricted during the acute phase, generally for the first five to seven days, because the patient needs continuous rest and monitoring. Daily updates are provided by the care coordinator. Structured family sessions begin in week two when the patient is clinically stable and able to engage.',
 },
 {
 q: 'What if the patient has tried to stop before and felt fine?',
 a: 'A previous mild withdrawal does not predict the next one. Withdrawal severity tends to escalate with repeated cycles — a phenomenon called "kindling" — so a patient who tolerated a previous attempt at home can have a more severe withdrawal the next time. Past tolerance is not future safety.',
 },
 {
 q: 'How do we know when to call?',
 a: 'Call before the next attempted stop, not after withdrawal symptoms have begun. The most useful conversation happens while the patient is still drinking and the family is planning. Once tremor, vomiting, or seizures have appeared, the situation has moved from planning to emergency — call our 24×7 admissions desk in either case.',
 },
 ],
};
