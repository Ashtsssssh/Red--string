import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useLogin } from '../hooks/useLogin.js'

import {Link} from "react-router"


const LoginPage = () => {


  
    const [loginData, setLoginData] = useState({
      email:"",
      password:""
    });
  
  
  
   const{ isPending,error, loginMutation} = useLogin(loginData) ;
    
   const handleLogin = (e) => {
  
      // fetchyyy
      e.preventDefault();
     
      loginMutation(loginData);
    }


  return (
     <div className='h-screen flex items-center justify-center p-4 sm:p-6 md:p-8' data-theme="cupcake">
        <div className='border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-200 rounded-xl shadow-lg overflow-hidden'>
            
       {/* SIGNUP_FORM  --LEFT SIDE */}
       <div className='w-full p-4 lg:w-1/2 sm:p-8 flex flex-col'>
   
         {/* LOGO */}
         <div className='mb-4 flex items-center justify-start gap-2'>
         
           <img 
             src="/logo.png"   // <-- replace with your logo path
             alt="Red-Strings Logo" 
             className="w-9 h-9 object-contain"
           />
   
             <span className="text-3xl font-mono font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider"> 
                 Red--Strings
             </span>
         </div>
   
         {/* ERROR MESSAGE */}
         {error && (
           <div className='alert alert-error mb-4'>
            
             <span>{error.response.data.message }</span>
           </div>
         )}
         
   
         <div className='w-full'>
            <form onSubmit={handleLogin}> 
              
              <div className='space-y-4'>
   
                 <div>
                   <h2 className='text-xl font-semibold'>Login</h2>
                   
                   <p> Join Red-string and start to connect </p>
                 </div>
   
                 <div className='space-y-3'>
   

                     <div className='form-control w-full'>
                        <label className='label'> 
                           <span className='label-text'>Email</span>
                        </label>
                        <input type="email" placeholder='@gmail.com' className='input input-bordered w-full' required
                               value={loginData.email} onChange={(e)=> setLoginData({...loginData, email: e.target.value })}  />
                    
                     </div>
   
                     <div className='form-control w-full'>
                        <label className='label'> 
                           <span className='label-text'>Password</span>
                        </label>
                        <input type="password" placeholder='***' className='input input-bordered w-full' required
                               value={loginData.password} onChange={(e)=> setLoginData({...loginData, password: e.target.value })}  />
           
                        <p className='text-xs opacity-70 mt-1'> Password must be atleast 6 characters</p>
                     </div>
   
                     {/* T&C */}
                     <div className='form-control'>
                       <label className='label cursor-pointer justify-start gap-2'>
                         <input type="checkbox" className='checkbox checkbox-sm' required/>
                         <span className='text-xs leading-tight'>
                           I agree to the{" "}
                           <span className='text-primary hover:underline'>terms of service</span> and
                            <span className='text-primary hover:underline'>privacy policy</span>
                         </span>
                       </label>
                     </div>
   
   
                    </div>
               
               <button className='btn btn-primary w-full' type="submit">
                   { isPending?(
                   <>
                   <span className='loading loading-bars loading-sm'> "Logging up...":</span>
                   </> ): (
                     "Login"
                   )
                 }
               </button>
   
               <div className='text-center mt-4'>
                 <p className='text-sm'>
                   Do not have an account yet? {" "}
                   <Link to="/signup" className="text-primary hover:underline">
                     SignUp
                   </Link>
                 </p>
               </div>
   
   
   
             </div>
   
            </form>
            
         </div>
            
       </div>
   
      
    {/* SIGNUP_FORM  --RIGHT SIDE */}
    <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className="max-w-md p-8">
            {/* Illustration */}

            {/* MAKE THiS A SLIDEHSHOWWWWWWW */}
            <div className="relative aspect-auto max-w-sm mx-auto">
              <img src="../../login.jpg" alt="Window" className="auto rounded-lg w-full h-full" />
            </div>


            <div className="flex items-center justify-center mt-5">
              <span className="font-mono bg-clip-text text-transparent bg-gradient-to-r from-slate-600 via-white to-yellow-300 tracking-wider transition duration-600 
                hover:[text-shadow:0_0_10px_rgba(71,85,105,0.8),0_0_20px_rgba(255,255,255,0.8),0_0_30px_rgba(253,224,71,0.8)] ">
               " Noting your cool points 😎 "
               </span>
            </div>
      
          </div>
    </div>
     
   
   
     </div>
   </div>
   
  )



}

export default LoginPage





// LOGIN FORM  RIGHT

  // <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
  //            <div className="max-w-md p-8">
  //              {/* Illustration */}
   
  //              {/* MAKE TIHS A SLIDEHSHOWWWWWWW */}
  //              <div className="relative aspect-auto max-w-sm mx-auto">
  //                <img src="../../log.jpg" alt="Window" className="auto rounded-lg w-full h-full" />
  //              </div>
  //              <div className="flex items-center justify-center mt-5">
  //                <span className="font-mono bg-clip-text text-transparent bg-gradient-to-r from-slate-600 via-white to-yellow-300 tracking-wider transition duration-600 
  //                  hover:[text-shadow:0_0_10px_rgba(71,85,105,0.8),0_0_20px_rgba(255,255,255,0.8),0_0_30px_rgba(253,224,71,0.8)] ">
  //                 "The dev if you wont use it ^"
  //                 </span>
  //              </div>
         
  //            </div>
  //      </div>
   