// import { useState } from "react";
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment ,selectCount2} from '../store/counterSlice'

const Counter = ({changeCount})=>{
  // const [number, setNumber] = useState(0);
  // changeCount(number);
  //selectCount2 = select.counter2.value
  const number = useSelector(selectCount2)
  const dispatch = useDispatch()

  return(
    <div>
      <h2>Counter</h2>    
      <button type="button" onClick={()=>{
          dispatch(decrement())
          // let num = number;
          // setNumber(--num);
        }        
      }>-</button>
      <input type="text" readOnly value={number} ></input>
      <button type="button" onClick={()=>{
          dispatch(increment())
          // let num = number;
          // setNumber(++num);
        }        
      }>+</button>
    </div>
  )
}
export default Counter;