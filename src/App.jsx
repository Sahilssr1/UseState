import { useState } from 'react';

const App = () => {

  const [num, setnum] = useState(0)

  function incresenum() {
    setnum(num+1);
  }

  function decreasenum() {
    setnum(num-1);
  }

  function jump() {
    setnum(num+5);
  }
  return (
    <div className="box">
         <h1 className="class">{num}</h1>
         <div className="btn-container">
      <button onClick={incresenum} className="btn">increase</button>
      <button onClick={decreasenum} className="btn">decrease</button>
      <button onClick={jump} className="btn">jumpby5</button>
    </div>
    </div>
  )
}

export default App
