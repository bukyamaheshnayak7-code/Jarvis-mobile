 
async function processCommand(command) {
  const text = command.trim().toLowerCase();

  if (!text) return;

  // 1. Stop speaking
  if (
    text.includes("stop speaking") ||
    text === "stop"
  ) {
    speechSynthesis.cancel();
    responseText.textContent = "JARVIS stopped.";
    statusText.textContent = "SYSTEM ONLINE";
    return;
  }

  // 2. Open websites
  if (text.includes("open youtube")) {
    speak("Opening YouTube.");
    window.open("https://www.youtube.com", "_blank");
    return;
  }

  if (text.includes("open github")) {
    speak("Opening GitHub.");
    window.open("https://github.com", "_blank");
    return;
  }

  if (text.includes("open google")) {
    speak("Opening Google.");
    window.open("https://www.google.com", "_blank");
    return;
  }

  // 3. Search Google
  if (text.startsWith("search google for ")) {
    const query = command.slice(
      "search google for ".length
    );

    speak("Searching Google for " + query);

    window.open(
      "https://www.google.com/search?q=" +
      encodeURIComponent(query),
      "_blank"
    );

    return;
  }

  // 4. Tell the time
  if (text.includes("time")) {
    const time = new Date().toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    );

    speak("The current time is " + time);
    return;
  }

  // 5. Tell the date
  if (text.includes("date")) {
    const date = new Date().toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

    speak("Today's date is " + date);
    return;
  }

  // 6. Send all other questions to Gemini
  await askGemini(command);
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
