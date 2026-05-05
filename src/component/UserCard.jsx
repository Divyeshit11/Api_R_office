const UserCard = (props) => {
    console.log(props.user);
    
    return (
        <div className='user-card'>
           
           
           <h3> Name: {props.user.firstname} {props.user.lastname}</h3>
           <p>Email: {props.user.email}</p>
           
           <p>Username: {props.user.username}</p>
           <p>Password: {props.user.password}</p>
           <p>IP: {props.user.ip}</p>
           <p>Website: {props.user.website}</p>
           
            </div>

 
    )
}
export default UserCard;