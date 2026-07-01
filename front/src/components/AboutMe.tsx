import utsLogo from '../assets/uts.png'
import utsCollegeLogo from '../assets/utscollege.png'
import yydhLogo from '../assets/yydh.webp'
import uwaterlooLogo from '../assets/uwaterloo.webp'

import androidLogo from '../assets/android.png'
import reactLogo from '../assets/react.png'
import nodeLogo from '../assets/node.png'
import figmaLogo from '../assets/figma.png'
import gcpLogo from '../assets/gcp.png'
import tsLogo from '../assets/ts.png'


import youngoneLogo from '../assets/youngone.svg'
import puzzleLogo from '../assets/puzzle_logo01.svg'
import militaryLogo from '../assets/mf.png'

import profile from '../assets/profile_new.jpg'
import "../index.css"

import { useTranslation } from 'react-i18next'

function AboutMe(){
    const { t } = useTranslation()

    return(
         <div className="aboutMe w-full !mb-20">
            <header className="w-full max-w-6xl pt-6 pb-2 lg:pt-5 text-center lg:text-left">
                <h1 className="mt-2 text-5xl md:text-6xl font-black tracking-tight text-gray-900">{t("aboutme_title")}</h1>
                <p className="mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose">
                    {t("aboutme_desc")}
                </p>
            </header>
            <div className="personalInfo flex flex-row lg:gap-8 mt-4 items-center">
                <ul className='list-none ml-10 text-md lg:text-2xl lg:ml-20 font-thin'>
                    <li className='!mt-5'>{t('aboutme_personal_info_name')} <i>{t('aboutme_personal_info_name_italic')}</i></li>
                    <li className='!mt-5'>{t('aboutme_personal_info_age')} / {t('aboutme_personal_info_location')}</li>
                    <li className='!mt-5'>{t('aboutme_personal_info_desc')}</li>
                </ul>
                <div className="profilePic">
                    <img className="w-24 h-32 lg:w-54 lg:h-70 rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-black/5" src={profile} alt="Profile Picture"/>
                </div>
            </div> 

            <hr className='!mt-5'/>

            <div className="educationInfo flex flex-col gap-4 !mt-5 text-xl">
                <p className="title text-xl lg:text-2xl">{t('aboutme_education_title')}</p>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={utsLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>{t('aboutme_uts_title')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_uts_desc')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_uts_date')}</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uts_desc1')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uts_desc2')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uts_skills')}</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={uwaterlooLogo} alt="waterloo" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>{t('aboutme_uw_title')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_uw_desc')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_uw_date')}</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uw_desc1')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uw_desc2')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_uw_skills')}</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={utsCollegeLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>{t('aboutme_utsCollege_title')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_utsCollege_desc')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_utsCollege_date')}</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_utsCollege_desc1')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_utsCollege_desc2')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_utsCollege_skills')}</li>
                    </ul>
                </div>
                <div className="school flex flex-row items-center !ml-4 font-thin">
                    <img src={yydhLogo} alt="" className="schoolLogo w-15 h-15 lg:w-30 lg:h-30"/>
                    <ul className="schoolInfo !ml-4 lg:w-80">
                        <li className='font-medium text-sm lg:text-xl'>{t('aboutme_yydh_title')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_yydh_desc')}</li>
                        <li className='font-thin text-xs lg:text-lg'>{t('aboutme_yydh_date')}</li>
                    </ul>
                    <ul className="schoolActivities list-none !ml-8">
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_yydh_desc1')}</li>
                        <li className='font-thin text-xs lg:text-xl mt-2'>{t('aboutme_yydh_desc2')}</li>
                        <li className='font-thin text-xs lg:text-xl  mt-2'>{t('aboutme_yydh_skills')}</li>
                    </ul>
                </div>
            </div>
            <hr className='!mt-5'/>
            <div className="skillTech">
                <p className="title text-xl lg:text-2xl font-regular !mt-5">{t('aboutme_skills_title')}</p>
                <div className="skillGrid grid-cols-2 grid-rows-3 grid !mt-4 text-xl">
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-17 h-15 skillIcon" src={reactLogo} alt="reactLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_react')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_react_desc')}</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={nodeLogo} alt="nodeLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_nodejs')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_nodejs_desc')}</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={tsLogo} alt="tsLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_typescript')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_typescript_desc')}</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={gcpLogo} alt="gcpLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_gcp')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_gcp_desc')}</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-15 lg:h-20 w-10 h-15 skillIcon" src={figmaLogo} alt="figmaLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_figma')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_figma_desc')}</p>
                    </div>
                    <div className="skill flex flex-col items-center justify-center !p-4">
                        <img className="lg:w-20 lg:h-20 w-15 h-15 skillIcon" src={androidLogo} alt="androidLogo" />
                        <p className='lg:text-xl text-md font-regular'>{t('aboutme_skills_android')}</p>
                        <p className='font-thin text-sm text-center lg:text-lg'>{t('aboutme_skills_android_desc')}</p>
                    </div>
                </div>
            </div>

            <hr className='!mt-5' />
            
            <div className="carrerWork">
                <p className='title text-xl lg:text-2xl font-regular !mt-5'>{t('aboutme_career_title')}</p>
                <div className="workExpList grid grid-cols-1 grid-row-3 !p-5 text-xl">
                    <div className="workExp flex items-center">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-20 h-20 lg:w-40 lg:h-40" src={puzzleLogo} alt="puzzleai" />
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                {t('aboutme_career_puzzle_title')}
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                {t('aboutme_career_puzzle_desc')}
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                {t('aboutme_career_puzzle_date')}
                        </div>
                    </div>
                    <div className="workExp flex items-center !mt-5">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-16 h-20 lg:w-32 lg:h-40" src={militaryLogo} alt="koodgun" />
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                {t('aboutme_career_military_title')}
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                {t('aboutme_career_military_desc')}
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                {t('aboutme_career_military_date')}
                        </div>
                    </div>
                    <div className="workExp flex items-center !mt-5">
                        <div className="imgContainer lg:w-80 lg:h-40 flex justify-center">
                            <img className="workImg w-16 h-20 lg:w-32 lg:h-40" src={youngoneLogo} alt=""/>    
                        </div>
                        <div className="workContents lg:w-80 !ml-5">
                            <div className="title text-sm lg:text-xl font-regular">
                                {t('aboutme_career_youngone_title')}
                            </div>
                            <div className="workDescription text-sm lg:text-lg font-thin">
                                {t('aboutme_career_youngone_desc')}
                            </div>
                        </div>
                        <div className="workPeriod text-sm lg:text-lg font-thin">
                                {t('aboutme_career_youngone_date')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AboutMe