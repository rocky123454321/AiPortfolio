import React , {useState} from 'react';
import { Paperclip, Mic, ArrowUp, Sparkles } from 'lucide-react';

const Chatpage = () => {
 const [ input , setInput] = useState("")
 const [haveChat , setHaveChat]  =  useState(true)
  const handleSuggest = (text)=>{
setInput(text)
  }

   const handleSend = (e) => {
  e.preventDefault();
  setInput("");
  setHaveChat(false)
};
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      
      {/* 1. Header Icon & Title */}
     {haveChat && 
      <div className="flex flex-col items-center text-center mb-12">
        <div className="mb-6">
          <Sparkles size={32} className="text-gray-900" />
        </div>
        <h1 className="text-3xl md:text-4xl font-medium text-gray-800 tracking-tight">
          Ask our AI anything about me..
        </h1>
      </div>}

      {/* 2. Message Input Bar */}
      <div className={` ${haveChat ? "w-full max-w-2xl relative mb-10" : "w-full  max-w-2xl absolute bottom-5"}`}>
        <div className="flex items-center bg-white border border-gray-200 rounded-full px-5 py-3 shadow-sm focus-within:shadow-md focus-within:border-gray-300 transition-all">
          
          <button className="text-gray-400 hover:text-gray-600 transition-colors mr-3">
            <Paperclip size={20} />
          </button>
          
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}  
            placeholder="Message Me..." 
            className="flex-1 bg-transparent border-none outline-none text-gray-700 text-base placeholder-gray-400"
          />

          <div className="flex items-center gap-3">
            <button  className="text-gray-400 hover:text-gray-600 transition-colors">
              <Mic size={20} />
            </button>
          <button 
  onClick={handleSend} 
  className="bg-[#D94E28] text-white p-2 rounded-full hover:bg-[#BF3F1D] transition-colors shadow-sm"
>  <ArrowUp size={20} strokeWidth={3} />
</button>
          </div>
        </div>
      </div>

      {/* 3. Suggestions Section - Isaisa na ang buttons at walang extra padding sa parent */}
   {haveChat && 
      <div className="w-full max-w-2xl">
        <p className="text-[#D94E28] font-semibold text-sm mb-5 uppercase tracking-wide">
  Suggestions on what to ask Our AI
</p>
        
        <div className="flex flex-col items-start gap-4">
          <button
  onClick={() => handleSuggest("Send me the whole project that you have")}
  className="text-gray-700 hover:text-black text-lg font-normal transition-colors duration-200"
>
  Send me the whole project that you have
</button>
          
          <button onClick={()=> handleSuggest("Show your skills")} className="text-gray-700 hover:text-black text-lg font-normal transition-colors duration-200">
            Show your skills
          </button>
          
          <button onClick={()=> handleSuggest("How can you help my business?")} className="text-gray-700 hover:text-black text-lg font-normal transition-colors duration-200">
            How can you help my business?
          </button>
          
          <button onClick={()=> handleSuggest("Generate website idea")} className="text-gray-700 hover:text-black text-lg font-normal transition-colors duration-200">
            Generate website idea
          </button>
        </div>
      </div>

   }
    </div>
  );
};

export default Chatpage;