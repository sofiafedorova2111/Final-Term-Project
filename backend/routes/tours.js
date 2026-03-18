const express = require("express");
const router = express.Router();
const tourController = require("../controllers/tourController");

// GET all tours
router.get("/", tourController.getAllTours);

// GET one tour 
router.get("/:theTourId", tourController.getTourById);

// POST add a new tour
router.post("/", tourController.addTour);

// DELETE a tour 
router.delete("/:theTourId", tourController.deleteTour);

// PUT edit a tour 
router.put("/:theTourId", tourController.editTour);

module.exports = router;

