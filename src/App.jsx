import React from 'react'
import Page from './components/Page'
import FormUser from './components/FormUser';
import ListUser from './components/ListUser';
import Compteur from './components/Compteur';

export const UserContext = React.createContext(null);


function App() {
  // const [user, setUser]= React.useState({name : 'Farhat', age : 21});
  const [users, setUsers] = React.useState([])
  return (
    <div>
      <UserContext.Provider value={{users, setUsers}}>
        {/* <Page/> */}
        <FormUser/>
        <hr />
      </UserContext.Provider>

      <UserContext.Provider value={{users}}>
        <ListUser/>
      </UserContext.Provider>
      <hr />
      <Compteur/>
    </div>
  )
}

export default App
