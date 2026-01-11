import { useReducer } from "react";

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };

        case "decrement":
            return { count: state.count - 1 };

        default:
            return state;
    }
}

export default function Counter() {
    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div>
            <h2>{state.count}</h2>

            <button className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded" onClick={() => dispatch({ type: "increment" })}>+</button>
            <button className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded" onClick={() => dispatch({ type: "decrement" })}>-</button>
        </div>
    );
}