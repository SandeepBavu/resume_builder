export async function POST(req: Request) {
  try {
    const body = await req.json()

    if (!body.messages) {
      return Response.json({ error: 'No messages' }, { status: 400 })
    }

    const lastMessage = body.messages[body.messages.length - 1]?.content || ''

    return Response.json({
      answer: `Mock response for: ${lastMessage}`,
    })
  } catch (error) {
    console.error('API ERROR:', error)

    return Response.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}