import React, { useState } from 'react'

function HelpIcon({ text }) {
  const [show, setShow] = useState(false)

  return (
    <span className="help-icon-container">
      <span 
        className="help-icon"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
        aria-label="Aide"
      >
        ?
      </span>
      {show && (
        <div className="tooltip-content help-tooltip">
          {text}
        </div>
      )}
    </span>
  )
}

export default HelpIcon

