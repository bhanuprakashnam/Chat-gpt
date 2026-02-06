import { createContext, useCallback, useState } from "react";
import runChat from "./Gemini.jsx";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input,setInput] = useState("");
    const [recentPrompt,setRecentPrompt] = useState('');
    const [prevPrompts,setPrevPrompt] = useState([]);
    const [showResult,setShowResult] = useState(false);
    const [loading,setLoading] = useState(false);
    const [resultData,setResultData] = useState("");

    const delayPara = (index, nextWord) => {};

    const onSent = useCallback(async () => {

      setResultData("");
      setLoading(true);
      setShowResult(true);
      setRecentPrompt(input);
      setPrevPrompt(prev=>[...prev,input]);

      const response = await runChat(input);

      let responseArray = response.split("**");
      let newResponse = "";

      for (let i = 0; i < responseArray.length; i++) {
        if (i === 0 || i % 2 !== 1) {
          newResponse += responseArray[i];
        } else {
          newResponse += `<b>${responseArray[i]}</b><br/>`;
        }
      }

      let finalResponse = newResponse.split("*").join("<br/>");

      setResultData(finalResponse);
      setLoading(false);
      setInput("");

    }, [input]);

  
    const contextValue = {
      prevPrompts,
      setPrevPrompt,
      onSent,
      setRecentPrompt,
      recentPrompt,
      showResult,
      loading,
      resultData,
      input,
      setInput
    };

    return (
      <Context.Provider value={contextValue}>
        {props.children}
      </Context.Provider>
    );
};

export default ContextProvider;
