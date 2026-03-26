import React from 'react'
import { Link, Outlet } from 'react-router'
const Layouts = () => {
    return (
        <div>

            <div className='flex w-[80%] m-auto justify-between mt-[10px]'>
                <div>

                </div>
                <div className='flex gap-[20px]'>
                    <Link to={"/"}>Booking</Link>
                    <p>Facilities</p>
                    <p>About Us</p>
                    <p>Location</p>
                    <Link to={"cont"}>Contact</Link>
                </div>
                <div>
                    <button className='bg-[#24AB70] text-white w-[120px] h-[30px] rounded-[10px]'>Login</button>
                </div>
            </div>
            <div>
                <Outlet />
            </div>
        </div>
    )
}

export default Layouts
