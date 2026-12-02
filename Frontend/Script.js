 
const WORKER_URL = "YOUR-WORKER-URL";

async function askGemini(question) {
  try {
    statusText.textContent = "THINKING...";
    responseText.textContent = "JARVIS is thinking...";

    const result = await fetch(WORKER_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: question
      })
    });

    if (!result.ok) {
      throw new Error("AI request failed");
    }

    const data = await result.json();

    const answer =
      data.reply ||
      data.response ||
      data.answer;

    if (!answer) {
      throw new Error("No answer received");
    }

    speak(answer);

    statusText.textContent = "SYSTEM ONLINE";

  } catch (error) {
    console.error(error);

    responseText.textContent =
      "Sorry sir, I could not connect to my AI brain.";

    statusText.textContent = "AI CONNECTION ERROR";
  }
}
const WORKER_URL = "YOUR-WORKER-URL";

async function askGemini(question) {
  try {
    statusText.textContent = "THINKING...";
    responseText.textContent = "JARVIS is thinking...";

    const result = await fetch(WORKER_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: question
      })
    });

    if (!result.ok) {
      throw new Error("AI request failed");
    }

    const data = await result.json();

    const answer =
      data.reply ||
      data.response ||
      data.answer;

    if (!answer) {
      throw new Error("No answer received");
    }

    speak(answer);

    statusText.textContent = "SYSTEM ONLINE";

  } catch (error) {
    console.error(error);

    responseText.textContent =
      "Sorry sir, I could not connect to my AI brain.";

    statusText.textContent = "AI CONNECTION ERROR";
  }
}

