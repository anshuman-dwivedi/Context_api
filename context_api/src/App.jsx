import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createContext } from 'react'
import ChildA from './components/ChildA'

const userContext=createContext();
function App(){
  const[user,setUser]=useState({name:"Love"});
return (
    <>
    <userContext.Provider value={user}>
   <ChildA/>
   </userContext.Provider>
    </>
  )
}

export default App
export {userContext}































/*  import A from './components/ChildA'
import B from './components/ChildB'
import C from './components/ChildC'
function App() {
  const [count, setCount] = useState(10)
const inputRef=useRef();
let hello=count;
const x=useCallback(function()
{
  console.log(inputRef.current.focus());
   const a=inputRef.current.value;
  console.log(a);
  inputRef.current.value='Hello'; 
console.log(hello);
},[hello])

const a=[1,2,3,4];

const y=useMemo(()=>{
  return a;
}, []);



const handleCount=()=>{
   console.log(hello);
  console.log(count);
  console.log(a);
  console.log(y);
 a.push(5);
  a[2]=7;
}
  return (
    <>
     <input type='text' ref={inputRef}/>
     <button onClick={x}>Click Me</button>
     <button onClick={()=>setCount(count+1)}>Increase</button>
     <button onClick={handleCount}>Check</button>

     <A/>
     <B/>
     <C/>
    </>
  )
}
 */
