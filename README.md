# Sense.of.Stock

Sistema de gerenciamento de estoque desenvolvido como projeto acadêmico, com o objetivo de facilitar o controle de produtos, entradas, saídas e inventário.

## Sobre o projeto

O **Sense.of.Stock** é uma aplicação web voltada ao gerenciamento de estoque empresarial. O sistema permite organizar produtos, acompanhar movimentações e realizar o controle das quantidades disponíveis.

O projeto foi desenvolvido inicialmente com tecnologias tradicionais de desenvolvimento web, priorizando uma interface intuitiva, organizada e profissional.

## Demonstração

- **GitHub:** https://github.com/joaovictorferreiradelma08-max/Senses.OF.Stock
- **Aplicação:** https://sensesofstock.vercel.app/

## Funcionalidades implementadas

### Dashboard
- Apresentação de indicadores gerais do estoque.
- Visualização de produtos recentes.
- Navegação entre os módulos do sistema.

### Gerenciamento de produtos
- Cadastro de produtos.
- Listagem de produtos cadastrados.
- Edição de informações.
- Exclusão de produtos.
- Pesquisa por nome ou código.
- Definição de quantidade mínima.
- Identificação de produtos com estoque baixo ou sem estoque.

### Movimentações de estoque
- Registro de entradas de produtos.
- Registro de saídas de produtos.
- Identificação do responsável pela movimentação.
- Histórico de movimentações.
- Atualização automática da quantidade disponível.
- Validação para impedir saídas superiores ao estoque disponível.

### Persistência de dados
Nesta primeira versão, os dados são armazenados no `localStorage` do navegador, permitindo manter as informações mesmo após atualizar ou fechar a página no mesmo navegador.

## Tecnologias utilizadas

- **HTML5:** estruturação e organização do conteúdo.
- **CSS3:** estilização, identidade visual e responsividade.
- **JavaScript:** implementação das funcionalidades e regras de negócio.
- **Lucide Icons:** biblioteca de ícones utilizada na interface.
- **LocalStorage:** armazenamento local dos dados no navegador.

## Estrutura do projeto

```text
Sense.OF.Stock/
├── index.html
├── pages/
│   ├── products.html
│   └── movements.html
├── css/
│   ├── global.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── main.js
│   ├── products.js
│   └── movements.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/joaovictorferreiradelma08-max/Sense.OF.Stock.git
```

2. Acesse a pasta:

```bash
cd Sense.OF.Stock
```

3. Execute o arquivo `index.html` utilizando um navegador ou uma extensão de servidor local, como o Live Server do Visual Studio Code.

Não é necessário instalar dependências para executar esta versão.

## Limitações da versão atual

- Os dados são armazenados localmente no navegador.
- Não existe integração com banco de dados nesta versão.
- Os dados não são compartilhados entre diferentes dispositivos ou usuários.
- Os indicadores do dashboard ainda utilizam valores demonstrativos.
- Não há sistema de autenticação ou gerenciamento de permissões.

## Próximas etapas

O projeto possui uma evolução planejada para ampliar suas funcionalidades:

- Desenvolvimento de backend utilizando Node.js e Express.
- Integração com banco de dados MariaDB.
- Criação de uma API REST.
- Implementação do módulo de inventário físico.
- Desenvolvimento de relatórios com dados reais.
- Integração do frontend com o backend.
- Implementação de autenticação e controle de usuários.

## Versionamento

O projeto utiliza Git e GitHub para controle de versão, seguindo a convenção **Conventional Commits**.

Exemplos:

- `feat`: implementação de funcionalidades.
- `fix`: correção de problemas.
- `style`: alterações visuais e de formatação.
- `refactor`: melhoria na organização do código.
- `docs`: alterações na documentação.
- `chore`: tarefas de configuração e manutenção.

As descrições dos commits são escritas em português.

## Uso responsável de Inteligência Artificial

A Inteligência Artificial foi utilizada como ferramenta de apoio durante o desenvolvimento do projeto, auxiliando no aprendizado de conceitos, na compreensão de tecnologias, na revisão de código e na identificação e correção de erros.

Seu uso teve caráter complementar, não substituindo o estudo, a análise crítica e a validação das implementações pelo desenvolvedor.

O desenvolvedor permanece responsável por compreender, testar e validar o código utilizado no projeto.

### Registro de prompts utilizados

1. Planejamento e arquitetura

Estou desenvolvendo um sistema de gerenciamento de estoque utilizando HTML, CSS e JavaScript. Ajude-me a planejar a estrutura de pastas e arquivos, explicando a responsabilidade de cada parte do projeto.

2. Aprendizado de HTML e semântica

Explique a diferença entre as principais tags semânticas do HTML e como posso utilizá-las para estruturar corretamente a interface de um sistema empresarial.

3. Organização e estilização com CSS

Analise a organização do meu CSS e sugira melhorias para manter a identidade visual consistente, facilitar a manutenção e tornar a interface responsiva.

4. Versionamento com Git

Explique como organizar os commits deste projeto utilizando Conventional Commits, sugerindo mensagens claras que representem as alterações realizadas.

5. Documentação do projeto

Ajude-me a estruturar o README do projeto, apresentando suas funcionalidades, tecnologias utilizadas, instruções de execução e limitações da versão atual.

---

**Sense.of.Stock** — Controle e organização de estoque.