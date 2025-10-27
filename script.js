window.onload = () => {
  const intro = document.getElementById("intro");
  const loading = document.getElementById("loading");
  const passwordScreen = document.getElementById("passwordScreen");
  const main = document.getElementById("main");
  const checkPassword = document.getElementById("checkPassword");
  const wrongPass = document.getElementById("wrongPass");
  const openEnvelope = document.getElementById("openEnvelope");
  const song = document.getElementById("song");
  const book = document.getElementById("book");
  const endMessage = document.getElementById("endMessage");
  const addLetter = document.getElementById("addLetter");

  setTimeout(() => {
    intro.style.display = "none";
    loading.classList.remove("hidden");
  }, 2000);

  setTimeout(() => {
    loading.style.display = "none";
    passwordScreen.classList.remove("hidden");
  }, 5000);

  checkPassword.onclick = () => {
    if (document.getElementById("passwordInput").value === "june16") {
      passwordScreen.style.display = "none";
      main.classList.remove("hidden");
    } else {
      wrongPass.classList.remove("hidden");
    }
  };

  openEnvelope.onclick = () => {
    document.getElementById("envelope").style.display = "none";
    song.play();
    book.classList.remove("hidden");
  };

  const letters = [
    "To my dearest Prateek — you are my calm and my chaos, my laughter and my peace. 💙",
    "Every time I see you smile, my heart feels home.",
    "You taught me what love feels like — warm, silly, and endless.",
    "Even when we’re apart, I carry you in every heartbeat.",
    "You are my favourite ‘first’ of everything, and I want you to be my last of everything too.",
    "You make the simplest moments feel like forever.",
    "There’s no world where I wouldn’t choose you again.",
    "You are my peace after every storm.",
    "When I look at you, I see every wish I ever made.",
    "You are my love story come true. 💙",
    "With you, every ordinary day turns magical.",
    "I fall in love with you a little more every single day.",
    "You’re my safest place and my sweetest adventure.",
    "I still remember our first kiss — time just stopped.",
    "You’re the reason I believe in love’s forever.",
    "Your love feels like home — warm, calm, and real.",
    "I never knew love could be this gentle until you.",
    "You make me want to be a better person every day.",
    "You’re my favourite chapter in this beautiful life.",
    "With all my heart — yours, Harshita 💙"
  ];

  const container = document.getElementById("pageContainer");
  letters.forEach(text => {
    const page = document.createElement("div");
    page.textContent = text;
    container.appendChild(page);
  });

  addLetter.onclick = () => {
    const text = prompt("Write your new letter here:");
    if (text) {
      const newPage = document.createElement("div");
      newPage.textContent = text;
      container.appendChild(newPage);
    }
  };
};