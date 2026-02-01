import React, { useState } from 'react';

const Login = ({ handleLogIn }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        console.log("form submitted")
        handleLogIn(email, password)
        setEmail("")
        setPassword("")
    }


    return (
        <>
            <h3 className="text-gray-600">
                //for admin use- "admin@me.com"
                <br />
                //for employee use- "e@e.com"
                <br />
                password - 123
            </h3>
            <div className='flex h-screen w-screen items-center justify-center'>
                <div className='border-2 rounded-xl border-emerald-600 p-20' >
                    <form onSubmit={(e) => {
                        submitHandler(e)
                    }}
                        className='flex flex-col items-center justify-center'>
                        <input value={email} onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                            required className=' mt-5 text-white outline-none bg-transparent placeholder:text-grey-400 border-2 border-emerald-600 text-xl py-3 px-5 rounded-full' type="email" placeholder='Enter your email' />
                        <input value={password} onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                            required className=' mt-5 text-white outline-none bg-transparent placeholder:text-grey-400 border-2 border-emerald-600 text-xl py-3 px-5 rounded-full' type="password" placeholder='Enter Password' />
                        <button className='mt-5 text-white outline-none  placeholder:text-white  bg-emerald-600 text-xl py-3 px-5 rounded-full'>LogIn</button>
                    </form>
                </div>

            </div>
        </>
    );
}

export default Login;
