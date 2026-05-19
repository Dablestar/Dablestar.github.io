import github from "../assets/github.svg"
import instagram from "../assets/instagram.svg"
import linkedin from "../assets/linkedin.svg"

function Footer(){
    return (
        <footer className={`footer left-0 text-sm bg-[#242424] text-white h-20 lg:h-25 flex flex-row lg:justify-between fixed bottom-0 items-center p-5 right-0 transition-all duration-150 ease-in z-0`}>
            <div className="spacer w-8"></div>
            <p className="copyrightText whitespace-nowrap text-md pr-5 lg:text-xl xl:text-2xl lg:ml-60">© Copyright by Daburu 2025 <br className="lg:hidden"/> All rights reserved.</p>
            <div className="sns flex flex-row gap-4 lg:mr-20">
                    <a className="w-10 h-10 lg:w-15 lg:h-15 flex items-center justify-center rounded-[50%] bg-black border border-white" href="https://github.com/Dablestar">
                        <img className="w-5 h-5 lg:w-10 lg:h-10" src={github} alt="Social Icon 1" />
                    </a>
                    <a className="w-10 h-10 lg:w-15 lg:h-15 flex items-center justify-center rounded-[50%] bg-linear-to-r [background:linear-gradient(60deg,#EEDC35_0%,#F26032_30%,#FF0303_65%,#941EFC_100%)]" href="https://www.instagram.com/buruchoi/">
                        <img className="w-5 h-5 lg:w-10 lg:h-10" src={instagram} alt="Social Icon 2" />
                    </a>
                    <a className="w-10 h-10 lg:w-15 lg:h-15 flex items-center justify-center rounded-[50%] bg-[#0077B5] !mr-20" href="https://www.linkedin.com/in/jungbyn-choi-ab8248285/">
                        <img className="w-5 h-5 lg:w-10 lg:h-10" src={linkedin} alt="Social Icon 3" />
                    </a>
                </div>
        </footer>
    )
}
export default Footer