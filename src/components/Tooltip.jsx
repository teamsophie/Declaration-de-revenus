import React, { useState } from 'react'

function Tooltip({ text, children }) {
  const [show, setShow] = useState(false)

  return (
    <span className="tooltip-container">
      <span 
        className="tooltip-trigger"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
      >
        {children}
      </span>
      {show && (
        <div className="tooltip-content">
          {text}
        </div>
      )}
    </span>
  )
}

export default Tooltip

