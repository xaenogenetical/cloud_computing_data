const express = require("express");
const multer = require("multer");
const path = require("path");
const db = require("../db");

const router = express.Router();

// Storage config
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "uploads/");
	},
	filename: (req, file, cb) => {
		cb(null, Date.now() + "-" + file.originalname);
	},
});

const upload = multer({ storage });

// Upload photo
router.post("/upload", upload.single("photo"), (req, res) => {
	if (!req.session.user) {
		return res.send("Not logged in");
	}

	const userId = req.session.user.id;
	const file = req.file;

	if (!file) {
		return res.send("No file uploaded");
	}

	db.query(
		"INSERT INTO photos (user_id, filename, filepath) VALUES (?, ?, ?)",
		[userId, file.filename, file.path],
		(err) => {
			if (err) {
				console.error(err);
				return res.send("DB error");
			}
			res.send("Photo uploaded");
		},
	);
});

// Search photos
router.get("/search", (req, res) => {
	const query = "%" + (req.query.q || "") + "%";

	db.query(
		"SELECT * FROM photos WHERE filename LIKE ?",
		[query],
		(err, results) => {
			if (err) return res.send("DB error");
			res.json(results);
		},
	);
});

// Download photo
router.get("/download/:id", (req, res) => {
	db.query(
		"SELECT * FROM photos WHERE id = ?",
		[req.params.id],
		(err, results) => {
			if (err || results.length === 0) {
				return res.send("File not found");
			}

			const file = results[0];
			res.download(path.resolve(file.filepath));
		},
	);
});

module.exports = router;
