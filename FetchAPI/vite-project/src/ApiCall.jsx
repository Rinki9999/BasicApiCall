import React, {useEffect , useState} from 'react'
import {Link} from 'react-router-dom'
function ApiCall(){

    const [profile , setProfile] = useState(null)

    useEffect(()=>{
async function profile(){
    const res=await fetch('http://localhost:4000')
    const data=await res.json()
    setProfile(data.data)
    console.log(data.data);
    
}

    profile()

    } ,[])
    const handleClick=(e)=>{
        console.log(profile[e.target.id]);
        localStorage.setItem('item' , JSON.stringify(profile[e.target.id]))
        
    }
return(
    <div>
        <h1> Profiles</h1>
     { profile && profile.map((user , index)=>{
        return(
  <div key={user.id}>
          <h2>{user.first_name}   {user.last_name}</h2>
          <p> {user.email}</p>
           
         <Link to={'/ProfileShow'}><button id={index} onClick={handleClick}>View profile</button></Link>
        
        </div>
        )
      
     })}
    </div>
)

}
export default ApiCall