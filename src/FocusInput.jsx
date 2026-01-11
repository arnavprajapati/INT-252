import { useRef } from "react";

function FocusInput() {
    const inputRef = useRef(null);

    const handleClick = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <input ref={inputRef} type="text" />
            <button className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded" onClick={handleClick}>FocusInput</button>
        </div>
    )
}

export default FocusInput;