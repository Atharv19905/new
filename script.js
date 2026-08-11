// WEATHER

async function getWeather() {

    const city =
        document.getElementById("city").value;

    const result =
        document.getElementById("weather");

    if (!city) {
        result.innerHTML =
            "<p>Please enter a city.</p>";
        return;
    }

    try {

        const response =
            await fetch(
                `/weather?city=${encodeURIComponent(city)}`
            );

        const data =
            await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        result.innerHTML = `

            <div class="weather-box">

                <h3>
                    ${data.city}, ${data.country}
                </h3>

                <div class="temperature">
                    ${data.temperature}°C
                </div>

                <p>
                    ${data.condition}
                </p>

                <p>
                    💧 Humidity:
                    ${data.humidity}%
                </p>

                <p>
                    💨 Wind:
                    ${data.wind} km/h
                </p>

            </div>

        `;

    } catch (error) {

        result.innerHTML =
            `<p>❌ ${error.message}</p>`;

    }
}



// BOOKS

async function getBooks() {

    const topic =
        document.getElementById("topic").value;

    const result =
        document.getElementById("books");

    if (!topic) {
        result.innerHTML =
            "<p>Please enter a topic.</p>";
        return;
    }

    try {

        const response =
            await fetch(
                `/books?topic=${encodeURIComponent(topic)}`
            );

        const data =
            await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        if (!data.docs || data.docs.length === 0) {
            result.innerHTML =
                "<p>❌ No books found.</p>";
            return;
        }

        result.innerHTML = "";

        data.docs.forEach(book => {

            const title =
                book.title || "Unknown title";

            const author =
                book.author_name
                    ? book.author_name[0]
                    : "Unknown author";

            let image = "";

            if (book.cover_i) {
                image =
                    `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
            }

            result.innerHTML += `

                <div class="book">

                    ${image
                    ? `<img src="${image}">`
                    : ""
                }

                    <h3>
                        ${title}
                    </h3>

                    <p>
                        ${author}
                    </p>

                </div>

            `;

        });

    } catch (error) {

        result.innerHTML =
            `<p>❌ ${error.message}</p>`;

    }
}



// GITHUB

async function getGithub() {

    const username =
        document.getElementById("username").value;

    const result =
        document.getElementById("github");

    if (!username) {
        result.innerHTML =
            "<p>Please enter username.</p>";
        return;
    }

    try {

        const response =
            await fetch(
                `/github?username=${encodeURIComponent(username)}`
            );

        const data =
            await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        result.innerHTML = `

            <div class="github">

                <img
                    src="${data.avatar_url}"
                >

                <div>

                    <h3>
                        ${data.name || data.login}
                    </h3>

                    <p>
                        @${data.login}
                    </p>

                    <p>
                        Repositories:
                        ${data.public_repos}
                    </p>

                    <p>
                        Followers:
                        ${data.followers}
                    </p>

                    <a
                        href="${data.html_url}"
                        target="_blank"
                    >
                        View Profile
                    </a>

                </div>

            </div>

        `;

    } catch (error) {

        result.innerHTML =
            `<p>❌ ${error.message}</p>`;

    }
}



// FEEDBACK POST REQUEST

document
    .getElementById("feedbackForm")
    .addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            const message =
                document.getElementById("message").value;

            const result =
                document.getElementById("feedback");

            try {

                const response =
                    await fetch(
                        "/feedback",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                name: name,
                                message: message
                            })
                        }
                    );

                const data =
                    await response.json();

                if (!response.ok) {
                    throw new Error(data.error);
                }

                result.innerHTML =
                    "✅ " + data.message;

                document
                    .getElementById("feedbackForm")
                    .reset();

            } catch (error) {

                result.innerHTML =
                    "❌ " + error.message;

            }

        }
    );