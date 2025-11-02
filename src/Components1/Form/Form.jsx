import { useState } from "react"
import "./style.css"

const Form = () => {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [erroUserName, setErrorUserName] = useState("");
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorConfirmPassword, setErrorConfirmPassword] = useState('');

  const [userColor, setUserColor] = useState('');
  const [emailColor, setEmailColor] = useState('');
  const [passwordColor, setPasswordColor] = useState('');
  const [confrimPasswordColor, setConfrimPasswordColor] = useState('');

  const Validate = e => {
    e.preventDefault();

    if(username.length > 8) {
        setErrorUserName('')
        setUserColor('green')
    } else {
        setErrorUserName('UserName must be 8 letters')
        setUserColor('red')
    }

    if (email.includes('@gmail.com')) {
        setErrorEmail('')
        setEmailColor('green')
    } else {
        setEmailColor('red')
        setErrorEmail('Email should have @gamil.com')
    }

    if (password.length > 8) {
        setErrorPassword('')
        setPasswordColor('green')
    } else {
        setErrorPassword('Psswrd Must be more than 8 letters')
        setPasswordColor('red')
    }
    if (password != '' && password == confirmPassword) {
        setErrorConfirmPassword('')
        setConfrimPasswordColor('green')
    } else {
        setErrorConfirmPassword('Password must be match')
        setConfrimPasswordColor('red')
    }
  }

  return (
    <>
      <div className="card">
        <div className="card-image"></div>
        <form>

          <input
            type="text"
            placeholder="Name"
            style={{ borderColor: userColor }}
            value={username}
            onChange={e => setUserName(e.target.value)}
          />
          <p className="error">{erroUserName}</p>

          <input
            type="text"
            placeholder="Email"
            style={{ borderColor: emailColor }}
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <p className="error">{errorEmail}</p>
          
          <input 
            type="password"
            placeholder="Password"
            style = {{ borderColor: passwordColor}} 
            value = {password}
            onChange = {e => setPassword(e.target.value)}/>
            <p className="error">{errorPassword}</p>

            <input 
                type="password"
                placeholder="ConfirmPassword"
                style={{ borderColor: confrimPasswordColor}}
                value = {confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                />

            <p className="error">{errorConfirmPassword}</p>
            <button className="submit-btn" onClick={Validate}>
                Submit
            </button>   
        </form>
      </div>
    </>
  )
}

export default Form
