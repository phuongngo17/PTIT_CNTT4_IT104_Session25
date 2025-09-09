import React from 'react'

export default function Register() {
    return (
        <div className='form-box'>
            <form action="" className='container'>
                <h1>Create account</h1>
                <div className='form-container'>
                    <label htmlFor="">Your name</label><br />
                    <input type="text" placeholder="name@company.com" /><br />
                    <label htmlFor="">Password</label><br />
                    <input type="password" />
                    <label htmlFor="">Confirm password</label><br />
                    <input type="confirm_password" />
                </div>
                <button>Create an account</button>
                <div className='form-section'>
                    <p>Already have an account?<a href="">Login here</a> </p>
                </div>
            </form>

        </div>
    )
}
