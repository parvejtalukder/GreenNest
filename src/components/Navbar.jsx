import React, { useState } from 'react';
import Logo from '../assets/icon.png'
import { Link } from 'react-router';
import { MenuIcon } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx/AuthContext';
import { useContext } from 'react';
// import { toast } from 'react-toastify';
import User from '../assets/user.png';

const Navbar = () => {

    const { user, SignOut } = useContext(AuthContext);
    const [drop, setDrop] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    // console.log("from Nav", user);
    // const SignOutPlay = () => {
    //     SignOut();
    //     setDrop(!drop);
    // }
    // const signOutDone = () => toast("SignOut Completed.");

    const nameUsr = user?.displayName;
    const imageUsr = user?.photoURL || User;
    // const avatarIfNo = "https://img.daisyui.com/images/profile/demo/yellingcat@192.weeb";

    const NavLinks = <>
    <Link to={'/'} className='px-3 font-semibold text-green-100 hover:bg-[#61a04c] hover:px-3 py-1 hover:rounded-2xl'>Home</Link>
    <Link to={'/plants'} className='lg:ml-5 px-3 py-1 font-semibold text-green-100 hover:bg-[#61a04c] hover:rounded-2xl'>Plants</Link>
    <Link to={'/profile'} className='lg:ml-5 px-3 py-1 font-semibold text-green-100 hover:bg-[#61a04c] hover:rounded-2xl'>My Profile</Link>
    </>

    const dropdown = () => {
      setDrop(!drop);
      console.log("dropped")
    }

    return (
        <div className=''>
            <div className="navbar bg-[#1B4332] shadow-sm">
              <div className="navbar-start">
                <div className="block z-50 ">
                  <div onClick={() => {
                    setMobileMenu(!mobileMenu);
                  }} role="button" className="btn relative btn-ghost lg:hidden">
                    <MenuIcon></MenuIcon>
                  </div>
                  {
                    mobileMenu && (
                      <ul onClick={() => {
                    setMobileMenu(!mobileMenu);
                  }}
                    tabIndex="-1"
                    className="absolute left-1.5 top-14 menu menu-sm bg-[#1B4332] border border-r-amber-50 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    {NavLinks}
                  </ul>
                    )
                  }
                </div>
                <Link className="text-[16px] lg:text-xl font-bold flex justify-center items-center" >
                    {/* <img src={Logo} alt="GreenNest" /> */}
                    <img src={Logo} alt="Icon" className='w-7 lg:w-9'/>
                    <h2 className='text-[#baecd0]'>GreenNest</h2>
                </Link>
              </div>
              <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                  {NavLinks}
                </ul>
              </div>
              {
                !user && (
                  <div className="navbar-end flex justify-end items-center gap-3">
                <Link to={'/register'} className="py-1 px-2 lg:px-3 rounded-xl font-semibold text-green-800 bg-[#baecd0]">Register</Link>
                <Link to={'/login'} className="py-1 px-2 lg:px-3 rounded-xl font-semibold text-green-800 bg-[#baecd0]">Login</Link>
              </div>
                )
              }
              {
                user && (
                  <div className="navbar-end flex justify-end items-center gap-3 relative">
                    <img onClick={dropdown} src={imageUsr} alt={nameUsr} className='z-50 rounded-full w-10 h-auto'/>
                    {
                      drop && (
                        <div className='absolute top-9 -right-2 border-2 rounded-2xl border-green-900 bg-green-100 p-3 m-3 z-50'>
                          <ul>
                            <Link to={'/profile'} onClick={() => {
                              setDrop(!drop);
                            }} ><li>{nameUsr}</li></Link>
                            <hr />
                            <li>
                              <button onClick={
                                () => {
                                  SignOut();
                                  // signOutDone();
                                  setDrop(!drop);
                                }
                              }> SignOut</button>
                            </li>
                          </ul>
                        </div>
                      )
                    }
                  </div>
                )
              }
            </div>
        </div>
    );
};

export default Navbar;