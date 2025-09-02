import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import useAuthContext from '../hooks/useAuthContext';
import ErrorAlert from '../components/ErrorAlert';
import apiClient from '../Services/api-client';
import SuccessAlert from '../components/SuccessAlert';

const Register = () => {
    const {registerUser,errorMsg}=useAuthContext();
    const [successMsg,setSuccessMsg]=useState("");
    const [Msg,setMsg]=useState("");
    const [error,setError]=useState("");
    const [registerdEmail,setRegisteredEmail]=useState(null);
    const [isDisable,setIsDisable]=useState(false);
    const [count,setCount]=useState(0);

    const {register,handleSubmit,formState:{errors},watch}=useForm();
    const onSumbit=async(data)=>{
        delete data.confirm_password;
       try{
         const response=await registerUser(data);
         if(response.success){
            setSuccessMsg(response.message);
            setRegisteredEmail(data.email)
            
           
         }
       }catch(error){
        console.log("Registration Failed",error);
       }
    }
    const handleresent=async()=>{
        if(!registerdEmail) return;
        setMsg("")
        setError("")
        setIsDisable(true);     
    setCount(15); 
        try{
            await apiClient.post("auth/users/resend_activation/",{email:registerdEmail})
            setMsg("Activation email resent successfully. Please check your email")
        }
        catch(error){
            setError("Failed to resent activation email. Try again")
            console.log(error.response?.data|| error.message);
        }

    }
    useEffect(()=>{
        if(count===0){
            setIsDisable(false);
            return;
        }
        const timer=setInterval(() => {
            setCount(prevsecond=>prevsecond-1)
            
        }, 1000);
        return ()=>clearInterval(timer);
    },[count])
    
    return (

        <div className='flex min-h-screen items-center justify-center px-4 py-12 bg-base-200'>
            <div className='card w-full max-w-md bg-base-100 shadow-xl'>
                <div className='card-body'>
                    {errorMsg && <ErrorAlert error={errorMsg}/>}
                    {successMsg &&(
                        <div role="alert" className="alert alert-success">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{successMsg}</span>
                    </div>
                    )}
                    {error&&(
                        <ErrorAlert error={error}/>
                    )}
                    {Msg && (
                        <SuccessAlert success={Msg}/>
                    )}
                    <h2 className='card-title text-2xl font-bold'>Sign up</h2>
                    <p className='text-base-content/70'>
                    Create an account to get started

                    </p>
                    <form onSubmit={handleSubmit(onSumbit)} className='space-y-4 mt-4'>
                        <div className='form-control'>
                            <label className='label' htmlFor="first_name">
                                <span className='label-text'>First Name</span>
                            </label>
                            <input 
                            type="text" 
                            id='first_name'
                            placeholder='John'
                            className='input input-bordered w-full'
                            {...register("first_name",{required:"First Name is Required"})}
                            
                            />
                            {errors.first_name &&(
                            <span className="label-text-alt text-error">{errors.first_name.message}</span>
                         )}
                            
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="last_name">
                                <span className='label-text'>Last Name</span>
                            </label>
                            <input 
                            type="text" 
                            id='last_name'
                            placeholder='Doe'
                            className='input input-bordered w-full'
                             {...register("last_name",{required:"Last Name is Required"})}
                             />
                             {errors.last_name &&(
                            <span className="label-text-alt text-error">{errors.last_name.message}</span>
                         )}
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="email">
                                <span className='label-text'>Email</span>
                            </label>
                            <input 
                            type="email" 
                            id="email"
                            placeholder='name@emaple.com'
                            className='input input-bordered w-full'
                             {...register("email",{required:"Email is Required"})}
                             />
                             {errors.email &&(
                            <span className="label-text-alt text-error">{errors.email.message}</span>
                         )}
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="address">
                                <span className='label-text'>Address</span>
                            </label>
                            <input 
                            type="text" 
                            id='address'
                            placeholder='7/A Dhanmondi, Dhaka'
                            className='input input-bordered w-full'
                             {...register("address")}
                            
                            />
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="phone_number">
                                <span className='label-text'>Phone Number</span>
                            </label>
                            <input 
                            type="text" 
                            id='phone_number'
                            placeholder='01238548576'
                            className='input input-bordered w-full'
                             {...register("phone_number")}
                             />
                             
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="password">
                                <span className='label-text'>Password</span>
                            </label>
                            <input 
                            type="password" 
                            id='password'
                            placeholder='••••••••'
                            className='input input-bordered w-full'
                             {...register("password",{required:"Password is Required",minLength:{
                                value:8,
                                message:"Password must be at least 8 characters",
                             }})}
                             />
                             {errors.password &&(
                            <span className="label-text-alt text-error">{errors.password.message}</span>
                         )}
                        </div>
                        <div className='form-control'>
                            <label className='label' htmlFor="confirmPassword">
                                <span className='label-text'>Confirm Password</span>
                            </label>
                            <input 
                            type="password" 
                            id='confirmPassword'
                            placeholder='••••••••'
                            className='input input-bordered w-full'
                             {...register("confirm_password",{required:"confirmPassword is Required",
                                validate:(value)=>value===watch("password")||"Password do not match",
                             })}
                             />
                             {errors.confirm_password &&(
                            <span className="label-text-alt text-error">{errors.confirm_password.message}</span>
                         )}
                        </div>
                        <button type='submit' className='btn btn-primary w-full'>Sign Up</button>

                    </form>
                    <button
                    onClick={handleresent}
                    disabled={!registerdEmail || isDisable}
                    
                    className='link link-primary font-semibold' >
                       {isDisable?`Resend in ${count}s`:"Resend Code"}
                        </button>
                    <div className='text-center mt-4'>
                        <p className='text-base-content/70'>
                        Already have an account?{" "}
                        <Link to="/login" className='link link-primary'>
                        Sign in
                        </Link>

                        </p>
                    </div>
                </div>

            </div>
            
        </div>
    );
};

export default Register;