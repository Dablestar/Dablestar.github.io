import utsLogo from '../assets/uts.png'
import utsCollegeLogo from '../assets/utscollege.png'
import yydhLogo from '../assets/yydh.webp'
import uwaterlooLogo from '../assets/uwaterloo.webp'

import androidLogo from '../assets/android.png'
import reactLogo from '../assets/react.png'
import nodeLogo from '../assets/node.png'
import javaLogo from '../assets/java.png'
import figmaLogo from '../assets/figma.png'
import unityLogo from '../assets/unity.svg'

import youngoneLogo from '../assets/youngone.svg'
import puzzleLogo from '../assets/puzzle_logo01.svg'
import militaryLogo from '../assets/mf.png'

import profile from '../assets/profile_new.jpg'
import "../index.css"

function AboutMe(){
    return(
         <div className="aboutMe w-full !mb-20">
            <span className="aboutMeText text-2xl lg:text-4xl">About Me</span>
            <div className="!mt-5">
                <p className="title text-xl lg:text-2xl"> Personal Information</p>
            </div>
            <div className="personalInfo flex flex-row lg:gap-8 mt-4 items-center">
                <ul className='list-none ml-10 text-md lg:text-2xl lg:ml-20 font-thin'>
                    <li className='!mt-5'>Name: Jungbyn Choi a.k.a <i>Martin</i></li>
                    <li className='!mt-5'>Age: 23 / Location: Sydney</li>
                    <li className='!mt-5'>Digital Labourer</li>
                </ul>
                <div className="profilePic">
                    <img className="w-24 h-32 lg:w-54 lg:h-70 ml-5 border" src={profile} alt="Profile Picture"/>
                </div>
            </div> 

            <hr className='!mt-5'/>

            <div className="educationInfo flex flex-col gap-4 !mt-5 text-xl">
                <p className="title text-xl lg:text-2xl">Education</p>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={utsLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>University of Technology Sydney</li>
                        <li className='font-thin text-xs lg:text-lg'>Bachelor of Information Technology</li>
                        <li className='font-thin text-xs lg:text-lg'>Feb 2024 - Dec 2025</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>Advanced software skills with many team projects</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>Started interface designs</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>C++ / Blazor / React / Node.js / mongoDB / Azure</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={uwaterlooLogo} alt="waterloo" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>University of Waterloo</li>
                        <li className='font-thin text-xs lg:text-lg'>Global Exchange - Computer Science</li>
                        <li className='font-thin text-xs lg:text-lg'>Jun 2025 - Apr 2025</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>Collaborated with students from various backgrounds</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>Winter survival</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>Python / Kotlin / Android / Firebase</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={utsCollegeLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>UTS College</li>
                        <li className='font-thin text-xs lg:text-lg'>Diploma of Information Technology</li>
                        <li className='font-thin text-xs lg:text-lg'>Jun 2023 - Dec 2023</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>Language skills and advanced software development</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>Started to adapted to Australian society</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>JavaFX / mySQL</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={yydhLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>Yang-Young Digital Highschool</li>
                        <li className='font-thin text-xs lg:text-lg'>Software Development Major</li>
                        <li className='font-thin text-xs lg:text-lg'>Mar 2018 - Feb 2021</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>Fundamentals of Programming and Web Development</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>Variety of Professional Certificates</li>
                        <li className='font-thin text-xs lg:text-xl  mt-2'   >HTML / CSS / Java / JSP / Unity / OracleDB</li>
                    </ul>
                </div>
            </div>
            <hr className='!mt-5'/>
            <div className="skillTech">
                <p className="title text-xl lg:text-2xl font-regular !mt-5">Main Skills & Technologies</p>
                <div className="skillGrid grid-cols-2 grid-rows-3 grid !mt-4 text-xl">
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-17 h-15 skillIcon" src={reactLogo} alt="reactLogo" />
                        <p className='lg:text-xl text-md font-regular'>React</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>Front-end Components Implementation</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={nodeLogo} alt="nodeLogo" />
                        <p className='lg:text-xl text-md font-regular'>Node.js</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>Back-end Server Implementation</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={unityLogo} alt="unityLogo" />
                        <p className='lg:text-xl text-md font-regular'>Unity</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>2D/3D Game Development</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={javaLogo} alt="javaLogo" />
                        <p className='lg:text-xl text-md font-regular'>Java</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>Object Oriented Implementation Approach</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-10 h-15 skillIcon" src={figmaLogo} alt="figmaLogo" />
                        <p className='lg:text-xl text-md font-regular'>Figma</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>Collaborative User Interface Planning and Prototype</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={androidLogo} alt="androidLogo" />
                        <p className='lg:text-xl text-md font-regular'>Android</p>
                        <p className='font-thin text-sm text-center lg:text-lg '>Mobile Application Development w/Kotlin</p>
                    </div>
                </div>
            </div>

            <hr className='!mt-5' />
            
            <div className="carrerWork">
                <p className='title text-xl lg:text-2xl font-regular !mt-5'>Carrer and Working Experience</p>
                <div className="workExpList grid grid-cols-1 grid-row-3 !p-5 text-xl">
                    <div className="workExp flex items-center">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-20 h-20 lg:w-40 lg:h-40" src={puzzleLogo} alt="puzzleai" />
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                PuzzleAI
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                Temporary Application Tester
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                May 2025 - Jun 2025
                        </div>
                    </div>
                    <div className="workExp flex items-center !mt-5">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-16 h-20 lg:w-32 lg:h-40" src={militaryLogo} alt="koodgun" />
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                Republic of Korea Army
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                Mandatory Military Service
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                Oct 2021 - Apr 2023
                        </div>
                    </div>
                    <div className="workExp flex items-center !mt-5">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-16 h-20 lg:w-32 lg:h-40" src={youngoneLogo} alt=""/>    
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                YoungOne Trading - EPM Network
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                Temporary Contract Office Clerk
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                Jun 2021 - Aug 2021
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AboutMe