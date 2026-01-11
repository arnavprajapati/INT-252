import React from 'react';

const BirthdayCard = ({ name, age }) => {
    return (
        <div className="w-[600px] h-[100px] flex flex-col gap-1 justify-center items-center my-5 py-20 mt-10 px-10 bg-white rounded-xl shadow-md text-center">
            <h2 className="text-2xl font-bold text-amber-400 mb-2">
                🎉 Happy Birthday {name}!
            </h2>
            <p className="text-gray-700">
                Congratulations on turning <span className="font-semibold">{age}</span> years old!
            </p>
        </div>
    );
};

export default BirthdayCard;