import './Sidebar.css';
import { useContext, useEffect } from 'react';
import {MyContext} from "./MyContext";
import {v1 as uuidv1} from "uuid";

function Sidebar(){
    const{allThreads,setAllThreads,currThreadId,setNewChat,setPrompt,setReply,setCurrThreadId,setPrevChats}=useContext(MyContext);
    const getAllThreads=async()=>{
        try{
           const response=await fetch("http://ec2-16-179-150-126.ap-southeast-2.compute.amazonaws.com:8000/api/thread");
           const res=await response.json();
           const filteredData=res.map(thread=>({threadId:thread.threadId,title:thread.title}));
           setAllThreads(filteredData);
        }catch(err){
            console.log(err);
        }
    };

    useEffect(()=>{
        getAllThreads();
    },[currThreadId])

    const createNewChat=()=>{
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    }

    const changeThread= async(newThreadId)=>{
        setCurrThreadId(newThreadId);
        try{
            const response=await fetch(`http://ec2-16-179-150-126.ap-southeast-2.compute.amazonaws.com:8000/api/thread/${newThreadId}`);
            const res=await response.json();
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        }catch(err){
            console.log(err);
        }
    }
    const deleteThread=async(threadId)=>{
        try{
            const response=await fetch(`http://ec2-16-179-150-126.ap-southeast-2.compute.amazonaws.com:8000/api/thread/${threadId}`,{method:"DELETE"});
            const res=await response.json();
            console.log(res);
            //updated thread re-render
            setAllThreads(prev=>prev.filter(thread=>thread.threadId!==threadId));
            if(threadId===currThreadId){
                createNewChat();
            }
        }catch(err){
            console.log(err);
        }
    }
    return(
        <div>
            <section className='sidebar'>
            {/* new chat button */}
            <button onClick={createNewChat}>
                <img src="src/assets/blacklogo.png" alt="gpt logo" className='logo'/>
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>


            {/* history */}
            <ul className='history'>
                {
                    allThreads?.map((thread,idx)=>(
                        <li key={idx} onClick={()=>changeThread
                        (thread.threadId)}
                        className={thread.threadId===currThreadId?"highlighted":" "}
                        >{thread.title}
                        &nbsp;&nbsp;
                        <i className="fa-solid fa-xmark"
                        onClick={(e)=>{
                            e.stopPropagation();//Stop event bubbing
                            deleteThread(thread.threadId);
                        }}
                        ></i>
                        </li>
                    ))
                }
            </ul>


            {/* sign */}
            <div className="sign">
                <p>By ApnaCollege &hearts; </p>
            </div>
            </section>
        </div>
    )
}

export default Sidebar;