import { useState } from 'react';

const AddTour = () => {
    const [newName, setNewName] = useState("");
    const [newCountry, setNewCountry] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newDuration, setNewDuration] = useState("");
    const [newDifficulty, setNewDifficulty] = useState("easy");
    const [success, setSuccess] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const newTour = {
            "name": newName,
            "country": newCountry,
            "priceUSD": newPrice,
            "durationDays": newDuration,
            "difficulty": newDifficulty
        };

        fetch("http://localhost:3000/tours", {
            method: "POST",
            headers: {
                 "Content-Type": "application/json"
            },
            body: JSON.stringify(newTour)
        })
        .then(response => response.json())
        .then(data => setSuccess(data.message));

        setNewName("");
        setNewCountry("");
        setNewPrice("");
        setNewDuration("");
        setNewDifficulty("easy");
    }

    return(
        <>
        <h3>Create a New Tour</h3>
        <h3>{(success === "success") ? "TOUR ADDED" : "Please fill out the form"}</h3>

        <form onSubmit={handleSubmit}>
            <label htmlFor="txtName">Tour Name: </label>
            <input type="text" id="txtName" value={newName}
                required="required"
                onInput={(event) => setNewName(event.target.value)} />

            <br></br>

            <label htmlFor="txtCountry">Country: </label>
            <input type="text" id="txtCountry" value={newCountry}
                required="required"
                onInput={(event) => setNewCountry(event.target.value)} />

            <br></br>

            <label htmlFor="txtPrice">Price (USD): </label>
            <input type="number" id="txtPrice" value={newPrice}
                required="required"
                onInput={(event) => setNewPrice(event.target.value)} />

            <br></br>

            <label htmlFor="txtDuration">Duration (days): </label>
            <input type="number" id="txtDuration" value={newDuration}
                required="required"
                onInput={(event) => setNewDuration(event.target.value)} />

            <br></br>

            <label htmlFor="selDifficulty">Difficulty: </label>
            <select id="selDifficulty" value={newDifficulty}
                onInput={(event) => setNewDifficulty(event.target.value)}>
                <option value="easy">easy</option>
                <option value="moderate">moderate</option>
                <option value="hard">hard</option>
                </select>

                <br></br>

                <input type="submit" id="btnSubmit" value="Add This Tour" />
            </form>
        </>
    )
}

export default AddTour;
