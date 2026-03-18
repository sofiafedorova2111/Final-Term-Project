
const Tour = require('../models/tour');

// get collection
exports.getAllTours = async (request, response) => {
    try {
        const tours = await Tour.find();
        response.status(200).json(tours);
    }
    catch (errMsg) {
        response.status(500).json({ error: "Server error - " + errMsg });
    }
}

// get one tour by id
exports.getTourById = async (request, response) => {
    const theId = request.params.theTourId;

    try {
        const tour = await Tour.findById(theId);
        response.status(200).json(tour);
    }
    catch (errMsg) {
        response.status(400).json({ error: "No such tour or server error - " + errMsg });
    }
}

// add a tour
exports.addTour = async (request, response) => {
    const { name, country, priceUSD, durationDays, difficulty } = request.body;

    try {
        const result = await Tour.create({ name, country, priceUSD, durationDays, difficulty });
        response.status(201).json({ message: "success", tourAdded: result });
    }
    catch (errMsg) {
        response.status(500).json({ message: "failure", error: errMsg });
    }
}

// delete a tour by id
exports.deleteTour = async (request, response) => {
    const theId = request.params.theTourId;

    try {
        const result = await Tour.findByIdAndDelete(theId);
        response.status(200).json({ message: "success", tourDeleted: result });
    }
    catch (errMsg) {
        response.status(500).json({ message: "failure", error: errMsg });
    }
}

// edit a tour by id
exports.editTour = async (request, response) => {
    const theId = request.params.theTourId;
    const updatedTour = request.body;

    try {
        const result = await Tour.findByIdAndUpdate(
            theId,
            updatedTour,
            { new: true, runValidators: true }
        );
        response.status(200).json({ message: "success", tourUpdated: result });
    }
    catch (errMsg) {
        response.status(500).json({ message: "failure", error: errMsg });
    }
}
