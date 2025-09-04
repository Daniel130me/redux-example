import  { useSelector, useDispatch } from "react-redux";
import { generate } from "./numberSlice.js";
const Home = () => {
  const val = useSelector((state) => state.number.value)
  const dispatch = useDispatch();
const handlegenerate = () => {
    dispatch(generate(Math.random()*100))
}
  return (
    <div>
      <h1>Home Page</h1>
      <p>{val}</p>
      <button type="button" onClick={handlegenerate}>Generate</button>
    </div>
  );
}

export default Home;