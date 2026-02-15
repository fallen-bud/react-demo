import React, {useState} from 'react'
import axios from 'axios'
import useEffect from 'react'

const App = () => {

  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=40');

    setUserData(response.data);

  }

   useEffect(function(){
    getData()
  },[])
  

  let printUserData = 'No user available '

  if(userData.length>0) {
    printUserData =  userData.map(function(elem,idx){

      return <div key = {idx}>
       <a href = {elem.url} target = '_blank'>
        <div className = 'h-40 w-44 overflow-hidden bg-white rounded-xl'>
           <img className = 'w-full h-full object-cover' src={elem.download_url} alt="" />
        </div>
        <h2 className = 'font-bold text-lg'>{elem.author}</h2>
        </a>
      </div>   
    })
  }

  return (
    <div className = 'bg-black h-screen p-4 text-white'>
    <button onClick = {getData} 
     className = 'bg-green-600 py-2 px-3 active:scale-95 rounded text-white'>Get data</button>

     <div className = 'flex flex-wrap gap-4'> 
      {printUserData}
     </div>
    </div>
  )
}

export default App