import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import {MyContext} from "./MyContext.jsx";
import { useContext,useState,useEffect } from "react";
import { ScaleLoader } from "react-spinners";
function ChatWindow(){
    const {prompt,setPrompt,reply,setReply,currThreadId,prevChats,setPrevChats,setNewChat}=useContext(MyContext);
    const [loading,setLoading]=useState(false);
    const[isOpen,setIsOpen]=useState(false);
    const getReply=async()=>{
        console.log("message",prompt,"threadId",currThreadId);
        setLoading(true);
        setNewChat(false);
        const options={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                message:prompt,
                threadId:currThreadId
            })
        };
        try{
            const response=await fetch("http://ec2-16-179-150-126.ap-southeast-2.compute.amazonaws.com:8000/api/chat",options);
            const res=await response.json();
            console.log(res);
            setReply(res.reply);
        }catch(err){
            console.log(err);
        }
        setLoading(false);
    }
    //Append new chat to previousChats
    useEffect(()=>{
        if(prompt && reply){
            setPrevChats(prevChats=>(
                [...prevChats,{
                    role:"user",
                    content:prompt
                },{
                    role:"assistant",
                    content:reply
                }]
            ));
        }
        setPrompt("");
    },[reply])

    const handleProfileClcik=()=>{
        setIsOpen(!isOpen);
    }

    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>sigmaGPT&nbsp;<i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClcik}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {
                isOpen &&
                <div className="dropDown">
                    <div className="dropDownItem">
                        <i className="fa-solid fa-cloud-arrow-up"></i>
                        Upgrade Plan
                    </div>
                    <div className="dropDownItem">
                        <i className="fa-solid fa-gear"></i> Setting
                    </div>
                    <div className="dropDownItem">
                        <i className="fa-solid fa-right-from-bracket"></i>
                        Log-out
                    </div>
                </div>
            }
            <Chat>

            </Chat>
            <ScaleLoader color="white" loading={loading}>

            </ScaleLoader>
            <div className="chatInput">
                <div className="inputBox">
                    <input type="text" placeholder="Ask anything"
                    value={prompt}
                    onChange={(e)=>setPrompt(e.target.value)}
                    onKeyDown={(e)=>e.key==='Enter'? getReply(): ''}
                    />
                    <div id="submit" onClick={getReply}>
                       <i className="fa-solid fa-paper-plane"></i> 
                    </div>
                </div>
                <p className="info">
                    sigmaGPT can make mistake. Check important info. See Cookies Perferences
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;