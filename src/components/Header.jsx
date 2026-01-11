import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
const Header = () => {
    const navigate = useNavigate();
    return (
        <div style={{
            backgroundColor: "orange",
            width: '100vw',
            height: '50px',
            display: 'flex',
            justifyContent: 'space-evenly',
            alignItems: 'center'
        }}>
            <button onClick={() => navigate('/')} className='cursor-pointer'>Unit 2</button>
            <button onClick={() => navigate('/unit3')} className='cursor-pointer'>Unit 3</button>
            <button onClick={() => navigate('/hooks')} className='cursor-pointer'>Hooks</button>
            <button onClick={() => navigate('/unit4')} className='cursor-pointer'>Unit 4</button>
            <Link to="/axios" className='cursor-pointer'>Axios</Link>
            <Link to="/travel-registration" className='cursor-pointer'>Travel Registration</Link>
            <Link to='/test'>Test</Link>
        </div>
    )
}

export default Header