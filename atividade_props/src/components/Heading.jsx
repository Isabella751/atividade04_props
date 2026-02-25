import styles from './CardAtivo.module.css'
export function Heading(props) {
    
    return (
        <h1 className={styles.heading}>{props.children}</h1>   
    )   
}



