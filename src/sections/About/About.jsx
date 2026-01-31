import React from 'react'
import { NavLink } from 'react-router-dom'

import about from '@/assets/about.png'
import aboutbg from '@/assets/aboutbg.png'
import ellipse from "@/assets/Ellipse.png";
import arrow2 from "@/assets/arrow2.png";
import music from "@/assets/music.png";
import lightbulb from "@/assets/lightbulb.png";

function About({ id }) {
    return (
        <section id={id}
            className='about-section bg-primary gap-y-18 gap-x-36 px-12 md:px-24 pt-32 pb-16 flex max-lg:flex-col'
        >
            <div className='lg:w-1/3 flex flex-col gap-8 md:gap-16 items-start relative'>
                <img src={music} alt="" />

                <div>
                    <h3 className='flex flex-wrap justify-between'>
                        <div>
                            About
                            <span> me</span>
                        </div>
                        <img src={lightbulb} alt="" />
                    </h3>
                    <p className='text-normal text-gray/75'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et
                        velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per
                        conubia nostra, per inceptos himenaeos. Curabitur tempus urna at
                        turpis condimentum lobortis....
                        <NavLink to="/" className='font-bold text-gray'>
                            Read more
                        </NavLink>
                    </p>
                </div>
                <img src={arrow2} className=' ml-30 md:ml-44' alt="" />
            </div>

            <div className='max-lg:hidden relative flex justify-center lg:w-2/3'>
                <img src={about} alt="about" className='lg:absolute z-10 bottom-3' />
                <img src={aboutbg} alt="about background" className='absolute bottom-22 z-0' />
                <img src={ellipse} alt="about ellipse" className='absolute bottom-0 z-0' />
            </div>
        </section>
    )
}

export default About