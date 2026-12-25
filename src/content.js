export const links = [
  ['home','Home'], ['about','About'], ['services','What We Do'],
  ['membership','Membership'], ['gallery','Gallery'], ['contact','Contact']
]

export const stats = [
  ['1,200+', 'Active members'], ['18','Certified trainers'],
  ['85+','Equipment units'], ['8','Years in coaching']
]

export const services = [
  ['Strength training','Learn to squat, press and deadlift with a coach who checks your form.'],
  ['Cardio workouts','Build stamina with intervals on the treadmill, bike or rower.'],
  ['Personal coaching','Work one-on-one with a trainer who adjusts each session to your goals.'],
  ['Functional fitness','Practise lifting, carrying and pushing with kettlebells, sleds and ropes.']
]

export const benefits = ['Modern equipment','Certified trainers','Flexible memberships','A friendly training floor']
export const plans = [
  { name: 'Monthly', price: '₹1,499', term: '1 month', extra: 'Introductory gym tour' },
  { name: 'Quarterly', price: '₹3,999', term: '3 months', extra: 'One coaching session' },
  { name: 'Annual', price: '₹11,999', term: '12 months', extra: 'Four coaching sessions' }
]
export const faq = [
  ['What are your opening hours?','We’re open every day from 5 am to 11 pm, including weekends.'],
  ['How do I renew my membership?','Visit reception or message the team on WhatsApp to choose your next term.'],
  ['Can I book personal training?','Yes. Ask us to match you with a coach and arrange a one-on-one session.'],
  ['Where should a beginner start?','Start with a guided tour and a beginner strength session. Your coach will walk you through each lift.'],
  ['Can I try a session first?','Yes. Choose a trial session in the enquiry form and we’ll confirm a time.']
]

export const socials = [
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL],
  ['Facebook', import.meta.env.VITE_FACEBOOK_URL],
  ['YouTube', import.meta.env.VITE_YOUTUBE_URL]
]
const number = import.meta.env.VITE_WHATSAPP_NUMBER
export const chatURL = /^[1-9]\d{7,14}$/.test(number) ? 'https://wa.me/' + number : ''

