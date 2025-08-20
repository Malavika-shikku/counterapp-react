import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./counter.css"; // for neon glow styles
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "../redux/counterSlice";


function Counter() {
  const [amount,setAmount] = useState(0)
  const {count} = useSelector(state=>state.counterReducer)
  const dispatch =useDispatch()

  const handleIncrement = ()=>{
    if(amount){
      //dispatch action
      dispatch(incrementByAmount(amount))

    }else{
      alert("please enter a valid amount!!!")
    }
  }
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 app-bg">
      <div className="counter-card p-4 rounded-4 shadow-lg text-center">
        <h2 className="mb-4 app-title">⚡ Counter App ⚡</h2>

        <h1 className="display-2 text-glow">{count}</h1>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <button
            className="btn app-btn neon-btn"
            onClick={()=>dispatch(decrement())}
        
          >
         Decrement
          </button>
          <button
            className="btn app-btn neon-btn"
            onClick={()=>dispatch(reset())}
            
          >
            Reset
          </button>
          <button
            className="btn app-btn neon-btn"
            onClick={()=>dispatch(increment())}
           
          >
            Increment
          </button>
        </div>

        <div className="d-flex mt-4 gap-2">
          <input onChange={e=>setAmount(e.target.value)}
            type="number"
            className="form-control neon-input"
            placeholder="Enter amount to increment..."
            
          />
          <button onClick={handleIncrement}
            className="btn app-btn neon-btn"
            
          >
            Increment by Amount
          </button>
        </div>
      </div>
    </div>

    
  )
}

export default Counter