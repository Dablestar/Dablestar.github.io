function Home(){
   return(
      <div className="w-full">
         <div className="welcomeText">
            <span className="welcomeText w-full text-4xl align-center font-regular">Welcome!</span>
         </div>
         <p className="description text-xl font-thin !mt-5 lg:hidden">This is my portfolio a.k.a personal webpage. <br/> 
            Press the button on the right top to navigate</p>
            <p className="description text-xl font-thin !mt-5 hidden lg:block">This is my portfolio a.k.a personal webpage. <br/> 
            Press the buttons on the left bar to navigate</p>
         <p className="techStackDescription text-xl font-thin">Made with: React Typescript, Tailwind CSS, Express.js</p>

         
         <hr className="!mt-5"/>
         <h2 className="text-2xl font-regular">Update Log</h2> 
         <div className="updateLog grid grid-cols-3 gap-4 place-items-center w-full mt-5">
            <div className="versions font-regular xl:text-2xl lg:text-xl md:text-lg sm:text-sm">
               <ul>
                  <li>v1.0.0</li>
                  <li>v1.0.1</li>
                  <li>v1.0.2</li>
                  <li>v1.0.3</li>
                  <li>v1.0.4</li>
                  <li>v1.0.5</li>
                  <li>v1.0.6</li>
               </ul>
            </div>
            <div className="updateContents">
               <ul className="updateList whitespace-nowrap font-thin text-pretty xl:text-2xl lg:text-xl md:text-lg sm:text-sm">
                  <li>Initial Release</li>
                  <li>Added Scroll Restoration</li>
                  <li>Changed Profile Pic & Updated Threads</li>
                  <li>Connecting Firestore</li>
                  <li>Fixing Navigation Animation and Scroll Issue</li>
                  <li>Added Projects Menu</li>
                  <li>Applied Responsive Design to Navigation Menu and Home</li>
               </ul>
            </div>
            <div className="updateDates">
               <ul className="updateDates font-thin xl:text-2xl lg:text-xl md:text-lg sm:text-sm">
                  <li>2025-09-15</li>
                  <li>2025-09-16</li>
                  <li>2026-02-18</li>
                  <li>2026-03-27</li>
                  <li>2026-04-22</li>
                  <li>2026-04-30</li>
                  <li>2026-05-18</li>
               </ul>
            </div>
         </div>
      </div>
   ) 
}
export default Home