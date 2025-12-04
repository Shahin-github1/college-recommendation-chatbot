const members = [
  {
      name: "Ritwicka Majumdar",
      photo: "/static/assets/ritwicka.jpeg",
      email: "ritwickamajumder@gmail.com",
      contact: "+91 98367 75198",
      college: "UEM KOLKATA"
  },
  {
      name: "Shahin Chakraborty",
      photo: "/static/assets/shahin.JPG",
      email: "chakrabortyshahin320@gmail.com",
      contact: "+91 82409 11347",
      college: "UEM KOLKATA"
  },
  {
      name: "Payel Chakraborty",
      photo: "/static/assets/payel.jpeg",
      email: "cpayel141@gmail.com",
      contact: "+91 62907 30152",
      college: "UEM KOLKATA"
  },
  {
      name: "Pramithi Pal",
      photo: "/static/assets/pramithi.jpg",
      email: "pramithi03.pal@gmail.com",
      contact: "+91 98756 08676",
      college: "UEM KOLKATA"
  },
  {
      name: "Mohenish Kumar Mishra",
      photo: "/static/assets/mohenish.jpg",
      email: "mohenishmishra@gmail.com",
      contact: "+91 97482 90909",
      college: "UEM KOLKATA"
  }
];

const chatToggle = document.getElementById("chat-toggle");
const chatBox = document.getElementById("chat-box");
const sendButton = document.getElementById("send-button");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const teamBtn = document.getElementById("toggleTeam");
const teamPage = document.getElementById("team-page");
const mainContent = document.getElementById('main-content');
const modeToggle = document.getElementById("toggleMode");
const voiceBtn = document.querySelector("#voice-button");

let showingTeam = false;
let dark = false;

chatToggle.addEventListener("click", () => {
  chatBox.classList.toggle("hidden");
});

sendButton.addEventListener("click", async () => {
  const msg = chatInput.value.trim();
  if (msg) {
      appendMessage(msg, "user");

      // Send message to Flask backend
      try {
          const response = await fetch("/chat", {
              method: "POST",
              headers: {
                  "Content-Type": "application/json"
              },
              body: JSON.stringify({ message: msg })
          });
          const data = await response.json();
          appendMessage(data.response, "bot");
      } catch (error) {
          appendMessage("⚠️ Error: Could not contact the server.", "bot");
      }

      chatInput.value = "";
  }
});

chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendButton.click();
  }
});

function appendMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}`;
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

voiceBtn.addEventListener("click", () => {
  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.onresult = event => {
      chatInput.value += event.results[0][0].transcript;
  };
  recognition.start();
});

teamBtn.addEventListener("click", () => {
  showingTeam = !showingTeam;
  teamBtn.textContent = showingTeam ? "Go to Chat" : "Show Team";
  teamPage.classList.toggle("hidden");
  mainContent.classList.toggle('hidden', !teamPage.classList.contains('hidden'));
  // ✅ ADDED LINE
  document.querySelector(".chat-container").classList.toggle("hidden");
  document.body.style.backgroundImage = showingTeam ? "url('/static/assets/team-bg.jpg')" : "url('/static/assets/chat-bg.jpg')";
});

modeToggle.addEventListener("click", () => {
  dark = !dark;
  if (dark) {
  document.body.classList.add("dark-mode");
  document.body.classList.remove("light-mode");
} else {
  document.body.classList.add("light-mode");
  document.body.classList.remove("dark-mode");
}
  modeToggle.textContent = dark ? "Switch to Light Mode" : "Switch to Dark Mode";
});

window.onload = () => {
  document.body.style.backgroundImage = "url('/static/assets/chat-bg.jpg')";

members.forEach(member => {
      const div = document.createElement("div");
      div.className = "team-member";
      div.innerHTML = `
          <img src="${member.photo}" alt="${member.name}" />
          <h3>${member.name}</h3>
          <p><strong>Email:</strong> ${member.email}</p>
          <p><strong>Phone:</strong> ${member.contact}</p>
          <p><strong>College:</strong> ${member.college}</p>
      `;
      teamPage.appendChild(div);
  });

  const emojiBtn = document.querySelector("#emoji-button");
  const emojiPicker = document.querySelector("#native-emoji-picker");

  emojiBtn.addEventListener("click", () => {
      emojiPicker.classList.toggle("hidden");
  });

  emojiPicker.addEventListener("emoji-click", (event) => {
      chatInput.value += event.detail.unicode;
      emojiPicker.classList.add("hidden");
      chatInput.focus();
  });
};