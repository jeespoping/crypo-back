const { Watch } = require("../models");

const addToWatchlist = async (req, res) => {
  const { coinId } = req.body;

  try {
    await Watch.create({ userId: req.user.user_id, coinId });
    res.status(201).json({ message: "Añadido a la lista" });
  } catch (error) {
    res.status(400).json({ error: "Error al añadir" });
  }
};

const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watch.findAll({
      where: { userId: req.user.user_id },
    });
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener lista" });
  }
};

module.exports = { addToWatchlist, getWatchlist };
