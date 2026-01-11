import React from 'react'
import Form from './Form'
import FormUseRef from './FormUseRef'
import FormValidation from './FormValidation'

const Unit4 = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-8'>
            <h4>form using useState</h4>
            <Form />
            <h4>form using useRef</h4>
            <FormUseRef />
            <h4>form with validation</h4>
            <FormValidation />
        </div>
    )
}
export default Unit4