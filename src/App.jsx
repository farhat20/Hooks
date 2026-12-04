import React from 'react'
import Page from './components/Page'

export const UserContext = React.createContext(null);

function App() {
  return (
    <div>
      <UserContext.Provider value={{name:'Farhat', age:22}}>
        <Page/>
      </UserContext.Provider>
    </div>
  )
}

export default App
