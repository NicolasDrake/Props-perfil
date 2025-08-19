import styles from "./Pessoas.module.css"

function Pessoas({nome,  idade, profissao, foto, localizacao, altura, peso, tel, email, github, teams}){
    return(
        <div className={styles.pessoaContainer}>
            <h1 className={styles.pessoaContent}> Perfil Pessoas</h1>
            <img src={foto} alt={nome}/>
            <h2>Nome: {nome}</h2>
            <h2>Idade: {idade}</h2>
            <h2>Profissão: {profissao}</h2>
            <h2>Localização: {localizacao} </h2>
            <h2>Altura: {altura}</h2>
            <h2>Peso: {peso}</h2>
            <h2>Telefone: {tel}</h2>
            <h2>E-mail: {email}</h2>
            <h2>GitHub: {github}</h2>
            <h2>Teams: {teams}</h2>
        </div>
    )
}

export default Pessoas