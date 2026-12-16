const setupEl = document.getElementById("setup");
const deliveryEl = document.getElementById("delivery");
const jokeBtn = document.getElementById("jokeBtn");

async function getNewJoke() {
  jokeBtn.disabled = true;
  jokeBtn.textContent = "Fetching...";
  setupEl.classList.remove("fade-in");
  deliveryEl.classList.remove("fade-in");
  setupEl.textContent = "Thinking of a good one...";
  deliveryEl.textContent = "";

  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.message || "JokeAPI returned an error");
    }

    void setupEl.offsetWidth;
    setupEl.textContent = data.setup;
    deliveryEl.textContent = data.delivery;
    setupEl.classList.add("fade-in");
    deliveryEl.classList.add("fade-in");
  } catch (e) {
    console.log(e.message);
    setupEl.textContent = "Could not load a joke.";
    deliveryEl.textContent = e.message;
  } finally {
    jokeBtn.disabled = false;
    jokeBtn.textContent = "Tell Me Another";
    console.log("API calling Done");
  }
}

jokeBtn.addEventListener("click", getNewJoke);
