import React from 'react'
import { useForm } from 'react-hook-form';
import img from '../../assets/authImage.png'
const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    console.log(data);
  }

  return (
 <div>
    
      <div className="hero bg-base-200 min-h-screen">
        
        <div className="hero-content flex-col lg:flex-row-reverse flex lg:gap-16 md:gap-12 gap-8 items-center justify-between">
          
          {/* Image Section */}
          <div>
            <img
              src={img}
              className="max-w-sm rounded-lg"
              alt="Auth Illustration"
            />
          </div>
          
          {/* Form Section */}
          <div className='mr-12'>
            <h1 className='text-3xl font-bold mb-4'>Create An New Account</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input 
                  type="email" 
                  {...register("email", { required: true })} 
                  className="input" 
                  placeholder="Email" 
                />
                {errors.email?.type === "required" && (
                  <p className="text-red-500">Email is required</p>
                )}

                <label className="label">Password</label>
                <input 
                  type="password" 
                  {...register("password", { required: true, minLength: 6 })} 
                  className="input" 
                  placeholder="Password" 
                />

                {errors.password?.type === "required" && (
                  <p className="text-red-500">Password is required</p>
                )}
                {errors.password?.type === "minLength" && (
                  <p className="text-red-500">Password must be at least 6 characters</p>
                )}

                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>

                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Register
