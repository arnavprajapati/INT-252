import React from 'react'
import { EmployeeCard } from './EmployeeCard'

const EmployeeTopPerformer = () => {
    const user = [
        {
            id: 1,
            name: 'John Doe',
            performance: 'Excellent',
            score: 95
        },
        {
            id: 2,
            name: 'Jane Smith',
            performance: 'Outstanding',
            score: 98
        },
        {
            id: 3,
            name: 'Arnav',
            performance: 'Very Good',
            score: 90
        },
        {
            id: 4,
            name: 'Rahul',
            performance: 'Good',
            score: 17
        },
        {
            id: 5,
            name: 'Abhay',
            performance: 'Average',
            score: 62
        },
        {
            id: 6,
            name: 'Rohan',
            performance: 'Below Average',
            score: 21
        }
    ]
    return (
        <>
            <div className='w-full grid place-items-center gap-9'>
                <h2>Top Performers</h2>
                <div className='w-full flex gap-8'>
                    <EmployeeCard user={user ? user.filter(emp => emp.score >= 70) : []} />
                </div>
            </div>
        </>
    )
}

export default EmployeeTopPerformer