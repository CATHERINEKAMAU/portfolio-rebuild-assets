/* Taken from the Solform case study PDF. */
export const palette = [
  { name: 'Forest', hex: '#1D9E75', ink: '#2C2C2A' }, { name: 'Sage', hex: '#9FE1CB', ink: '#2C2C2A' },
  { name: 'Sunrise', hex: '#EF9F27', ink: '#2C2C2A' }, { name: 'Warm sand', hex: '#FAC775', ink: '#2C2C2A' },
  { name: 'Linen', hex: '#F1EFE8', ink: '#2C2C2A' }, { name: 'Bark', hex: '#2C2C2A', ink: '#F1EFE8' },
]
export const voice = [
  ['Warm, not saccharine', 'Like a friend cheering you on, never preachy.'],
  ['Honest, not harsh', 'Acknowledges hard days without toxic positivity.'],
  ['Inclusive, not watered-down', 'Every body, every pace, every starting point.'],
  ['Motivating, not pressuring', 'Inspires through possibility, not fear or guilt.'],
]
export const pillars = [
  { name: 'Move with us', pct: 30, text: 'Workout content framed as invitation, not performance.', bg: '#1D9E75' },
  { name: 'Real people, real stories', pct: 25, text: 'Community spotlights and member journeys.', bg: '#EF9F27' },
  { name: 'Mindset & wellness education', pct: 20, text: 'Short, myth-busting content on rest and recovery.', bg: '#9FE1CB' },
  { name: 'Community moments', pct: 15, text: 'Behind the scenes, challenges and celebration posts.', bg: '#FAC775' },
  { name: 'Brand voice & values', pct: 10, text: 'Opinion pieces and anti-hustle takes.', bg: '#F1EFE8' },
]
type Post = [day: string, pillar: string, idea: string, format: string]
export const weeks: { name: string; posts: Post[] }[] = [
  { name: 'Launch', posts: [
    ['D1', 'Values', 'Brand launch: ‘We don’t do before-and-afters’', 'Reel + carousel'],
    ['D2', 'Move', '5-min morning stretch in your pyjamas', 'Reel, lo-fi'],
    ['D3', 'Stories', 'Meet Amara: why she kept quitting the gym', 'Quote + caption'],
    ['D4', 'Education', 'Why consistency beats intensity: 3 points', 'Edu carousel'],
    ['D5', 'Community', '‘What stopped you working out?’ poll', 'Story + feed'] ] },
  { name: 'Build trust', posts: [
    ['D8', 'Move', '10-min low-impact full body workout', 'Reel'],
    ['D9', 'Education', 'Rest days aren’t optional: muscle science', 'Talking head'],
    ['D10', 'Stories', 'Meet Tariq: back to movement post-injury', 'Short testimonial'],
    ['D11', 'Move', '3 moves to release shoulder tension at a desk', 'Carousel'],
    ['D12', 'Values', '‘Fitness culture taught us to earn our rest’', 'Text Reel'] ] },
  { name: 'Challenge', posts: [
    ['D15', 'Community', '21-day challenge announcement', 'Launch graphic + Reel'],
    ['D16', 'Move', 'Challenge Day 1: ‘15 mins, that’s all’', 'Reel'],
    ['D17', 'Education', 'The 21-day habit myth, evidence-based', 'Edu carousel'],
    ['D18', 'Stories', '‘Why I almost didn’t sign up’', 'Quote graphic'],
    ['D19', 'Community', 'Challenge Day 5 check-in: comment drop', 'Story + feed'] ] },
  { name: 'Celebrate', posts: [
    ['D22', 'Move', 'Harder version of Day 1: ‘notice the difference?’', 'Reel'],
    ['D23', 'Values', '‘We measure success differently here’', 'Text Reel'],
    ['D24', 'Stories', 'Community mid-point check-in, in their words', 'Short video'],
    ['D25', 'Education', 'What 2 weeks of movement does to sleep & mood', 'Carousel'],
    ['D26', 'Community', 'Month 1 recap: this community showed up', 'Reel collage'] ] },
]
export const captions = [
  { tab: 'Move with us', where: 'Reel caption, Instagram + TikTok', lines: ['Nobody woke up this morning feeling like a fitness model.', 'But you opened this app anyway. That’s the whole thing.', 'Here’s a 5-minute stretch to ease you in: no mat, no equipment, no performance required.', 'Save this for tomorrow morning. Or right now.'] },
  { tab: 'Education', where: 'Carousel intro, Instagram', lines: ['Rest days are not a reward for working hard enough.', 'They’re part of the work.', 'Swipe to see exactly what your body is doing on your ‘off’ days.'] },
  { tab: 'Community', where: 'Challenge post, Instagram + TikTok', lines: ['The Solform 21-Day Challenge starts Monday.', 'Here’s what it is: 15 minutes of intentional movement, every day, for 21 days.', 'Comment ‘I’m in’ and we’ll send you the details. No catch. No fee. Just community.'] },
  { tab: 'Humour', where: 'TikTok', lines: ['Things I have personally used as an excuse to not work out:', 'it’s raining / I already showered / Mercury is in retrograde / I had a big lunch in 2019', 'The workout you do in socks on a Tuesday with zero motivation still counts.'] },
]
