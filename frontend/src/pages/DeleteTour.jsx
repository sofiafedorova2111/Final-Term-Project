import { useState } from "react";
import useFetch from "../hooks/useFetch";


const DeleteTour = () => {
    const [deleteId, setDeleteId] = useState("");
    const [deleteSuccess, setDeleteSuccess] = useState("");
    const [deletedTourData, setDeletedTourData] = useState({});

    const { data: tours, loading, error } = useFetch("http://localhost:3000/tours");

    const handleSubmit = (event) => {
        event.preventDefault();

        fetch("http://localhost:3000/tours/" + deleteId, 
            { method: "DELETE" }
        )
        .then(response => response.json())
        .then((data) => {
            setDeleteSuccess(data.message);
            setDeletedTourData(data.tourDeleted);
        });
    }

    if (loading) return <p>Just a second...we're retrieving your data</p>
    if (error)   return <p>Apologies, there is an issue: {error}</p>

    return(
        <>
            <h3>Delete Tours</h3>
            <p>Deleting tour # {deleteId}</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="selDelete">Select a tour to delete:</label>

                <select id="selDelete" onChange={(event) => setDeleteId(event.target.value)}>
                    {
                        tours.map(tour => (
                            <option key={tour._id} value={tour._id}>
                                {tour.name}
                            </option>
                        ))
                    }
                </select>
               


                <input type="submit" id="btnDelete" value="Delete Tour" />
            </form>
        </>
    )
}

export default DeleteTour;
