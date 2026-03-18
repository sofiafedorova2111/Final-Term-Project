import useFetch from "../hooks/useFetch";


const ViewTours = () => {

    const { data: tours, loading, error } = useFetch("http://localhost:3000/tours");

    if (loading) return <p>Please wait...we're retrieving your data</p>
    if (error)   return <p>Apologies, there is an issue: {error}</p>

    return (
        <>
            <h3>All Tours</h3>

            <ul>
                {
                    tours.map(tour => (
                        <li key={tour._id}>
                            {tour.name} — {tour.country} — ${tour.priceUSD}
                        </li>
                    ))
                }
            </ul>
        </>
    )
}

export default ViewTours;
