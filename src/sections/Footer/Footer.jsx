import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiFacebook } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";
import { FiYoutube } from "react-icons/fi";
import { BiHomeAlt } from "react-icons/bi";
import { BsPerson } from "react-icons/bs";
import { LuPhone } from "react-icons/lu";

function Footer({ id }) {
    return (
        <footer id={id} className='footer-section flex flex-col gap-y-7 items-center pt-24 bg-primary border border-t-gray/10'>
            <div>
                <ul className='flex flex-wrap items-center justify-center gap-y-5 gap-x-12 links'>
                    <li>
                        <NavLink  to="/">
                            <BiHomeAlt />
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink  to="/">
                            <BsPerson />
                            About me
                        </NavLink>
                    </li>
                    <li>
                        <NavLink  to="/">
                            <LuPhone />
                            Contact
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div>
                <ul className='icons flex items-center gap-6'>
                    <li>
                        <NavLink to="/"><FiFacebook /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FaInstagram fill='var(--gray)' /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FiTwitter /></NavLink>
                    </li>
                    <li>
                        <NavLink to="/"><FiYoutube /></NavLink>
                    </li>
                </ul>
            </div>
            <span className='text-normal text-gray/75 sm:self-end text-center py-12 px-15'>
                Terms of Service - Privacy Policy
            </span>
        </footer>
    )
}

export default Footer