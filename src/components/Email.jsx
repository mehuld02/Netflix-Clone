import React from 'react'
import './Main.css'
import './Email.css';


const Email = () => {
  return (
    <div className='Email-section'>
        <h4 className='email-head'>Ready to watch? Enter your email to create or restart your membership.</h4>
        <form class="email-form">
            <input type="email" placeholder="Email address" required />
            <button type="submit">Get Started &gt;</button>
          </form>
    </div>
  )
}

export default Email