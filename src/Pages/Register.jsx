import React, { use } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../context/AuthProvider'
import { toast } from 'react-toastify';

const Register = () => {
    const navigate=useNavigate();
     const notify = () => toast('✅ Register Successfully');
    const {signUp}=use(AuthContext)
    const handleRegister=(e)=>{
         e.preventDefault();
         const form=e.target;
          const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());
            const hasUppercase = /[A-Z]/.test(userData.password);
  const hasLowercase = /[a-z]/.test(userData.password);
  const hasMinLength = userData.password.length >= 6;

  if (!hasUppercase || !hasLowercase || !hasMinLength) {
    toast.error("❌ Password must have:\n- Uppercase\n- Lowercase\n- At least 6 characters");
    return;
  }
       signUp(userData.email, userData.password)
       .then((r)=>{
          notify();
           navigate("/login", { replace: true });
       })
       .catch((e)=>{
        toast.error('❌ Register Failed. Please try again.');
       })

    }
  return (
    <div className=' mt-5  bg-base-200 dark:bg-black  dark:text-white border-base-300 rounded-box w-90 h-[500px] mx-auto border p-4'>
      <form onSubmit={handleRegister}  className="">
  <legend className="text-center text-3xl italic">Register Now</legend>

  <label className="label text-black dark:text-white">Name</label>
  <input type="text" name='name' className="input  dark:bg-black dark:border-base-300  " placeholder="Enter Name" required />
  <label className="label text-black dark:text-white">Email</label>
  <input type="email" name='email' className="input   dark:bg-black dark:border-base-300" placeholder="Enter Email" required />

  <label className="label text-black dark:text-white">Password</label>
  <input type="password" name='password' className="input dark:bg-black dark:border-base-300" placeholder="Enter Password" required />
  <label className="label text-black dark:text-white">PhotoUrl</label>
  <input type="password" name='photourl' className="input  dark:bg-black dark:border-base-300" placeholder="Enter PhotoUrl" required />
  

  <button className="btn btn-neutral w-full mt-4 dark:bg-green-300 dark:text-black text-xl">Register</button>
</form>
 <p className='font-bold text-center mt-4'>
            Already Have An Account? <Link className='text-blue-600' to='/login'>Login</Link>
          </p>
        
    </div>
  )
}

export default Register
