import React from 'react'
import { UserContext } from '../App'

function Profil() {

    const user = React.useContext(UserContext);
  return (
    <div>
      <p>name: {user.name}</p>
      <p>age: {user.age}</p>
    </div>
  )
}

export default Profil
