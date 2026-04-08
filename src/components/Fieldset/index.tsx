import styles from './Fieldset.module.css'

type FieldsetProps = {
  variant?: "primary" | "secondary";
} & React.FieldsetHTMLAttributes<HTMLFieldSetElement>

const Fieldset = ({ children, variant = "primary" }: FieldsetProps) => {
  const className = `${styles.inputWrapper} ${styles[variant] == 'primary' ? styles.primary : styles.secondary}`;
  
  return (
    <fieldset className={className}>
      {children}
    </fieldset>
  )
}

export default Fieldset
