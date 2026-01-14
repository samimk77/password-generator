import { use, useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] =useState(false);
  const [charAllowed,setCharAllowed]=useState(false);
  const [password,setPassword]=useState("");

  const passwordref =useRef(null)
   
  const passwordgenrator = useCallback(() =>{
    let pass =""
    let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if(numberAllowed) {
      str+="0987654321"
    }
    if(charAllowed){
      str+="@#$%^&*(){}[]~`+-_"
    }

    for(let i=1 ; i<length;i++){
      let charindex = Math.floor(Math.random()*str.length +1) //isse ek index milega
       pass+=str[charindex];
    }

    

   setPassword(pass)


  } , [length,numberAllowed,charAllowed,setPassword])

  const copy_to_clipboard = useCallback(()=>{
    passwordref.current.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordgenrator()
  },[length,numberAllowed,charAllowed]) //agar isme se kuch change hoga toh func ko phirse run krdo


  return (
    <>
    <div className='w-full max-w-xl mx-auto shadow-md rounded-xl 
    px-4 py-5 mt-10 text-orange-900 bg-gray-700'>
    <h1 className='text-white text-center text-2xl my-3 '>Password Genrator</h1>
    <div className='flex rounded-2xl overflow-hidden mb-8 mt-5 bg-white'>
    <input
    type='text'
    value={password}
    className=" w-full py-1 px-3"

    readOnly
    ref={passwordref}
   
     />
     <button
   
     onClick={copy_to_clipboard}
   
      className='active:translate-x-0.5 hover:bg-blue-900 bg-blue-700 px-2 py-1.5 shrink-0 text-white cursor-pointer'>copy</button>

        </div>
       <div className='flex gap-10'>
      <div className='flex items-center text-white gap-2 '>
      <input 
        type='range'
        min={5}
        max={30}
        value={length}
        className='cursor-pointer'
        onChange={(e) => {setLength(e.target.value)} }
        
      />
      <label>Length : {length}</label>

      </div>

      <div className='flex items-center text-white gap-2'>
      <input 
        type='checkbox'
        defaultChecked={numberAllowed}
        id='numberInput'
        onChange={()=>{
          setNumberAllowed((prev)=>!prev);
        }}
        class="scale-180"
      
      
      />
        <label>Numbers</label>
      


      </div>

      <div className='flex items-center text-white gap-2'>
      <input 
        type='checkbox'
        defaultChecked={charAllowed}
        id='charInput'
        onChange={()=>{
          setCharAllowed((prev)=>!prev)
        }}
        class="scale-180"
      
      />
        <label>Characters</label>
      </div>
    </div>
 </div>
    </>
  )
}

export default App
