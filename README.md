EcoChuvaIA
Descrição
EcoChuvaIA é uma aplicação web que auxilia usuários a calcular o potencial de captação de água de chuva em suas residências, estimando também a economia financeira baseada no custo da água. O sistema utiliza inteligência artificial para fornecer respostas personalizadas, considerando a cidade, área do telhado e custo da água informado pelo usuário.

Funcionalidades
Recebe do usuário:
Cidade
Área de captura de água (m²)
Custo da água por litro (R$)
Envia esses dados para um backend Node.js com IA.
Retorna ao usuário:
Quantidade de água que pode ser armazenada
Sugestões de uso para a água captada
Estimativa de economia em dinheiro
Estrutura dos Arquivos
Frontend
index.html
Interface principal do usuário.
Contém um formulário para entrada dos dados e exibe a resposta da IA.

script.js
Responsável por capturar os dados do formulário, enviar para o backend e exibir a resposta.

style.css
Estilização visual da aplicação.

assets/imgs/
Imagens utilizadas na interface (ex: logo).

Backend
index.js
Servidor Node.js/Express.
Recebe os dados do frontend, processa com IA (LangChain + Gemini), utiliza ferramentas customizadas e retorna a resposta.

water_calculator.js
Ferramenta customizada para calcular o volume de água captada e economia.

weather_tool.js
Ferramenta customizada para obter previsão de chuva para a cidade informada.

.env
Armazena variáveis sensíveis, como a chave da API do Google.

Como Usar
Inicie o backend
No terminal, execute:


node index.js
O backend deve rodar na porta 3001.

Abra o arquivo index.html
No navegador, abra o arquivo diretamente.

Preencha os campos e clique em "Perguntar"
A resposta será exibida logo abaixo do formulário.

Observações
Certifique-se de que o backend está rodando antes de usar o frontend.
O backend precisa de uma chave de API válida no arquivo .env.
O campo "Custo de água por litro" é importante para o cálculo da economia.
Exemplo de Uso
Informe a cidade: Salvador
Área do telhado: 80
Custo da água: 0.005
Clique em Perguntar
Veja a resposta personalizada com volume de água e economia estimada.