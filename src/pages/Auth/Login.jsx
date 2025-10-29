import React, { useContext, useState } from 'react';
import Logo from '../../assets/icon.png'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthErrorCodes } from 'firebase/auth/web-extension';
import { AuthContext } from '../../context/AuthContext.jsx/AuthContext';
import { toast, ToastContainer } from 'react-toastify';

const Login = () => {

    const { SignInWithEmailPass, GoogleSignIn } = useContext(AuthContext);
    const [viewPass, setViewPass] = useState(false);
    const PassWordForm = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d\W]).{6,}$/;
    const [formErr, setFormErr] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const loggedIn = () => toast("Logged In!");
    const logginErr = () => toast("Error while login..");

    const TogglePass = () => {
        setViewPass(!viewPass);
    }

    const LoginWithEmailPassword = (e) => {
        e.preventDefault();
        const emailUser = e.target.email.value;
        const passUser = e.target.pass.value;
        // console.log(emailUser, passUser);
        if (PassWordForm.test(passUser)) {
            SignInWithEmailPass(emailUser, passUser)
            .then((res) => {
            // console.log(res.user);
            setFormErr("");
            e.target.reset();
            setTimeout(() => {
                // navigate("/login"); 
                navigate(location.state || '/')
            }, 2000);
            // navigate(location.state || '/') 
            loggedIn();
            })
            .catch((err) => {
            console.error("Login error:", err.message);
            setFormErr(err.message); 
            logginErr();
            });

            // console.log(emailUser, "\n", passUser);
        } else {
            // console.log("enter correct password");
        }
    } 

    const passTracker = (e) => {
        // e.preventDefault();
        const passCheck = e.target.value;
        console.log(passCheck);
        if (!PassWordForm.test(passCheck) || passCheck.length < 6) {
            setFormErr("Enter valid password...")
        } else {
            setFormErr('');
        }

    }

    const GoogleIn = (e) => {
        e.preventDefault();
        GoogleSignIn();
        // Navigator('/');
        setTimeout(() => {
                // navigate("/login"); 
                navigate(location.state || '/')
         }, 2000);
    }

    return (
        <div className='m-10'>
            <section className='flex justify-center items-center'>
                <figure>
                    <img src={Logo} alt="logo" className='max-w-50 w-auto'/>
                </figure>
            </section>
            <section className='flex justify-center items-center'>
                <form onSubmit={LoginWithEmailPassword} className='relative'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <legend className="fieldset-legend text-xl py-1 bg-base-200 rounded-2xl px-3">Login</legend>
                        <label className="label">Email</label>
                        <input type="email" className="input" required name='email' id='email' placeholder="Email" />
                        <label className="label">Password</label>
                        <div onClick={TogglePass} className={`absolute w-2 h-4 bg-gray-400 rounded-l-2xl p-4 px-6 ${(formErr) ? "bottom-[201px]" : "bottom-[177.5px]"} left-[252px] z-50 flex justify-center items-center font-bold`}>
                            <p>{(viewPass) ? "Hide" : "Show"}</p>
                        </div>
                        <input onChange={passTracker} type={(viewPass) ? "text" : "password"} className="input" required  name='pass' id='pass' placeholder="Password" />
                        <Link to={'/login/forget'}><p className="label text-blue-800">Forget Password?</p></Link>
                        <input type="submit" value="Login" className='btn btn-neutral mt-4' />
                        {
                            formErr && (
                                <p className='text-red-600'>{formErr}</p>
                            )
                        }
                        <button onClick={GoogleIn} className="btn bg-white text-black border-[#e5e5e5]">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>
                        <p className="label">New to GreenNest? <Link to={'/register'}><span className='text-blue-800'>Create an account</span></Link></p>
                    </fieldset>
                </form>
            </section>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Login;