import jsLogo from "../assets/js.jpg"
import tsLogo from "../assets/ts.png"
import reactLogo from "../assets/react.png"
import nodeLogo from "../assets/node.png"
import mongoLogo from "../assets/mongo.png"
import androidLogo from "../assets/android.png"
import figmaLogo from "../assets/figma.png"
import javaLogo from "../assets/java.png"
import gcpLogo from "../assets/gcp.png"
import blazorLogo from "../assets/blazor.png"
import azureLogo from "../assets/azure.png"
import chromeLogo from "../assets/chrome.png"
import firebaseLogo from "../assets/firebase.png"
import type { JSX } from "react/jsx-dev-runtime"

import project1Img from "../assets/projects/project1.png"
import project2Img from "../assets/projects/project2.png"
import project3Img from "../assets/projects/project3.png"
import project4Img from "../assets/projects/project4.png"

import { useTranslation } from "react-i18next"

const images: { [key: string]: JSX.Element } = {
    project1: <img src={project1Img} alt="Project 1" className="w-80 h-60 lg:w-45 lg:h-40 border rounded object-fit"/>,
    project2: <img src={project2Img} alt="Project 2" className="w-80 h-60 lg:w-45 lg:h-40 border rounded object-fit"/>,
    project3: <img src={project3Img} alt="Project 3" className="w-80 h-60 lg:w-45 lg:h-40 border rounded object-fit"/>,
    project4: <img src={project4Img} alt="Project 4" className="w-80 h-60 lg:w-45 lg:h-40 border rounded object-fit "/>,
}
const logos: { [key: string]: JSX.Element } = {
    react: <img src={reactLogo} alt="React" className="w-5 h-5 lg:w-11 lg:h-10" />,
    nodejs: <img src={nodeLogo} alt="Node.js" className="w-5 h-5 lg:w-10 lg:h-10" />,
    mongodb: <img src={mongoLogo} alt="MongoDB" className="w-5 h-5 lg:w-10 lg:h-10" />,
    android: <img src={androidLogo} alt="Android" className="w-5 h-5 lg:w-10 lg:h-10" />,
    figma: <img src={figmaLogo} alt="Figma" className="w-5 h-5 lg:w-10 lg:h-10" />,
    java: <img src={javaLogo} alt="Java" className="w-5 h-5 lg:w-10 lg:h-10" />,
    gcp: <img src={gcpLogo} alt="GCP" className="w-5 h-5 lg:w-10 lg:h-10" />,
    typescript: <img src={tsLogo} alt="TypeScript" className="w-5 h-5 lg:w-10 lg:h-10" />,
    javascript: <img src={jsLogo} alt="JavaScript" className="w-5 h-5 lg:w-10 lg:h-10" />,
    blazor: <img src={blazorLogo} alt="Blazor" className="w-5 h-5 lg:w-10 lg:h-10" />,
    azure: <img src={azureLogo} alt="Azure" className="w-5 h-5 lg:w-10 lg:h-10" />,
    chrome: <img src={chromeLogo} alt="Chrome" className="w-5 h-5 lg:w-10 lg:h-10" />,
    firebase: <img src={firebaseLogo} alt="Firebase" className="w-5 h-5 lg:w-10 lg:h-10" />
}


function Portfolio() {
    const { t } = useTranslation();
    return (
        <div className="portfolio">
            <header className="w-full max-w-6xl pt-6 pb-2 lg:pt-5 text-center lg:text-left">
                <h1 className="mt-2 text-5xl md:text-6xl font-black tracking-tight text-gray-900">{t("projects_title")}</h1>
                <p className="mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose">
                    {t("projects_desc")}
                </p>
            </header>

            <span className="title text-2xl font-regular">{t("projects_subtitle")}</span>
            <div className="dev grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mt-5 mb-10">
                <div className="project-card border p-4 rounded-lg shadow-md flex flex-col lg:flex-row gap-4">
                    {images.project1}
                    <div>
                        <div>
                            <h2 className="text-2xl font-semibold">{t("projects_1_title")}</h2>
                            <h4 className="text-sm font-regular">{t("projects_1_subtitle")}</h4>
                        </div>
                        
                        <div className="flex flex-row mt-2">
                            <span className="font-regular">{t("projects_stack")}</span>
                            {/* put stack logos here */}
                            <ul className="flex flex-row gap-4 ml-2">
                                <li>{logos.android}</li>
                                <li>{logos.gcp}</li>
                                <li>{logos.firebase}</li>
                            </ul>
                        </div>
                        <p className="text-lg font-thin">{t("projects_1_desc")}</p>    
                    </div>
                    
                </div>
                <div className="project-card border p-4 rounded-lg shadow-md flex flex-col lg:flex-row gap-4">
                    {images.project2}
                    <div>
                        <div>
                            <h2 className="text-2xl font-semibold">{t("projects_2_title")}</h2>
                            <h4 className="text-sm font-regular">{t("projects_2_subtitle")}</h4>
                        </div>
                        <div className="flex flex-row mt-2">
                            <span className="font-regular">{t("projects_stack")}</span>
                            {/* put stack logos here */}
                            <ul className="flex flex-row gap-4 ml-2">
                                <li>{logos.javascript}</li>
                                <li>{logos.chrome}</li>
                                <li>{logos.figma}</li>
                            </ul>
                        </div>
                        <p className="text-lg font-thin">{t("projects_2_desc")}</p>    
                    </div>
                    
                </div>
                <div className="project-card border p-4 rounded-lg shadow-md flex flex-col lg:flex-row gap-4">
                    {images.project3}
                    <div>
                        <div>
                            <h2 className="text-2xl font-semibold">{t("projects_3_title")}</h2>
                            <h4 className="text-sm font-regular">{t("projects_3_subtitle")}</h4>
                        </div>
                        <div className="flex flex-row mt-2">
                            <span className="font-regular">{t("projects_stack")}</span>
                            {/* put stack logos here */}
                            <ul className="flex flex-row gap-4 ml-2">
                                <li>{logos.react}</li>
                                <li>{logos.gcp}</li>
                                <li>{logos.azure}</li>
                            </ul>
                        </div>
                        <p className="text-lg font-thin">{t("projects_3_desc")}</p>    
                    </div>
                    
                </div>
                <div className="project-card border p-4 rounded-lg shadow-md flex flex-col lg:flex-row gap-4">
                    {images.project4}
                    <div>
                        <h2 className="text-2xl font-semibold">{t("projects_4_title")}</h2>
                        <h4 className="text-sm font-regular">{t("projects_4_subtitle")}</h4>
                        <div className="flex flex-row mt-2">
                            <span className="font-regular">{t("projects_stack")}</span>
                            {/* put stack logos here */}
                            <ul className="flex flex-row gap-4 ml-2">
                                <li>{logos.react}</li>
                                <li>{logos.nodejs}</li>
                                <li>{logos.typescript}</li>
                            </ul>
                        </div>
                        <p className="text-lg font-thin">{t("projects_4_desc")}</p>
                    </div>
                </div>
                
            </div>
        </div>
    );
}
export default Portfolio