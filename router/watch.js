const express = require("express");
const md_auth = require("../middlewares/authenticated");
const { addToWatchlist, getWatchlist } = require("../controller/whatch");

const api = express.Router();

api.get("/watchlist", [md_auth.asureAuth], getWatchlist);
api.post("/watchlist", [md_auth.asureAuth], addToWatchlist);

module.exports = api;
