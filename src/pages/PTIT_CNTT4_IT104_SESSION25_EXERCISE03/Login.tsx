import React from 'react'
import "./login.scss"
export default function Login() {
  return (
    <div className='form-box'>
      <form action="" className='container'>
        <h1>Login account</h1>
        <div className='form-container'>
          <label htmlFor="">Your name</label><br />
          <input type="text" placeholder="name@company.com" /><br />
          <label htmlFor="">Password</label><br />
          <input type="password" />
        </div>
        <button>Login an account</button>
        <div className='form-section'>
          <p>Already have an account?<a href="">Register here</a> </p>
        </div>
      </form>

    </div>
  )
}
