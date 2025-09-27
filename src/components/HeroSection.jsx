import React from 'react'
import video1 from '../assets/video1.mp4'
import video2 from '../assets/video2.mp4'
const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
            Virtual tools
            <span className="bg-gradient-to-r from-blue-500 to-violet-800 text-transparent bg-clip-text">
                {" "}for developers
                </span>
        </h1>
        <p className='mt-10 text-lg text-center text-neutral-500 max-w-4xl'>
            Empower your development with cutting-edge virtual tools designed to enhance productivity and streamline workflows. Get started today!
        </p>
        <div className="flex justify-center my-10">
            <a href='#' className='bg-gradient-to-r from-blue-500 to-violet-800 py-3 px-6 rounded-md'>
                Start for free
            </a>
            <a href='#' className='py-3 px-4 mx-4 rounded-md border'>
                Learn more
            </a>
        </div>
        <div className="flex mt-10 justify-center">
            <video 
            autoPlay 
            loop 
            muted 
            className='rounded-lg w-1/2 border border-blue-700 shadow-blue mx-2 my-4'>
            <source src={video1} type='video/mp4' />
            Your browser does not support the video tag.
            </video>
            <video 
            autoPlay 
            loop 
            muted 
            className='rounded-lg w-1/2 border border-blue-700 shadow-blue mx-2 my-4'>
            <source src={video2} type='video/mp4' />
            Your browser does not support the video tag.
            </video>
        </div>
    </div>
  )
}

export default HeroSection