import React, { useState } from "react";
import { Link } from "react-router-dom";

const Page1 = () => {
    const [name, setName] = useState("");

    return (
        <div>
            <h2>Page 1</h2>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <br />
            <Link to={`/page2?name=${encodeURIComponent(name)}`}>Go to Page 2</Link>
        </div>
    );
}

export default Page1;