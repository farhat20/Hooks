import React from 'react'
import { UserContext } from '../App'

function CompB() {
    const {users} = React.useContext(UserContext);

    // const handleSubmit = (e) => {
    //     e.preventDefault()
    //     console.log(e.target)  // e.target is the form element
    //     const name = e.target[0].value  // e.target[0] is the first input element
    //     const age = e.target[1].value   // e.target[1] is the second input element
    //     console.log(name, age)
    //     setUser({name, age})
    // }
  return (
    <div>
        <h2>Liste des Utilisateurs</h2>
        {/* <form onSubmit={handleSubmit}>
            <input type='text' placeholder='name' />
            <input type='text' placeholder='age' />
            <button type='submit'>Save</button>
        </form> */}

        {/* <p>name: {user.name}</p>
        <p>age: {user.age}</p> */}
        {users.length===0 ?( 
        <p>No Users Found</p> ): 
        (<table border={1}>
            <thead>
                <tr>
                    <th>name</th>
                    <th>age</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))
                }

            </tbody>
        </table>)
        }
        
    </div>
  )
}

export default CompB
