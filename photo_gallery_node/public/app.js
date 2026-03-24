async function register() {
	const username = document.getElementById("username").value;
	const password = document.getElementById("password").value;

	const res = await fetch("/auth/register", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ username, password }),
	});

	alert(await res.text());
}

async function login() {
	const username = document.getElementById("username").value;
	const password = document.getElementById("password").value;

	const res = await fetch("/auth/login", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ username, password }),
	});

	const text = await res.text();
	alert(text);

	if (text.includes("successful")) {
		document.getElementById("auth").style.display = "none";
		document.getElementById("app").style.display = "block";
	}
}

async function upload() {
	const fileInput = document.getElementById("photo");
	const formData = new FormData();
	formData.append("photo", fileInput.files[0]);

	const res = await fetch("/photos/upload", {
		method: "POST",
		body: formData,
	});

	alert(await res.text());
}

async function search() {
	const q = document.getElementById("search").value;

	const res = await fetch(`/photos/search?q=${q}`);
	const photos = await res.json();

	const gallery = document.getElementById("gallery");
	gallery.innerHTML = "";

	photos.forEach((p) => {
		const div = document.createElement("div");
		div.className = "card";

		div.innerHTML = `
          <img src="/uploads/${p.filename}" />
          <p>${p.filename}</p>
          <a href="/photos/download/${p.id}">Download</a>
          `;

		gallery.appendChild(div);
	});
}
