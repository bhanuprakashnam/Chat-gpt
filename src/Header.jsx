import React, { useContext } from "react";
import { Context } from "./Context.jsx";
import play from './child.mp4';
function Header() {

  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  return (
    <>
      <div  className="relative grid h-158 w-full bg-white overflow-y-hidden overflow-x-hidden -hide" >
        <video
                src={play}
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-158 object-cover"
              />
        

      <div className="absolute inline-flex h-30 w-268 ">
          <div className="h-20 w-200 ">
            <h1 className=" text-shadow-lg mx-20 my-4 text-black "><u>PLUTO</u></h1>
          </div>

          <div className="h-20 w-18 my-6">
            <img
              className="h-17 w-17  rounded-full bg-cover bg-center text-shadow-lg"
              src="https://cutiedp.com/wp-content/uploads/2025/07/cartoon-boy-dp-7.webp"
            />
          </div>
        </div>
        {!showResult?<>
        <div className="animate-pulse absolute h-25 w-full my-21 ">
          <h1 className=" mx-20 text-xl text-semibold text-shadow-lg/20  text-black">Hello ,Everyone..</h1>
          <h2 className=" text-4xl text-semibold mx-20 my-6 text-shadow-lg/80 text-black">
            HOW CAN I HELP YOU = TO-DAY .....
          </h2>
        </div>
        
        <div className="absolute inline-flex h-60 w-200 gap-4 mx-40 my-60">
          <div className=" h-50 w-50 text-white rounded-xl hover:bg-pink-950 my-6 ">
            <p className="font-sans font-medium text-center text-shadow-lg/20 my-15">
              see the beautiful places of nature
            </p>
                💡
          </div>

          <div className="animate-bounce h-50 w-50  rounded-xl text-center hover:bg-cyan-950 my-6">
            <p className="font-medium text-shadow-lg text-center my-15 text-white">
              never blame others instead in it
            </p>
            👍🏻
          </div>

          <div className="animate-bounce  h-50 w-50  rounded-xl hover:bg-emerald-950 my-6">
            <p className="font-medium text-shadow-lg text-center my-15 text-white ">
              create a New Gemini for chat process
            </p>
            ⧉
          </div>

          <div className=" h-50 w-50  rounded-xl hover:bg-red-950 my-6">
            <p className="text-white font-medium text-shadow-lg text-center my-15">
              moving to the world of new AI era..
            </p>
            ⚙
          </div>
        </div>
        </>
        :<div className="absolute my-21 text-red-800 ">
             <div className="">
              <p className="text-black text-semibold mx-10 text-orange-400 ">{recentPrompt}</p>
            </div>
            <div className="max-h-[340px] max-w-[340%] overflow-y-auto  text-black">
               {loading ? (
               <div className="animate-pulse h-22 w-200 mx-10 my-4">
               <div className="h-4 w-200 bg-black"></div>
              <div className="h-4 w-200 bg-black my-1"></div>
               <div className="h-4 w-200 bg-black my-1"></div>
               </div>
                ) : (
                  <div
                  className="text-teal-600 mx-10 max-w-[90%] p-4 bg-white/30 backdrop-blur-sm rounded-2xl 
                   overflow-hidden"
                        dangerouslySetInnerHTML={{ __html: resultData }}
                      ></div>
                   )}
             </div>

          </div>
        }       
        <div className="absolute inline-flex  h-16 w-220 mx-30 rounded-xl my-120 ">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className="h-9 w-190 text-center text-semibold border-1 boredr-slate-200 rounded-xl my-3 mx-6 text-red-800 bg--slate-100 focus-outline-none bg-white  "
            type="text"
            placeholder="Search any Prompt Here...."
          />

          <div className=" inline-flex h-16 w-90 mx-34 text-center ">
           <img className="h-9 w-18 text-center rounded-full my-5" src="https://i.pinimg.com/564x/0c/bb/aa/0cbbaab0deff7f188a7762d9569bf1b3.jpg" />
           <img className="h-9 w-18 text-center rounded-full mx-8 my-5" src="https://thumbs.dreamstime.com/b/voice-control-icon-trendy-voice-control-logo-concept-white-b-voice-control-icon-trendy-voice-control-logo-concept-white-131171556.jpg" />
            <img
              onClick={() => onSent(input)}
              className="h-9 w-18 mx-3 my-5 text-center rounded-full bg-slate-100"
              src="https://media.istockphoto.com/id/1290684294/vector/send-message-icon.jpg?s=612x612&w=0&k=20&c=8vwd4PDMzEELKMUrTQ7LZnpngAN5Bzs55sRJ09sA8FU="
            />
          </div>
        </div>

        <div className="absolute h-10 w-255 text-center font-medium my-138">
          <p className="text-emerald-950">Gemini may display inaccurate info. Terms & Conditions Apply....<u className="text-yellow-800">GEMINI.API CHATBOX</u></p>
          <p className="my-1 text-yellow-900"><u>www.C-hat.Gpt.com</u></p>
        </div>
    
      </div>
    </>
  );
}

export default Header;
