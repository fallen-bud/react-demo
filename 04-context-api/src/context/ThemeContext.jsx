import React from 'react'
import {createContext} from 'react'



export const ThemeDataContext = createContext()



const ThemeContext = (props) => {

   
  return (
    <div>
        <ThemeDataContext.Provider value = 'Mushahid'>
            {props.children} 
        </ThemeDataContext.Provider>
    </div>
  )
}

export default ThemeContext


// creaye karo context

// data provide karo

// use karo data ko