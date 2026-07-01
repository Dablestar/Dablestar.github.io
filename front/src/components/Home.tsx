import { useTranslation } from "react-i18next"

function Home(){
   const { t } = useTranslation();

   return(
      <div className="w-full">
         <header className="w-full max-w-6xl pt-6 pb-2 lg:pt-5 text-center lg:text-left">
                <div className="welcomeText mt-2 text-5xl md:text-6xl font-black tracking-tight text-gray-900">
                     <span>{t("welcome")}</span>
                  </div>
                  <p className="description mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose lg:hidden">
                     {t("home_instruction_mobile")}
                  </p>
                  <p className="description mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose hidden lg:block">
                     {t("home_instruction")}
                  </p>
                  <p className="techStackDescription text-md font-thin">{t("made_with")}: React Typescript, Tailwind CSS, Express.js</p>
            </header>
         
         <hr className="!mt-5"/>
         <h2 className="text-2xl font-semibold mt-5">{t("home_table_version_history")}</h2> 
         <div className="updateLog gap-4 place-items-center mt-5">
            <table className="versions w-full text-center xl:text-2xl lg:text-xl md:text-lg sm:text-sm">
               <thead className="h-10 font-regular border-b border-gray-600">
                  <tr>
                     <th>{t("home_table_version")}</th>
                     <th>{t("home_table_description")}</th>
                     <th>{t("home_table_date")}</th>
                  </tr>
               </thead>
               <tbody>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.0</td>
                     <td className="font-thin">{t("home_table_v1.0.0")}</td>
                     <td className="font-thin">2025-09-15</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.1</td>
                     <td className="font-thin">{t("home_table_v1.0.1")}</td>
                     <td className="font-thin">2025-09-16</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.2</td>
                     <td className="font-thin">{t("home_table_v1.0.2")}</td>
                     <td className="font-thin">2026-02-18</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.3</td>
                     <td className="font-thin">{t("home_table_v1.0.3")}</td>
                     <td className="font-thin">2026-03-27</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.4</td>
                     <td className="font-thin">{t("home_table_v1.0.4")}</td>
                     <td className="font-thin">2026-04-22</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.5</td>
                     <td className="font-thin">{t("home_table_v1.0.5")}</td>
                     <td className="font-thin">2026-04-30</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.6</td>
                     <td className="font-thin">{t("home_table_v1.0.6")}</td>
                     <td className="font-thin">2026-05-18</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.7</td>
                     <td className="font-thin">{t("home_table_v1.0.7")}</td>
                     <td className="font-thin">2026-06-24</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.8</td>
                     <td className="font-thin">{t("home_table_v1.0.8")}</td>
                     <td className="font-thin">2026-07-01</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
   ) 
}
export default Home