import React from 'react'
import Cat from './Class'
import BirthdayCard from './BirthdayCard'
import FavouriteFood from './FavouriteFood'
import BirthdayRemainder from './BirthdayRemainder'
import Welcome from './Welcome'
import Greeting from './Greeting'
import { Marks, Name } from './Marks'


const Home = () => {
    return (
        <>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyItems: 'center',
                alignItems: 'center',
            }}>
                <Welcome name={"Arnav"} />
                <Greeting />
                <Marks marks={42} />
                <Name />
                <Cat />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <BirthdayCard name={"Santa Claus"} age={10000} />
                    <BirthdayCard name={"Harry Potter"} age={10} />
                </div>

                <FavouriteFood foods={[
                    { name: "Pizza", rating: 5 },
                    { name: "Burger", rating: 4 },
                    { name: "Pasta", rating: 3 }
                ]} />
                <BirthdayRemainder name={'Aisha'} isToday={true} />
                <BirthdayRemainder name={'Rahul'} isToday={false} />
            </div>
        </>
    )
}

export default Home