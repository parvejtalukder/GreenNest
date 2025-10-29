import React, { useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext.jsx/AuthContext';
import Logo from '../../../assets/icon.png'
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';

const ForgetPass = () => {
    const {ForgetPassWord} = useContext(AuthContext);
    const navigate = useNavigate();
    const sentReset = () => toast("Check your email...");

    const ForgetPassPlay = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        ForgetPassWord(email)
        .then( () => {
            // console.log(res);
            // <Navigate state={location?.pathname} to="/login" replace 
            // navigate('/login');
            // window.href = "/login";
            sentReset();
            setTimeout(() => {
                navigate("/login"); 
            }, 2000);
        }
        )
        .catch(err => {
            console.log(err.message);
        })

    }

    return (
        <div className='m-10 p-10'>
            <section className='flex flex-col justify-center items-center'>
                <figure>
                    <img src={Logo} alt="logo" className='max-w-50 w-auto'/>
                </figure>
                <form onSubmit={ForgetPassPlay} className='relative'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <legend className="fieldset-legend text-xl py-1 bg-base-200 rounded-2xl px-3">Forget Password?</legend>
                        <label className="label">Email</label>
                        <input type="email" className="input" required name='email' id='email' placeholder="Email" />
                        <input type="submit" value="Send Email" className='btn btn-neutral mt-4' />
                    </fieldset>
                </form>
            </section>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default ForgetPass;