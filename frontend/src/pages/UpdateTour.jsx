import { useState } from "react";
import useFetch from "../hooks/useFetch";

const UpdateTour = () => {
    const { data: tours, loading, error } = useFetch("http://localhost:3000/tours");

    const [selectedId, setSelectedId] = useState("");
    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [priceUSD, setPriceUSD] = useState("");
    const [durationDays, setDurationDays] = useState("");
    const [difficulty, setDifficulty] = useState("easy");
    const [success, setSuccess] = useState("");

    const handleSelect = (event) => {
        const id = event.target.value;
        setSelectedId(id);

        const tour = tours.find(t => t._id === id);

        if (tour) {
            setName(tour.name);
            setCountry(tour.country);
            setPriceUSD(tour.priceUSD);
            setDurationDays(tour.durationDays);
            setDifficulty(tour.difficulty);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const updatedTour = {
            name,
            country,
            priceUSD,
            durationDays,
            difficulty
        };

        fetch("http://localhost:3000/tours/" + selectedId, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTour)
        })
        .then(res => res.json())
        .then(data => setSuccess(data.message));
    };

    if (loading) return <p>Please wait...we're retrieving your data</p>;
    if (error) return <p>Apologies, there is an issue: {error}</p>;

    return (
        <>
            <h3>Update a Tour</h3>
            <h3>{success === "success" ? "TOUR UPDATED" : "Select a tour to edit"}</h3>

            <label htmlFor="selTour">Choose a tour:</label>
            <select id="selTour" onChange={handleSelect}>
                <option value="">Select A Tour</option>
                {tours.map(tour => (
                    <option key={tour._id} value={tour._id}>
                        {tour.name}
                    </option>
                ))}
            </select>

            {selectedId && (
                <form onSubmit={handleSubmit}>
                    <br />

                    <label>Tour Name: </label>
                    <input type="text" value={name}
                        onInput={(e) => setName(e.target.value)} required />

                    <br />

                    <label>Country: </label>
                    <input type="text" value={country}
                        onInput={(e) => setCountry(e.target.value)} required />

                    <br />

                    <label>Price (USD): </label>
                    <input type="number" value={priceUSD}
                        onInput={(e) => setPriceUSD(e.target.value)} required />

                    <br />

                    <label>Duration (days): </label>
                    <input type="number" value={durationDays}
                        onInput={(e) => setDurationDays(e.target.value)} required />

                    <br />

                    <label>Difficulty: </label>
                    <select value={difficulty}
                        onInput={(e) => setDifficulty(e.target.value)}>
                        <option value="easy">easy</option>
                        <option value="moderate">moderate</option>
                        <option value="hard">hard</option>
                    </select>

                    <br /><br />

                    <input type="submit" id="btnSubmit" value="Update Tour" />
                </form>
            )}
        </>
    );
};

export default UpdateTour;
