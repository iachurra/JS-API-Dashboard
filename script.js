// API #1 - Random Dog Generator

const btn = document.getElementById('dog-btn');
btn.addEventListener('click', getDogImage);

function getDogImage() {
  console.log("Button works!");
  const out = document.getElementById('dog-output');
  out.textContent = "Dog placeholder 🐶";
}

async function getDogImage(){
  console.log("Fetching dog image...");

  //1. fetch data from the Dog API
  const response = await fetch('https://dog.ceo/api/breeds/image/random');
  const data = await response.json();
  console.log("Full response object:", data);

  //2. grab the container by ID
  const dogContainer = document.getElementById('dog-output');

  //3. clear the old image
  dogContainer.innerHTML = '';

  //4. create new <img>
  const img = document.createElement('img');
  img.src = data.message; // the image URL
  img.alt = 'random dog';

  //5. add it into the container
  dogContainer.appendChild(img);

  console.log("New random dog loaded");
}

// API #2 - Random Cat Generator

async function getCatImage(){
  // console.log click
  console.log ("Cat button clicked");

  //1. fetch data from Cat API
  const response = await fetch('https://api.thecatapi.com/v1/images/search');
  const data = await response.json();
  console.log(data) // what data am i pulling

  //2. grab the container by ID
  const catContainer = document.getElementById('cat-output');

  //3. clear the old image data
  catContainer.innerHTML = '';

  //4. create new <img>
  const img = document.createElement('img');
  img.src = data[0].url; // key value for this api = url
  img.alt = 'random cat';

  //5. add it into the container
  catContainer.appendChild(img);

 console.log("New random cat loaded");
}

// API #3 - Weather API

async function getWeather() {
  console.log("Weather button clicked");

  // Request current weather for San Francisco and show it
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph"
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.log("Weather data:", data);

    // The API returns current weather under `current_weather` with keys `temperature` and `windspeed`
    const cw = data.current_weather || {};
    const temp = cw.temperature;
    const wind = cw.windspeed;

    // Render with createElement
    const box = document.getElementById("weather-output");
    if (!box) return console.warn('No #weather-output element found'); //optional: safeguard practice 
    box.innerHTML = "";
    const title = document.createElement("p");
    title.textContent = "San Francisco, CA";
    const t = document.createElement("p");
    t.textContent = `Temperature: ${temp} °F`;
    const w = document.createElement("p"); 
    w.textContent = `Wind: ${wind} mph`;
    box.appendChild(title);
    box.appendChild(t);
    box.appendChild(w);
  } catch (err) {
    console.error("Failed to load weather:", err);
    const box = document.getElementById("weather-output");
    if (box) box.textContent = "Weather data unavailable";
  }
}

// API #4 - Currency Rates

async function convertCurrency() {
  // input values
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const amount = document.getElementById("amountCurrency").value;

  const url = `https://v6.exchangerate-api.com/v6/81badcfd50b5964b19ce377d/pair/${from}/${to}`; //inputs from user

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("API Response:", data);

    //extract conversion rate
    const conversionRate = data.conversion_rate;

    //multiple by user amount
    const convertedAmount = (amount * conversionRate).toFixed(2);

    //display results
    const output = document.getElementById("currency-output");
    output.textContent = `${amount} ${from} = ${convertedAmount} ${to}`;
  }

  catch (error) {
    console.error("error converting currency:", error);
  }
}

// API #5 - Trending Movie

async function getMovies() {
  const input = document.getElementById('movieTitle');
  const output = document.getElementById("movies-output");
  const apiKey = "3d45b365";

  const title = (input && input.value ? input.value : '').trim(); // & if and statement to avoid errors
  if (!title) {
    output.textContent = "please enter a movie title"; //
    return;
  }

output.textContent = "Loading...";


try {
  const url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.Response === "True") {
    output.innerHTML = `
      <h3>${data.Title} (${data.Year})</h3>
      <p><strong>Director:</strong> ${data.Director}</p>
      <p><strong>Genre:</strong> ${data.Genre}</p>
      <p><strong>Plot:</strong> ${data.Plot}</p>
      <img src="${data.Poster !== "N/A" ? data.Poster : ''}" alt="Poster of ${data.Title}" style="max-width:200px;">
    `;
  } else {
    output.textContent = `Movie not found: ${data.Error}`;
  }

}

catch (error) {
  console.error("Error fetching movie data:", error);
  output.textContent = "An error occurred while fetching movie data.";
}
}

// API #6 - GitHub User Info

async function getGitHubUser() {
  const input = document.getElementById('githubUsername');
  const output = document.getElementById('github-output');

  const username = (input && input.value ? input.value : '').trim();
  if (!username) {
    output.textContent = "Please enter a GitHub username";
    return;
  }

  output.textContent = "Loading...";

  try {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    const response = await fetch(url);
    if (response.status === 404) {
      output.textContent = "User not found";
      return;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    output.innerHTML = `
      <h3>${data.login}</h3>
      <p><strong>Name:</strong> ${data.name || 'N/A'}</p>
      <p><strong>Bio:</strong> ${data.bio || 'N/A'}</p>
      <p><strong>Public Repos:</strong> ${data.public_repos}</p>
      <p><strong>Followers:</strong> ${data.followers}</p>
      <p><strong>Following:</strong> ${data.following}</p>
      <img src="${data.avatar_url}" alt="Avatar of ${data.login}" style="max-width:150px; border-radius:75px;">
      <p><a href="${data.html_url}" target="_blank">View Profile on GitHub</a></p>
    `;
  } catch (error) {
    console.error("Error fetching GitHub user data:", error);
    output.textContent = "An error occurred while fetching user data.";
  }
}

// API #7 - Random Joke Generator

async function getJoke() {
  const output = document.getElementById('joke-output');
  output.textContent = "Loading...";

  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    output.innerHTML = `
      <p><strong>${data.setup}</strong></p>
      <p>${data.punchline}</p>
    `;
  } catch (error) {
    console.error("Error fetching joke:", error);
    output.textContent = "An error occurred while fetching a joke.";
  }
} 

// API #8 - Anime Search

async function searchAnime() {
  const query = document.getElementById('anime-search').value.trim();
  const output = document.getElementById('anime-output');
  output.textContent = "Loading...";

  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${query}&limit=5`)
    const data = await response.json();
    console.log("Public APIs data:", data);

    if (data.data && data.data.length === 0) {
      output.textContent = "No anime found.";
      return;
    }

    const animes = data.data;

    output.innerHTML = animes.map(anime => `
      <div style="margin-bottom:1rem; text-align:left;">
        <h3>${anime.title}</h3>
        <img src="${anime.images.jpg.image_url}" alt="${anime.title}" style="max-width:100px;">
        <p><strong>Type:</strong> ${anime.type}</p>
        <p><strong>Episodes:</strong> ${anime.episodes || 'N/A'}</p>
        <p><strong>Score:</strong> ${anime.score || 'N/A'}</p>
        <a href="${anime.url}" target="_blank">More Info</a>
      </div>
    `).join('');
  } catch (error) {
    console.error("Error searching public APIs:", error);
    output.textContent = "An error occurred while searching for APIs.";
  }
}