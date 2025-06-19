import React, { use, useContext } from 'react'
import { AuthContext } from '../context/AuthProvider';
import { toast } from 'react-toastify';
import { Link, useLocation, useNavigate } from 'react-router';

const Login = () => {
   const notify = () => toast('✅ Login Successfully');
   const navigate=useNavigate();
   const location=useLocation();
   const from=location.state?.from?.pathname || '/allgroups'
  const {signIn,googleLogin}=use(AuthContext)
    const handleLoginForm=(e)=>{
         e.preventDefault();
      const form = e.target;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());
        // console.log(userData.email);
        signIn(userData.email,userData.password)
        .then((result)=>{
           notify();
           navigate(from,{replace:true});
        })
        .catch((error)=>{
            toast.error('❌ Login failed. Please try again.');
      });
       
    }

    // handleGoogleLogin
    const handleGoogleLogin=()=>{
       googleLogin()
       .then((r)=>{
         notify();
          navigate(from,{replace:true});
       })
       .catch((e)=>{
         toast.error('❌ Login failed. Please try again.');
       })
    }
  return (
    <div className=' mt-5  bg-base-200 dark:bg-black  dark:text-white border-base-300 rounded-box w-90 h-[400px] mx-auto border p-4'>
        <form onSubmit={handleLoginForm} className="fieldset   ">
  <p className=" text-3xl text-center mb-4 italic">Login Now</p>

  <label className="label text-black dark:text-white">Email</label>
  <input type="email" className="input dark:bg-black dark:border-base-300  dark:placeholder:text-white" placeholder="Enter Email" name='email' />

  <label className="label text-black dark:text-white">Password</label>
  <input type="password" name='password' className="input  dark:bg-black dark:border-base-300 dark:placeholder:text-white" placeholder="Enter Password" />

  <button type='submit' className="btn btn-neutral mt-4 dark:bg-green-400">Login</button>
   <p className="font-bold text-center mt-2">
              Don't have an account? <Link className="text-blue-600" to="/register">Register</Link>
            </p>
   </form>
  <div className='text-center mt-3  mx-auto'>
       <button type='button' onClick={handleGoogleLogin} className="btn w-full bg-white text-black border-[#e5e5e5]">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button> 
  </div>
    </div>
    
  )
}

export default Login
