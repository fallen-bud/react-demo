import React from 'react'

const App = () => {

  // function btnClicked(){
  //   console.log('button is clicked');
    
  
  return (
    <div>
     

      <input onChange = {function(elem){
        console.log(elem.target.value);
        
      }} type="Text" placeholder = 'Enter something' />


    </div>
  )
}

export default App