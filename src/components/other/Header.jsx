import { useState, useEffect } from "react";

const Header = (props) => {
    // const [username, setUsername] = useState('');

    // useEffect(() => {
    //     const {userStr} = JSON.parse(localStorage.getItem('loggedInUser'))
    //     if (userStr && userStr.firstname) {
    //         setUsername(userStr.firstname);
    //     } else {
    //         setUsername('Admin'); 
    //     }

    // }, []);

const logOut = () => {
    const user = localStorage.getItem('loggedInuser');
    localStorage.setItem('loggedInUser', '')
    // window.location.reload()
    props.changeUser('')

}
return (
    <div className='flex items-end justify-between my-10'>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>Username</span> </h1>
        <br />
        <button onClick={logOut} className='bg-red-500 text-lg font-medium text-white px-5 py-2 rounded-small' >Logout</button>
    </div>
);
}

export default Header;
