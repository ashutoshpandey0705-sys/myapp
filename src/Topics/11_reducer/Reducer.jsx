import React, { useReducer } from 'react'
import{initialState, reducerfunc} from "./reducerFunc";



const Reducer = () => {
    const [state, dispatch]= useReducer(reducerfunc,initialState);
  return (
    <div >
        <h1 className='text-center text-4xl'>learn useReducer {state}</h1>

        <button className='bg-gray-300 m-3' onClick={()=> dispatch ("incre")}>
            increment
        </button>

        <button className='bg-gray-300 m-3' onClick={()=> dispatch ("decre")}>
            decre
        </button>

        <button className='bg-gray-300 m-3' onClick={()=> dispatch ("reset")}>
            reset
        </button>
    </div>
  );
};

export default Reducer