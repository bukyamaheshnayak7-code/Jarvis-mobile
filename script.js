 
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const responseText = document.getElementById("response");
const voiceStatus = document.getElementById("voiceStatus");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition;
let listening = false;

function speak(message) {
  speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(message);

  speech.lang = "en-IN";
  speech.rate = 1;
  speech.pitch = 0.85;

  speech.onend = () => {
    if (!listening) {
      statusText.textContent = "SYSTEM ONLINE";
    }
  };

  speechSynthesis.speak(speech);

  responseText.textContent = message;
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    listening = true;

    statusText.textContent = "LISTENING...";
    voiceStatus.textContent = "ACTIVE";

    document.body.classList.add("listening");
  };

  recognition.onresult = (event) => {
    const command =
      event.results[0][0].transcript.toLowerCase();

    responseText.textContent = "You said: " + command;

    processCommand(command);
  };

  recognition.onerror = (event) => {
    statusText.textContent = "VOICE ERROR";
    responseText.textContent =
      "Please allow microphone access and try again.";

    console.error(event.error);
  };

  recognition.onend = () => {
    listening = false;

    document.body.classList.remove("listening");

    voiceStatus.textContent = "READY";

    if (statusText.textContent === "LISTENING...") {
      statusText.textContent = "SYSTEM ONLINE";
    }
  };

} else {
  statusText.textContent = "VOICE NOT SUPPORTED";
  responseText.textContent =
    "Please use a browser that supports voice recognition.";
}

function startListening() {
  if (!recognition) {
    speak("Voice recognition is not supported.");
    return;
  }

  if (listening) return;

  try {
    recognition.start();
  } catch (error) {
    console.error(error);
  }
}

function stopListening() {
  if (recognition && listening) {
    recognition.stop();
  }

  speechSynthesis.cancel();

  listening = false;

  document.body.classList.remove("listening");

  statusText.textContent = "SYSTEM ONLINE";
  voiceStatus.textContent = "READY";
}

function processCommand(command) {

  if (
    command.includes("hello") ||
    command.includes("hi jarvis")
  ) {
    speak("Hello sir. I am ready to assist you.");
  }

  else if (command.includes("your name")) {
    speak("My name is Jarvis, your personal assistant.");
  }

  else if (command.includes("time")) {
    const time = new Date().toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    );

    speak("The current time is " + time);
  }

  else if (command.includes("date")) {
    const date = new Date().toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

    speak("Today's date is " + date);
  }

  else if (command.includes("open youtube")) {
    speak("Opening YouTube.");

    window.open(
      "https://www.youtube.com",
      "_blank"
    );
  }

  else if (command.includes("open google")) {
    speak("Opening Google.");

    window.open(
      "https://www.google.com",
      "_blank"
    );
  }

  else if (command.includes("open github")) {
    speak("Opening GitHub.");

    window.open(
      "https://github.com",
      "_blank"
    );
  }

  else if (command.includes("how are you")) {
    speak("I am functioning properly. Thank you.");
  }

  else if (command.includes("stop")) {
    stopListening();
    speak("Voice assistant stopped.");
  }

  else {
    speak(
      "Sorry sir. I do not understand that command yet."
    );
  }
}

speakBtn.addEventListener("click", startListening);
stopBtn.addEventListener("click", stopListening);
