const FavouriteFood = ({ foods }) => {
    const user = [{ name: "arnav", age: 21 }, { name: "rahul", age: 24 }]
    return (
        <div className="p-6">
            <h2 className="text-2xl text-center font-semibold mb-4 text-gray-800">Food List</h2>
            <table className="w-[250px] border border-gray-300 rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="py-2 px-10 text-center border-b border-gray-300">#</th>
                        <th className="py-2 px-10 text-center border-b border-gray-300">Food Name</th>
                        <th className="py-2 px-10 text-center border-b border-gray-300">Rating</th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map((food, index) => (
                        <tr
                            key={index}
                            className="hover:bg-gray-50 transition-colors duration-200"
                        >
                            <td className="py-2 px-4 border-b text-center border-gray-200">{index + 1}</td>
                            <td className="py-2 px-4 border-b text-center border-gray-200 font-medium">
                                {food.name}
                            </td>
                            <td className="py-2 px-4 border-b border-gray-200">
                                ⭐ {food.rating}/5
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FavouriteFood;
