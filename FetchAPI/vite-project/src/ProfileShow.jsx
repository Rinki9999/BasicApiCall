import { useLocation } from "react-router-dom";
function ProfileShow(){
   const userData=localStorage.getItem('item')
   const user=JSON.parse(userData)
   console.log(user);
   

   return (
    <div>
        <p>{user.email}</p>
    </div>
   )
}
export default ProfileShow