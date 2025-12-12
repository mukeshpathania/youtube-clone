import React from 'react'
import "./SidebarRow.css";

function SidebarRow({selected, Icon, title}) {
  return (
    <div className={`sidebarRow ${selected && "selected"}`}>
      <Icon className="sidebaricon"/>
      <h2 className='sidebartitle'>{title}</h2>
    </div>
  )
}

export default SidebarRow
