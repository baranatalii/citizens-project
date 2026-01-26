const Incident = require("../models/incident");

const index = async (req, res) => {
  const allIncidents = await Incident.find({}).populate("author");
  res.render("index.ejs", { allIncidents });
};

const create = async (req, res) => {
  try {
    req.body.author = req.session.user._id;
    await Incident.create(req.body);
    res.redirect("/");
  } catch (err) {
    res.redirect("/");
  }
};

const deleteIncident = async (req, res) => {
  const incident = await Incident.findById(req.params.id);
  if (incident.author.equals(req.session.user._id)) {
    await incident.deleteOne();
  }
  res.redirect("/");
};

module.exports = { index, create, deleteIncident };
