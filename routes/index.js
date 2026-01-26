const { Router } = require("express");
const router = Router();
const authRoutes = require("./auth");
const incidentRoutes = require("./incidents");
const incidentCtrl = require("../controllers/incidents");

// Home page shows the map and the incidents
router.get("/", incidentCtrl.index);

router.use("/auth", authRoutes);
router.use("/incidents", incidentRoutes);

module.exports = router;
