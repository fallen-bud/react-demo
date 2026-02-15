import React, {useState} from 'react'
const App = () => {

  // const [num, setNum] = useState(23)

  // function changeNum(){
  //   setNum(34);
  // }

  // return (
  //   <div>
  //     <h2>The value of number is {num} </h2>
  //     <button onClick = {changeNum}>Click to change Number</button>
  //   </div>
  // )



  //  ******************** lets do this with objects

  // const [num, setNum] = useState({user : "Munazir",age : 20});

  // const btnClick = () => {
  //   const newNum  = {...num};
  //   newNum.user = "Aman";
  //   newNum.age = 23
  //   setNum(newNum)
  // }


  // return (
  //   <div>
  //     <h2> {num.user},{num.age} </h2>
  //     <button onClick = {btnClick}>click to see new user</button>
  //   </div>  
  //   )



  // ************************  FORM HANDLING
  
  
  const submitHandler = (elem) => {
    elem.preventDefault();    // to prevent default form behavio ur
    console.log("form submitted ");
    
    
  }
  
  return (
    <div>
      <form onSubmit = {(elem) => {
        submitHandler(elem)
      } }>
        <input type="text" placeholder = 'Enter your name'
         />
        <button>Submit</button>
      </form>
    </div>

  )
}

export default App 