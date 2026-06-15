import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';

const Register = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const { registerUser, updateUserProfile } = useAuth();

    const location = useLocation();
    console.log('In register location:', location);
    const navigate = useNavigate();


    const onSubmit = (data) => {
        console.log('after register:', data.image[0]);

        const ProfileImage = data.image[0];

        registerUser(data.email, data.password)
            .then(result => {
                const user = result.user;
                console.log(user);

                //store the image in form data

                const formData = new FormData();
                formData.append('image', ProfileImage);

                //upload the image to the image hosting server and get the image url
                const Image_API_key = `https://api.imgbb.com/1/upload?expiration=600&key=${import.meta.env.VITE_image_host_key}`;

                axios.post(Image_API_key, formData)
                    .then(res => {
                        console.log('after image upload:', res.data.data.display_url)

                        //update user profile in firebase auth

                        const UserProfile = {
                            displayName: data.name,
                            photoURL: res.data.data.display_url
                        }
                        updateUserProfile(UserProfile)
                            .then(() => {
                                console.log('user profile updated');
                                navigate(location.state || '/');
                            })
                            .catch(error => {
                                console.log(error);
                            })

                    })




                //store the image in the server and get the image url



            })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <div className='max-w-md mx-auto space-y-4'>
            <h3 className="text-3xl font-bold text-center">welcome to zap-shift</h3>
            <p className="text-center text-sm text-gray-500">Please register</p>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">

                    {/* name field */}
                    <label className="label">Name</label>
                    <input type="text" {...register('name', { required: true })}
                        className="input" placeholder="Name" />
                    {errors.name?.type === 'required' && <p className="text-red-500">Name is required</p>}

                    {/* image field */}
                    <label className="label">Image</label>

                    <input type="file" {...register('image', { required: true })}
                        className=" file-input" placeholder="Your Image" />
                    {errors.image?.type === 'required' && <p className="text-red-500">Image is required</p>}





                    <label className="label">Email</label>
                    <input type="email"{...register('email', { required: true })}
                        className="input" placeholder="Email" />

                    {errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>}

                    {/* password field */}
                    <label className="label">Password</label>
                    <input type="password" {...register('password', {
                        required: true,
                        minLength: 6,
                        pattern: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z]).{6,}$/i
                    })}
                        className="input" placeholder="Password" />

                    {errors.password?.type === 'required' && <p className="text-red-500">Password is required</p>}
                    {errors.password?.type === 'minLength' && <p className="text-red-500">Password must be at least 6 characters long</p>}
                    {errors.password?.type === 'pattern' && <p className="text-red-500">Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character</p>}

                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Register</button>
                </fieldset>
                <p>Already have an account? <Link state={location.pathname} to="/login" className="text-blue-500 underline">Login</Link></p>
            </form>

            <SocialLogin></SocialLogin>

        </div>
    );
};

export default Register;