"use client";
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const navItem = (path) =>
    `px-3 py-1  transition-transform duration-300 hover:scale-210 ${
      pathname === path
        ? "text-blue-200 border-b-1  border-white"
        : " hover:text-white"
    }`;
  return (
    <nav className="flex flex-wrap justify-between items-center px-10 font-bold py-4 bg-blue-700 text-white">
    <h1 className="text-xl font-bold bg-amber-50 text-blue-600 py-1 px-4  rounded-xl">ConfGen AI</h1>

    <ul className="flex flex-wrap hidden md:flex  text-white  ">
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link  href="/" className={navItem("/")}>Home</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
      <Link href="/about" className={navItem("/about")}>About</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
      <Link href="/committee" className={navItem("/committee")}>Committee</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
      <Link href="/cfp" className={navItem("/cfp")}>Call for Papers</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>  
        <Link href="/important-dates" className={navItem("/important-dates")}>Important Dates</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
      <Link href="/speakers" className={navItem("/speakers")}>Speakers</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
      <Link href="/registration" className={navItem("/registration")}>Registration</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link href="/contact" className={navItem("/contact")}>Contact</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link href="/venue" className={navItem("/venue")}>Venue</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link href="/my-submissions" className={navItem("/my-submissions")}>My Submissions</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link href="/login" className="bg-blue-600 text-white m-1 px-2 py-2 rounded-md">Login</Link>
      </li>
      <li className='cursor-pointer transition-transform duration-300 hover:scale-120'>
        <Link href="/register" className="bg-blue-600 text-white px-2 py-2 m-1  rounded-md">Register</Link>
      </li>

    </ul>
  </nav>
  )
}

export default Navbar


