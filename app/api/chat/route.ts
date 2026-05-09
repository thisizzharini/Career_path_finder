export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    // ✅ Check API key
    if (!process.env.OPENROUTER_API_KEY) {
      return Response.json({
        message: "API key missing",
      })
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",

        // 🔥 REQUIRED HEADERS
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "CareerPath AI",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3-8b-instruct",
        messages: [
          {
            role: "system",
            content: "You are a smart AI career assistant.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    })

    const data = await response.json()

    console.log("DEBUG:", data)

    // ❌ API ERROR
    if (!response.ok) {
      return Response.json({
        message: data.error?.message || "API request failed",
      })
    }

    // ❌ NO RESPONSE
    if (!data.choices || data.choices.length === 0) {
      return Response.json({
        message: "No response from AI",
      })
    }

    // ✅ SUCCESS
    const text =
      data.choices[0]?.message?.content || "Empty response"

    return Response.json({
      message: text,
    })

  } catch (error: any) {
    console.error("SERVER ERROR:", error)

    return Response.json({
      message: "Server error",
    })
  }
}