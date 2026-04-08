import React, { type ReactNode } from 'react'
import styles from './SelectorGroup.module.css'

interface SelectorGroup extends React.HTMLAttributes<HTMLSelectElement> {
    icon? : ReactNode
}

const SelectorGroup = ({children, icon, ...props} : SelectorGroup) => {
  return (
    <div className={styles.container}>
      {icon && <div className={styles.icone}>{icon}</div>}
      <select className={styles.selector} {...props}>
        {children}
      </select>
    </div>
  )
}

export default SelectorGroup
