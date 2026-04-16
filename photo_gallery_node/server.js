const express = require("express");
const session = require("express-session");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const photoRoutes = require("./routes/photos");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
	session({
		secret: "supersecret",
		resave: false,
		saveUninitialized: true,
	}),
);

app.use(express.static("public"));

// Routes
app.use("/auth", authRoutes);
app.use("/photos", photoRoutes);
app.use("/uploads", express.static("uploads"));

// Test route
app.get("/", (req, res) => {
	res.send("Photo Gallery API Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
