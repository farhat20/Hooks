import React from 'react'
import { UserContext } from '../App'

function CompA() {
    const {users, setUsers} = React.useContext(UserContext);

    const handleSubmit = (e) => {
        e.preventDefault() // empeche the default form submission behavior
        console.log(e.target)  // e.target is the form element
        const name = e.target[0].value  // e.target[0] is the first input element
        const age = e.target[1].value   // e.target[1] is the second input element
        console.log(name, age)
        setUsers([...users, {name, age}]) // spread operator to add new user to the existing users array
    }
  return (
    <div>
        <h2>Formulaire Utilisateur</h2>
        <form onSubmit={handleSubmit}>
            <input type='text' placeholder='name' />
            <input type='text' placeholder='age' />
            <button type='submit'>Save</button>
        </form>

        
        {/* <p>name: {user.name}</p>
        <p>age: {user.age}</p> */}
    </div>
  )
}

export default CompA
