import React, { useState } from 'react'

import './Todo_List';

export const Todo_List = () => {
     const [Element, setElement]=useState(0)
     function changeinput() {
          

          
     }

     function handleclck(){
          

     }
  return (
    <div id='div1'>

     <input type="text" id='search' />
     <button id='add'  onClick={handleclck}>Add Element</button>
<ul>
     <li>Javascript</li>
     <li>C++</li>
     <li>pythen</li>
</ul>
     
     </div>
  )
}
