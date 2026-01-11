import { useState } from 'react'
import { Route, Routes, Link, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './Home'
import Unit3 from './Unit3'
import Unit4 from './Unit4'
import Hooks from './Hooks'
import UseReducer from './UseReducer'
import Axios from './Axios'
import Users from './Users'
import Posts from './Posts'
import TravelRegisterationForm from './TravelRegisterationForm'
import FormUseRef from './FormUseRef'
import Form from './Form'
import StudentPortal from './StudentPortal'
import StudentDetail from './StudentDetail'
import NotFound from './NotFound'
import Moviedashboard from './Moviedashboard'
import MovieDetail from './MovieDetail'
import Favourite from './Favourite'
import EmployeeTopPerformer from './Employee'
import Dsa from './Dsa'
import Page1 from './Page1'
import Page2 from './Page2'
import Test from './Test'
import Redux from './Redux'

const sections = [
  { name: '🏠 Home (Unit 1 Basics)', path: '/' },
  { name: '📘 Unit 3 (Events & Effects)', path: '/unit3' },
  { name: '📗 Unit 4 (Forms)', path: '/unit4' },
  { name: '🪝 Hooks', path: '/hooks' },
  { name: '🔁 useReducer (Cart)', path: '/usereducer' },
  { name: '🟣 Redux', path: '/redux' },
  { name: '🌐 Axios API', path: '/axios' },
  { name: '👥 Users & Posts (Custom Hook)', path: '/users-posts' },
  { name: '📝 Travel Registration Form', path: '/travel-form' },
  { name: '📄 Form useState vs useRef', path: '/form-comparison' },
  { name: '🎓 Student Portal', path: '/student' },
  { name: '🎬 Movie Dashboard', path: '/movies' },
  { name: '🏆 Employee Top Performer', path: '/employee' },
  { name: '📊 DSA Array Operations', path: '/dsa' },
  { name: '🔗 Page1 → Page2 (Query Params)', path: '/pages' },
  { name: '🧪 Test Component', path: '/test' },
]

const UsersPosts = () => (
  <div className='w-full h-full flex justify-evenly items-start p-4'>
    <Users />
    <Posts />
  </div>
)

const FormComparison = () => (
  <div className='flex flex-col gap-8 items-center'>
    <h3 className='text-xl font-bold'>Form using useState</h3>
    <Form />
    <h3 className='text-xl font-bold'>Form using useRef</h3>
    <FormUseRef />
  </div>
)

const App = () => {
  const location = useLocation()

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <div className='flex flex-col min-h-screen'>
      <Header />

      <div className='flex flex-1'>
        <aside className='w-72 bg-gray-900 text-white p-4 flex flex-col gap-2 overflow-y-auto'>
          <h2 className='text-xl font-bold mb-4 text-center border-b pb-2'>
            📚 React Concepts
          </h2>
          {sections.map((sec) => (
            <Link
              key={sec.path}
              to={sec.path}
              className={`text-left px-3 py-2 rounded transition-all ${isActive(sec.path)
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-700'
                }`}
            >
              {sec.name}
            </Link>
          ))}
        </aside>

        <main className='flex-1 p-6 bg-gray-100 overflow-auto'>
          <Routes>
            <Route path='/' element={<Home />} />

            <Route path='/unit3' element={<Unit3 />} />
            <Route path='/unit4' element={<Unit4 />} />

            <Route path='/hooks' element={<Hooks />} />
            <Route path='/usereducer' element={<UseReducer />} />

            <Route path='/redux' element={<Redux />} />

            <Route path='/axios' element={<Axios />} />
            <Route path='/users-posts' element={<UsersPosts />} />

            <Route path='/travel-form' element={<TravelRegisterationForm />} />
            <Route path='/form-comparison' element={<FormComparison />} />

            <Route path='/student' element={<StudentPortal />} />
            <Route path='/student/:id' element={<StudentDetail />} />

            <Route path='/movies' element={<Moviedashboard />} />
            <Route path='/movies/:id' element={<MovieDetail />} />
            <Route path='/favourites' element={<Favourite />} />

            <Route path='/employee' element={<EmployeeTopPerformer />} />

            <Route path='/dsa' element={<Dsa />} />

            <Route path='/pages' element={<Page1 />} />
            <Route path='/page2' element={<Page2 />} />

            <Route path='/test' element={<Test />} />

            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default App