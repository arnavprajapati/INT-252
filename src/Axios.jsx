import React, { useState } from 'react'
import axios from 'axios';
import { data } from 'react-router';
const Axios = () => {
    const [data, setData] = useState(null);
    const fetchData = async () => {
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/users');
            setData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };  
    return (
        <div>
            <h1>Axios Data Fetching</h1>
            <button onClick={fetchData} className='border border-black'>Fetch User Data</button>
            {
                data && data.map((item) => (
                    <div key={item.id}>
                        <h3>{item.name}</h3>
                    </div>
                ))
            }
        </div>
    )
}

export default Axios