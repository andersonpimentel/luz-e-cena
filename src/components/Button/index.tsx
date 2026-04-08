import styles from './Button.module.css'
import classNames from 'classnames'

type ButtonProps = {
    variant: "default" | "icon"
} & React.ButtonHTMLAttributes<HTMLButtonElement>

const Button = ({ children, variant = 'default', ...props }: ButtonProps) => {
    const classMap = {
        default: styles.default,
        icon: styles.icon
    }

    const buttonClass = classNames(styles.botao, classMap[variant])

    return (
        <button className={buttonClass} {...props}>{children}</button>
    )
}

export default Button
