// Real SimranShri photography. All files live under /public/simranshri/
// and are referenced here so every page uses one canonical path. Swapping an
// asset means replacing the file and (optionally) updating the alt text here.

export const photos = {
 entrance: {
 src: '/simranshri/Entrance.png',
 alt: 'SimranShri Rehabilitation Centre entrance in Noida with the founder and clinical lead welcoming a visitor',
 },
 artActivity: {
 src: '/simranshri/Simranshri_art_activity.jpeg',
 alt: 'Patients at SimranShri seated in a circle during a group art therapy activity',
 },
 counsellingGroup: {
 src: '/simranshri/Simranshri_counselling_session.jpeg',
 alt: 'Group counselling session at SimranShri with a counsellor addressing male patients',
 },
 counsellorOneOnOne: {
 src: '/simranshri/Simranshri_counselor_counselling.jpeg',
 alt: 'One-on-one de-addiction counselling session at SimranShri',
 },
 diwaliHavan: {
 src: '/simranshri/Simranshri_diwali_havan.jpeg',
 alt: 'Patients and staff gathered for a Diwali havan ceremony at SimranShri',
 },
 diwaliPatient: {
 src: '/simranshri/Simranshri_diwali_patient.jpeg',
 alt: 'A patient at SimranShri releasing a sky lantern during Diwali celebrations',
 },
 happyPatients: {
 src: '/simranshri/Simranshri_happy_patients.jpeg',
 alt: 'Group photograph of SimranShri patients holding planted saplings on the terrace',
 },
 mindfulness: {
 src: '/simranshri/Simranshri_mindfulness_class.jpeg',
 alt: 'Mindfulness and sound-bowl session at SimranShri with patients seated on yoga mats',
 },
 rangoli: {
 src: '/simranshri/Simranshri_patients_rangoli.jpeg',
 alt: 'Three patients creating a floral rangoli at SimranShri during festival preparation',
 },
 soberMilestone: {
 src: '/simranshri/Sober_patient_year1.jpeg',
 alt: 'A patient receiving a one-year sobriety recognition at SimranShri',
 },
 newYear: {
 src: '/simranshri/Sober_patient_year1.1.jpeg',
 alt: 'SimranShri patients and staff cutting a New Year cake together',
 },
 vineetSeminar: {
 src: '/simranshri/Vineet_group_seminar.jpeg',
 alt: 'Vineet Sehgal conducting an awareness seminar on substance abuse at a corporate campus',
 },
 roomTwoBeds: {
 src: '/facility/two-beds-room.png',
 alt: 'Two-bed residential room at SimranShri Rehabilitation Centre in Noida',
 },
 roomThreeBeds: {
 src: '/facility/three-beds-room.png',
 alt: 'Three-bed residential room at SimranShri Rehabilitation Centre',
 },
 roomFiveBeds: {
 src: '/facility/five-beds-room.png',
 alt: 'Five-bed shared residential room at SimranShri Rehabilitation Centre',
 },
 facilityCounselling: {
 src: '/facility/counselling-session.png',
 alt: 'Counselling session room at SimranShri Rehabilitation Centre',
 },
 prayerSession: {
 src: '/facility/prayer-session.png',
 alt: 'Prayer and reflection session at SimranShri Rehabilitation Centre',
 },
} as const;

export type PhotoKey = keyof typeof photos;
