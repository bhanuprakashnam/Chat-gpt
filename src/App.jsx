
import './App.css'
import {motion} from "framer-motion";
import { useContext, useRef, useState } from "react";
import Header from './Header.jsx';
import { Context } from './Context.jsx';

function App() {
 const [extended, setExtended] = useState(false);
 const {onSent,prevPrompts,setRecentPrompt} = useContext(Context)
  
  return (
    <>
      <div className="flex w-full h-screen overflow-hidden">

  {/* Sidebar Start */}
  <div className="relative max-h-[100%] w-64  rounded-xl overflow-y-hidden">

    <div className="absolute max-h-[70%] w-64 text-center ">
      <button 
        className="text-black text-2xl" 
        onClick={() => setExtended(prev => !prev)}
      >
        ☰
      </button>

      <div className="text-3xl text-black mt-6">
        +
      </div>

      {extended && (
        <div className="absolute overflow-y-auto  rounded-lg max-h-[400%] w-64 my-2  overflow-x-hidden">
          <p className="w-50 bg-cyan-500 text-white rounded-full h-6 mx-7">
            Recent
          </p>

          {prevPrompts.map((item, index) => (
            <div 
              key={index} 
              className=" rounded-full mx-2 py-2"
            >
              <p className="text-teal-700 text-sm px-4">
                🗨️ {item}...
              </p>
            </div>
          ))}
        </div>
      )}
    </div>

    <div className="fixed max-h-[40%] w-64  text-center space-y-6 text-black bg-white my-120">
      <div>❕ Help</div>
      <div>⚡ Activity</div>
      <div>⚙ Settings</div>
    </div>

  </div>
  {/* Sidebar End */}

  {/* Main Content */}
  <div className="flex-1 bg-white">
    <Header />
  </div>

</div>

 </>
  );
}

export default App;
