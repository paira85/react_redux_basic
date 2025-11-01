import { useSelector } from "react-redux";
import { selectCount2 } from "../store/counterSlice";

// const DisplayCount = ({count})=>{
const DisplayCount = () =>{
  const count1 = useSelector(selectCount2)
  const count2 = useSelector(state => state.counter_2.value)
  
  return(
    <div>
      <h2>Display Counter</h2>  
      <input type="text" value={count1} readOnly></input>
      <input type="text" value={count2} readOnly></input>
    </div>
  ) 
}
export default DisplayCount;

