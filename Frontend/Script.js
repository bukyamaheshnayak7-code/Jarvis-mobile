 export default {
  async fetch(request, env) {
    const origin = "https://bukyamaheshnayak7-code.github.io";

    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Use POST to send a question." }),
        { status: 405, headers }
      );
    }

    try {
      const { question } = await request.json();

      if (!question || typeof question !== "string") {
        return new Response(
          JSON.stringify({ error: "Please send a question." }),
          { status: 400, headers }
        );
      }

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [{
              role: "user",
              parts: [{ text: question }]
            }]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return new Response(
          JSON.stringify({
            error: data.error?.message || "Gemini request failed."
          }),
          { status: 502, headers }
        );
      }

      const answer =
        data.candidates?.[0]?.content?.parts
          ?.map(part => part.text || "")
          .join("") || "I could not generate a response.";

      return new Response(
        JSON.stringify({ answer }),
        { headers }
      );

    } catch (error) {
      return new Response(
        JSON.stringify({ error: "Could not connect to Gemini." }),
        { status: 500, headers }
      );
    }
  }
};
