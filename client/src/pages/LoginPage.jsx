import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../../context/AuthContext'

const LoginPage = () => {
  const [currState, setCurrState] = useState("Sign up")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bio, setBio] = useState("")
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)
  const [agreed, setAgreed] = useState(false)


  const {login}= useContext(AuthContext)

  const onsubmitHandler = (event) => {
    event.preventDefault()
    if(currState === 'Sign up' && !isDataSubmitted){
      setIsDataSubmitted(true)
      return
    }
    login(currState==="Sign up" ?  'signup'  : 'login', {fullName,email,password,bio })
  }

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      
      <img src={assets.logo_big} alt="" className='w-[min(30vw,250px)]' />

      <form onSubmit={onsubmitHandler} className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg w-[min(350px,90vw)]'>

        {/* Header */}
        <h2 className='font-medium text-2xl flex justify-between items-center'>
          {currState}
          {isDataSubmitted &&  
            <img 
              src={assets.arrow_icon} 
              alt="" 
              className='w-5 cursor-pointer'
              onClick={() => setIsDataSubmitted(false)}
            /> 
          }
        </h2>

        {/* Full Name (Sign up only) */}
        {currState === "Sign up" && !isDataSubmitted && (
          <input
            type="text"
            placeholder='Full Name'
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className='p-2 border border-gray-500 rounded-md focus:outline-none'
            required
          />
        )}

        {/* Email & Password */}
        {!isDataSubmitted && (
          <>
            <input
              type="email"
              placeholder='Email Address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
              required
            />
            <input
              type="password"
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
              required
            />
          </>
        )}

        {/* Bio after submission */}
        {currState === "Sign up" && isDataSubmitted && (
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder='Provide a short bio...'
            className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            required
          />
        )}

        {/* Submit Button */}
        <button className='py-3 bg-linear-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
          {currState === "Sign up" ? "Create Account" : "Login Now"}
        </button>

        {/* Terms */}
        <div className='flex items-center gap-2'>
          <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
          <p className='text-sm text-gray-300'>Agree to the terms of use and privacy policy</p>
        </div>

        {/* Switch Login / Sign up */}
        <div className='flex flex-col gap-2'>
          {currState === "Sign up" ? (
            <p className='text-sm text-gray-400'>
              Already have an account?{' '}
              <span
                className='font-medium text-violet-500 cursor-pointer'
                onClick={() => { setCurrState("Login"); setIsDataSubmitted(false); }}
              >
                Login here
              </span>
            </p>
          ) : (
            <p className='text-sm text-gray-400'>
              Don't have an account?{' '}
              <span
                className='font-medium text-violet-500 cursor-pointer'
                onClick={() => setCurrState("Sign up")}
              >
                Sign up here
              </span>
            </p>
          )}
        </div>

      </form>
    </div>
  )
}

export default LoginPage