import React from 'react'
import TwoAlertButtons from './TwoAlertButtons'
import TimerComponent from './TimerComponent'
import BgChange from './BgChnange'
import WelcomeMessage from './WelcomeMessage'
import FormaDetail from './FormaDetail'
import UseEffects from './UseEffects'

const Unit3 = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-8">
            <TwoAlertButtons />
            <TimerComponent />
            <BgChange />
            <WelcomeMessage />
            <FormaDetail />
            <UseEffects />
        </div>
    )
}

export default Unit3