import React from 'react'
import styles from './App.module.css'

const BirthdayRemainder = ({ name, isToday }) => {
    return (
        <div>
            {
                isToday ? (
                    <p className={styles.para}>Today is {name} birthday</p>
                ) : (
                    <p>{name} birthday coming soon.</p>
                )
            }
        </div>
    )
}

export default BirthdayRemainder