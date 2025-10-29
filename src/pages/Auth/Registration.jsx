import React, { useContext, useState } from 'react';
import Logo from '../../assets/icon.png'
import { Link, useLocation, useNavigate } from 'react-router';
import { Eye, EyeIcon } from 'lucide-react';
import OpeEye from '../../assets/openPass.svg';
import { AuthContext } from '../../context/AuthContext.jsx/AuthContext';
import { toast, ToastContainer } from 'react-toastify';

const Registration = () => {
    const { CreateUserWithEmailPass, GoogleSignIn, UpdateProfile } = useContext(AuthContext);
    // console.log(CreateUserWithEmailPass);
    const [viewPass, setViewPass] = useState(false);
    const PassWordForm = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d\W]).{6,}$/;
    const [passAlert, setPassAlert] = useState('');
    const [formErr, setFormErr] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const regisOk = () => toast("Registration Completed.");

    const TogglePass = () => {
        setViewPass(!viewPass);
    }

    const CreateWithEmailPassword = (e) => {
        e.preventDefault();
        const photoUrl = e.target.photo.value;
        const userName = e.target.name.value;  
        const emailUser = e.target.email.value;
        const passUser = e.target.pass.value;
        // console.log(emailUser, passUser);
        if (PassWordForm.test(passUser)) {
            CreateUserWithEmailPass(emailUser, passUser)
            .then(res => {
                // console.log(res.user);
                setFormErr('');
                UpdateProfile(userName, photoUrl)
                .then(() => {
                    e.target.reset();
                    regisOk();
                    setTimeout(() => {
                    // navigate("/login"); 
                        navigate('/');
                        // navigate(location.state || '/')
                    }, 2000);
                }).catch((error) => {
                });
            })
            .catch(err => {
                console.log(err.message);
                setFormErr(err.message);
            })
            console.log(emailUser, "\n", passUser);
        } else {
            // setPassAlert("Enter valid password...")
            // console.log("Enter a valid password..");
        }
    }

    const GoogleIn = (e) => {
        e.preventDefault();
        GoogleSignIn()
        .then(res => {
            // console.log(res.user);
            regisOk();
            // navigate('/');
            setTimeout(() => {
            // navigate("/login"); 
                navigate('/');
                // navigate(location.state || '/')
            }, 2000);
            formErr('');
        })
        .catch(res => {
            // console.log(res.message);
            formErr(res.message);
        })
    }

    const passTracker = (e) => {
        // e.preventDefault();
        const passCheck = e.target.value;
        console.log(passCheck);
        if (!PassWordForm.test(passCheck) || passCheck.length < 6) {
            setPassAlert("Enter valid password...")
        } else {
            setPassAlert('');
        }

    }

    return (
        <div className='m-10'>
            <section className='flex justify-center items-center'>
                <figure>
                    <img src={Logo} alt="logo" className='max-w-50 w-auto'/>
                </figure>
            </section>
            <section className='flex justify-center items-center'>
                <form onSubmit={CreateWithEmailPassword} className='relative'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <legend className="fieldset-legend text-xl py-1 bg-base-200 rounded-2xl px-3">Register</legend>
                        <label className="label">Name</label>
                        <input type="text" className="input" required name='name' id='name' placeholder="Name" />
                        <label className="label">Email</label>
                        <input type="email" className="input" required name='email' id='email' placeholder="Email" />
                        <label className="label">Photo URL</label>
                        <input type="url" className="input" required name='photo' id='photo' placeholder="https://img.com/prt.png" />
                        <label className="label ">Password</label>
                        <div onClick={TogglePass} className={`absolute w-2 h-4 bg-gray-400 rounded-l-2xl p-4 px-6 ${(formErr || passAlert) ? "bottom-[177px]" : "bottom-[153.5px]"} left-[252px] z-50 flex justify-center items-center font-bold`}>
                            <p>{(viewPass) ? "Hide" : "Show"}</p>
                        </div>
                        <input onChange={passTracker} type={(viewPass) ? "text" : "password"} className="input" required  name='pass' id='pass' placeholder="Password" />
                        {/* <Link><p className="label text-blue-800">Forget Password?</p></Link> */}
                        { 
                            passAlert && (
                                <p className='text-red-600'>{passAlert}</p>
                            )
                        }
                        {
                            formErr && (
                                <p className='text-red-600'>{formErr}</p>
                            )
                        }
                        <input type="submit" value="Register" className='btn btn-neutral mt-4' />
                        <button onClick={GoogleIn} className="btn bg-white text-black border-[#e5e5e5]">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Register with Google
                        </button>
                        <p className="label">Already have an account? <Link to={'/login'}><span className='text-blue-800'>login</span></Link>.</p>
                    </fieldset>
                </form>
            </section>
            <ToastContainer></ToastContainer>
        </div>
    );
};
export default Registration;