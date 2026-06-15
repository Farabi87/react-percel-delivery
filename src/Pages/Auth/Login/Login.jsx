import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Lia500Px } from 'react-icons/lia';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';

const Login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const { SignInUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();



    const handleLogin = (data) => {
        console.log('Login data:', data);
        SignInUser(data.email, data.password)
            .then(result => {
                const user = result.user;
                navigate(location.state || '/');
                console.log('Logged in user:', user);
            })
            .catch(error => {
                console.error('Login error:', error);
            });
    }

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h3 className="text-3xl font-bold text-center">welcome back</h3>
            <p className="text-center text-sm text-gray-500">Please login to your account</p>
            <form className="card-body" onSubmit={handleSubmit(handleLogin)}>
                <fieldset className="fieldset">
                    {/* email */}
                    <label className="label">Email</label>
                    <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />

                    {
                        errors.email?.type === 'required' && <p className="text-error text-red-500">Email is required</p>
                    }


                    {/* password */}
                    <label className="label">Password</label>
                    <input type="password" {...register('password', { required: true, minLength: 6 })} className="input" placeholder="Password" />

                    {
                        errors.password?.type === 'required' && <p className="text-error text-red-500">Password is required</p>
                    }

                    {
                        errors.password?.type === 'minLength' && <p className="text-error text-red-500">Password must be at least 6 characters</p>
                    }

                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>
                <p>New to our platform? <Link state={location.pathname} to="/register" className="text-blue-500 underline">Register</Link></p>
            </form>
            <SocialLogin></SocialLogin>
        </div>
    );
};

export default Login;