import { useEffect, useState } from 'react'
import { getPosts,getRandomUser} from './API'
import PostCard from './component/Postcard'

import './App.css'
import UserCard from './component/UserCard';



function App() {
  const [data, setData] = useState(null);
  const [userData, setUserData] = useState(null);
 
useEffect(()=> {
  getPosts().then((posts)=> setData(posts));
},[])

useEffect(()=> {  
  getRandomUser().then(user=>setUserData(user.data[0]));
},[] )
const refresh = () => {
  getRandomUser().then(user=>setUserData(user.data[0]));
}
console.log(userData); 
  return (
   <div className="api">
    {userData && <UserCard user={userData}/>}
    <button onClick={refresh}>Refresh User</button>
   {
    data ?  data.map((e) => <PostCard key={e.id} title={e.title} body={e.body}/>):<p>No data</p>
   }
   </div> 
  )
}

export default App;
