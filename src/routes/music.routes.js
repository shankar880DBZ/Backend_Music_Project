const express = require("express");
const router = express.Router();
const musicController = require("../controllers/music.controller.js");
const { AuthUser } = require("../middlewares/auth.middleware.js");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/create-music",
  AuthUser,
  upload.single("music"),
  musicController.createMusic,
);

router.post("/album", AuthUser, musicController.createAlbum);

router.get("/", AuthUser, musicController.getAllMusic);

router.get("/albums", AuthUser, musicController.getAllAlbum);

router.get("/albums/:id", AuthUser, musicController.getAlbumById);

module.exports = router;
