import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import User from '../../assets/user.png';

const Profile = () => {
    const { user, UpdateProfile } = useContext(AuthContext);
    const nameUsr = user?.displayName;
    const imageUsr = user?.photoURL || User;
    const emailUsr = user?.email;
    const [clicked, setClicked] = useState(false);
    const updateNotice = () => toast("Profile Updated!");
    const errorNotice = () => toast("Wrong!");

    // const clickedUpdate = (e) => {
    //   e.preventDefault();
    //   setClicked(!clicked);
    //   console.log("Clicked");
    // };

    const Update = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const image = e.target.photo.value;
        UpdateProfile(name, image)
        .then(res => {
            updateNotice();
            setClicked(false);
            // e.target.reset();
        })
        .catch(err => {
            errorNotice();
        })
        // updateNotice();
    }

     return (
       <div className="m-10 p-10">
         <section className="flex flex-col justify-center items-center relative">
           <figure>
             <img src={imageUsr} alt={nameUsr || "User"} className="w-32 h-32 rounded-full object-cover border-2 border-green-600 shadow-md" />
           </figure>
   
           <div className="flex flex-col justify-center items-center mt-5 text-center">
             <h2 className="font-bold text-2xl">{(nameUsr) ? nameUsr : "No Name Found"}</h2>
             <p>Email: {emailUsr}</p>
           </div>
   
           <button onClick={() => setClicked(!clicked)} type='button' className="mt-3 btn btn-active">
             {clicked ? "Close" : "Update Profile"}
           </button>

           {
            clicked && (
                 <fieldset className="fieldset z-50 mt-6 w-full max-w-md bg-white p-4 rounded-lg shadow-lg">
                <form onSubmit={Update}>
                 <legend className="fieldset-legend font-semibold text-lg mb-2"> Update Info</legend>
   
                 <label className="block mb-2 text-sm font-medium"> New Name </label>
                 <input type="text" className="input input-bordered w-full mb-4" name="name" placeholder="Your Desired Name Here" />
   
                 <label className="block mb-2 text-sm font-medium">New Photo URL</label>
                 <input type="url" className="input input-bordered w-full mb-4"
                   name="photo" placeholder="Your Desired Image URL Here" />
                 <input type="submit" value="Update"
                   className="btn btn-success w-full"
                 />
               </form>
             </fieldset>
           )}
         </section>
         {/* <ToastContainer></ToastContainer> */}
         <ToastContainer></ToastContainer>
       </div>
     );
    };

export default Profile;
