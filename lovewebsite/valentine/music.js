document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("bgMusic");

  if (!audio) {
    console.log("Audio not found");
    return;
  }

  const shouldPlay = localStorage.getItem("music");

  if (shouldPlay === "play") {
    audio.play().catch(err => {
      console.log("Play blocked:", err);
    });
  }
});
