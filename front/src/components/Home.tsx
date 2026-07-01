function Home(){
   return(
      <div className="w-full">
         <div className="welcomeText w-full text-4xl align-center font-regular">
            <span>Welcome!</span>
         </div>
         <p className="description text-md font-thin !mt-5 lg:hidden ">This is my portfolio a.k.a personal webpage. <br/> 
            Press the button on the right top to navigate</p>
            <p className="description text-md font-thin !mt-5 hidden lg:block lg:text-xl">This is my portfolio a.k.a personal webpage. <br/> 
            Press the buttons on the left bar to navigate</p>
         <p className="techStackDescription text-md font-thin">Made with: React Typescript, Tailwind CSS, Express.js</p>

         
         <hr className="!mt-5"/>
         <h2 className="text-2xl font-semibold mt-5">Update Log</h2> 
         <div className="updateLog gap-4 place-items-center mt-5">
            <table className="versions w-full text-center xl:text-2xl lg:text-xl md:text-lg sm:text-sm">
               <thead className="h-10 font-regular border-b border-gray-600">
                  <tr>
                     <th>Version</th>
                     <th>Update</th>
                     <th>Date</th>
                  </tr>
               </thead>
               <tbody>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.0</td>
                     <td className="font-thin">Initial Release</td>
                     <td className="font-thin">2025-09-15</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.1</td>
                     <td className="font-thin">Added Scroll Restoration</td>
                     <td className="font-thin">2025-09-16</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.2</td>
                     <td className="font-thin">Changed Profile Pic & Updated Threads</td>
                     <td className="font-thin">2026-02-18</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.3</td>
                     <td className="font-thin">Connecting Firestore</td>
                     <td className="font-thin">2026-03-27</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.4</td>
                     <td className="font-thin">Fixing Navigation Animation and Scroll Issue</td>
                     <td className="font-thin">2026-04-22</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.5</td>
                     <td className="font-thin">Added Projects Menu</td>
                     <td className="font-thin">2026-04-30</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.6</td>
                     <td className="font-thin">Applied Responsive Design to Navigation Menu and Home</td>
                     <td className="font-thin">2026-05-18</td>
                  </tr>
                  <tr className="h-10 border-b border-gray-600">
                     <td className="font-regular">v1.0.7</td>
                     <td className="font-thin">Fixed Threads functionality </td>
                     <td className="font-thin">2026-06-24</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
   ) 
}
export default Home