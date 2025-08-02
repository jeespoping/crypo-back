const express = require("express");
const md_auth = require("../middlewares/authenticated");
const { getCryptoData } = require("../controller/crypto");

const api = express.Router();

api.get('/crypto', getCryptoData);
api.get('/crypto/historical/:coinId',[md_auth.asureAuth], getCryptoData);

module.exports = api;