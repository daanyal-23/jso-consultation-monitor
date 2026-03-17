import type { NextApiRequest, NextApiResponse } from 'next'

function randomScore(base = 70, variance = 20) {
  return Math.floor(base + Math.random() * variance)
}

function getQualityTier(avg: number) {
  if (avg >= 90) return 'Excellent'
  if (avg >= 75) return 'Good'
  if (avg >= 60) return 'Needs Improvement'
  return 'Flagged'
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const { messages } = req.body

  // Engagement heuristic based on candidate response length
  const candidateMessages = messages.filter((m: any) => m.role === 'candidate')
  const avgLength =
    candidateMessages.reduce((acc: number, m: any) => acc + m.content.length, 0) /
    (candidateMessages.length || 1)

  let engagementBase = avgLength < 20 ? 65 : 75

  const professionalism = randomScore(75, 20)
  const tone = randomScore(75, 20)
  const engagement = randomScore(engagementBase, 20)

  const avg = (professionalism + tone + engagement) / 3

  return res.status(200).json({
    overall_professionalism: professionalism,
    tone_consistency: tone,
    candidate_engagement: engagement,
    quality_tier: getQualityTier(avg),
    what_went_well:
      'The consultation maintained a generally professional tone with relevant guidance provided.',
    friction_points:
      'Some responses lacked specificity, which briefly affected candidate engagement.',
    coaching_note:
      'Provide more structured and role-specific recommendations to improve clarity and engagement.',
    candidate_action_items: [
      'Add measurable achievements to your CV',
      'Include 1–2 relevant AI/ML projects',
      'Update LinkedIn profile with current skills'
    ],
    session_summary:
      'The session demonstrated moderate engagement with a professional tone. With more specific and structured responses, overall consultation effectiveness can improve further.'
  })
}