import React from 'react'

const EmployeeCard = (props) => {
    const { user } = props;
    return (
        <>
            <div className='flex gap-4 p-6'>
                {user.map(emp => (
                    <div key={emp.id} className='border border-black rounded-lg'>
                        <h3>{emp.name}</h3>
                        <p>Performance: {emp.performance}</p>
                        <p>Score: {emp.score}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export { EmployeeCard }