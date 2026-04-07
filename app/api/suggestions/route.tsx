export async function POST(req: Request) {
  return Response.json({
    questions: [
      'Does candidate have leadership experience?',
      'Any employment gaps?',
      'Longest tenure?',
      'Senior level fit?',
    ],
  })
}