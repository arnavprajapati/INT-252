import React from "react";
import { useLocation, Link } from "react-router-dom";

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

const Page2 = () => {
    const query = useQuery();
    const name = query.get("name");

    return (
        <div>
            <h2>Page 2</h2>
            <p>Name from query: {name}</p>
            <Link to="/">Back to Page 1</Link>
        </div>
    );
}

export default Page2;
