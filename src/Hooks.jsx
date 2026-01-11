import React from 'react'
import WelcomeMessage from './WelcomeMessage'
import Counter from './Counter'
import GloablStar from './GloablStar'
import FocusInput from './FocusInput'
import CounterReducer from './CounterReducer'
import UseCallback from './UseCallback'
import UseMemo from './UseMemo'

const Hooks = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-8">
            <p>Hello starting hooks</p>
            <WelcomeMessage />
            <Counter />
            <GloablStar />
            <FocusInput />
            <CounterReducer />
            <UseCallback />
            <UseMemo />
        </div>
    )
}

export default Hooks