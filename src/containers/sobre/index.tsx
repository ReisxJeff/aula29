import Titulo from "../../components/titulo"
import Paragrafo from "../../components/paragrafo"
import {GitHubsection} from './styles'

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre min</Titulo>
    <Paragrafo tipo = 'secundario'>Meu nome é Jefferson Reis, tenho 30 anos, sou de São Paulo - SP.
      Sou formado em Análise e Desenvolvimento de Sistemas pela Fatec Zona Leste.
      Atualmente estou me especializando em desenvolvimento web front-end,
      estudando as tecnologias HTML, CSS, JavaScript e React.
      Estou em busca da minha primeira oportunidade na área de desenvolvimento web.</Paragrafo>
      <GitHubsection>
        <img src="https://github-readme-stats.vercel.app/api?username=ReisxJeff&show_icons=true&theme=dracula&include_all_commits=true&count_private=true"/>
        <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=ReisxJeff&layout=compact&langs_count=7&theme=dracula"/>
      </GitHubsection>
  </section>
)

export default Sobre;
