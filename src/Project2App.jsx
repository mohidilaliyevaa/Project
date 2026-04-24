import { useState } from 'react'

import Project2 from './Project2'
// import LiveInput from './LiveInput'

function Project2App() {
  const [count, setCount] = useState(0)
  

  return (
   <div>
    <Project2 
    />
    {/* <LiveInput /> */}
   </div>
  )
}

export default Project2App;
