export async function POST(req: Request) {
  try {
    // mock parsing for now
    return Response.json({
      text: 'Mock resume content parsed successfully',
    })
  } catch (error) {
    return Response.json(
      { error: 'Parsing failed' },
      { status: 500 }
    )
  }
}