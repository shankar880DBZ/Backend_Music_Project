const musicModel = require("../models/Music.model.js");
const { uploadFile } = require("../services/storage.service.js");
const albumModel = require("../models/Album.model.js");

const createMusic = async (req, res) => {
  const { title, description } = req.body;

  if (!req.file) {
    return res.status(401).json({ message: "music file required" });
  }

  const result = await uploadFile(req.file.buffer.toString("base64"));

  const music = await musicModel.create({
    url: result.url,
    title,
    description,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "music created successfully",
    music: {
      url: music.url,
      title: music.title,
      description: music.description,
      artist: music.artist,
    },
  });
};

const getAllMusic = async (req, res) => {
  const music = await musicModel
    .find()
    .populate("artist", "username email")
    .limit(10);

  res.status(200).json({
    message: "All music are fetch",
    musics: music,
  });
};

const createAlbum = async (req, res) => {
  const { title, description, musics } = req.body;
  const album = await albumModel.create({
    title,
    description,
    musics: musics,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "album create successfully",
    album: {
      id: album.id,
      title: album.title,
      description: album.description,
      musics: album.musics,
      artist: album.artist,
    },
  });
};

const getAllAlbum = async (req, res) => {
  const album = await albumModel
    .find()
    .populate("artist", "username email")
    .select("title artist");
  res.status(200).json({
    message: "album fetch successfully",
    album,
  });
};

const getAlbumById = async (req, res) => {
  try {
    const albumId = req.params.id;

    const album = await albumModel
      .findById(albumId)
      .populate("artist", "username email")
      .populate("musics");

    if (!album) {
      return res.status(404).json({
        message: "Album not found",
      });
    }

    res.status(200).json({
      message: "Album fetched successfully",
      album,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

module.exports = {
  createMusic,
  getAllMusic,
  createAlbum,
  getAllAlbum,
  getAlbumById,
};
