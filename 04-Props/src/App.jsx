import React from 'react'
import Card from './Components/Card'
const App = () => {
  return (
    <div className='parent'>
      <Card user='Soumya' age={23} img='https://media.licdn.com/dms/image/v2/D4D03AQGWTu_HL4sNlw/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1721487419845?e=1763596800&v=beta&t=wfFdEn_rkmZMsqZTiF5oHruNqLFNhWoI63NgjRxYowY'/>
      <Card user='Aditi' age={21} img='https://lh3.googleusercontent.com/a-/ALV-UjU0xC0c91BeUmLkhhs3OO0EExtnP1d4vzTNC_DK1U0TwPjbb2aeNg=s80-p-k-rw-no'/>
    </div>
  )
}

export default App