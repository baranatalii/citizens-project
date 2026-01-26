const { Router } = require("express");
const router = Router();
const incidentCtrl = require("../controllers/incidents");
const isSignedIn = require("../middleware/is-signed-in");

router.post("/", isSignedIn, incidentCtrl.create);
router.delete("/:id", isSignedIn, incidentCtrl.deleteIncident);

module.exports = router;
