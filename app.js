const { createApp } = Vue;
const { createRouter, createWebHashHistory } = VueRouter;

// Componente Home
const Home = {
    template: `
        <div class="page-container">
            <div class="hero-section">
                <h1 class="hero-title">📚✨ Bem-vindo ao Meu Universo ✨🎬</h1>
                <p class="hero-description">
                    Mergulhe comigo no fascinante mundo dos livros e filmes de romance e fantasia. 
                    Aqui você encontrará minhas paixões literárias e cinematográficas, 
                    desde os clássicos como Senhor dos Anéis e Harry Potter até descobertas mais recentes.
                </p>
            </div>

            <div class="stats-section">
                <div class="stat-item">
                    <span class="stat-number">150+</span>
                    <span class="stat-label">Livros Lidos</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">200+</span>
                    <span class="stat-label">Filmes Assistidos</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">2</span>
                    <span class="stat-label">Gêneros Favoritos</span>
                </div>
                <div class="stat-item">
                    <span class="stat-number">∞</span>
                    <span class="stat-label">Mundos Explorados</span>
                </div>
            </div>

            <div class="favorites-section">
                <h2 class="page-title">🌟 Meus Favoritos Absolutos</h2>
                <div class="favorites-grid">
                    <div class="favorite-item">
                        <span class="favorite-icon">📖</span>
                        <h3 class="favorite-title">O Senhor dos Anéis</h3>
                        <p class="favorite-description">A obra-prima de Tolkien que definiu meu amor pela fantasia épica</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">⚡</span>
                        <h3 class="favorite-title">Harry Potter</h3>
                        <p class="favorite-description">A saga que me ensinou que a magia existe em cada página</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">🎬</span>
                        <h3 class="favorite-title">Filmes de Fantasia</h3>
                        <p class="favorite-description">Aventuras épicas que ganham vida na tela grande</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">💕</span>
                        <h3 class="favorite-title">Romance Épico</h3>
                        <p class="favorite-description">Histórias de amor que transcendem tempo e espaço</p>
                    </div>
                </div>
            </div>
        </div>
    `
};

// Componente Livros
const Livros = {
    data() {
        return {
            livrosFavoritos: [
                {
                    id: 1,
                    titulo: 'O Senhor dos Anéis',
                    autor: 'J.R.R. Tolkien',
                    genero: 'Fantasia Épica',
                    icon: '💍',
                    descricao: 'A trilogia épica que define o gênero fantasia. Uma jornada inesquecível pela Terra-média com personagens que marcaram minha vida.',
                    tags: ['Fantasia', 'Épico', 'Clássico', 'Aventura']
                },
                {
                    id: 2,
                    titulo: 'Harry Potter (Saga)',
                    autor: 'J.K. Rowling',
                    genero: 'Fantasia Urbana',
                    icon: '⚡',
                    descricao: 'A saga que me apresentou à magia. Cada livro é uma nova descoberta no mundo mágico de Hogwarts.',
                    tags: ['Magia', 'Crescimento', 'Amizade', 'Escola']
                },
                {
                    id: 3,
                    titulo: 'Outlander',
                    autor: 'Diana Gabaldon',
                    genero: 'Romance Histórico',
                    icon: '🌹',
                    descricao: 'Romance épico que mistura viagem no tempo, história e uma paixão avassaladora. Claire e Jamie são inesquecíveis.',
                    tags: ['Romance', 'Viagem no Tempo', 'Histórico', 'Drama']
                },
                {
                    id: 4,
                    titulo: 'A Canção de Gelo e Fogo',
                    autor: 'George R.R. Martin',
                    genero: 'Fantasia Sombria',
                    icon: '🐉',
                    descricao: 'Fantasia complexa e adulta que redefine o gênero. Política, magia e personagens moralmente ambíguos.',
                    tags: ['Fantasia', 'Política', 'Dragões', 'Complexo']
                },
                {
                    id: 5,
                    titulo: 'Cidade dos Ossos',
                    autor: 'Cassandra Clare',
                    genero: 'Fantasia Urbana',
                    icon: '🗡️',
                    descricao: 'Mundo dos Shadowhunters cheio de anjos, demônios e romance. Uma mistura perfeita de ação e paixão.',
                    tags: ['Anjos', 'Demônios', 'Romance', 'Ação']
                },
                {
                    id: 6,
                    titulo: 'O Nome do Vento',
                    autor: 'Patrick Rothfuss',
                    genero: 'Fantasia',
                    icon: '🎵',
                    descricao: 'A história de Kvothe, contada com uma prosa poética que me cativou desde a primeira página.',
                    tags: ['Música', 'Magia', 'Narrativa', 'Poético']
                },
                {
                    id: 7,
                    titulo: 'O Jogo',
                    autor: 'Elle Kennedy',
                    genero: 'Romance Contemporâneo',
                    icon: '🏒',
                    descricao: 'Romance esportivo envolvente que mistura hockey, tensão sexual e desenvolvimento emocional de forma perfeita.',
                    tags: ['Hockey', 'New Adult', 'Enemies to Lovers', 'Esportes']
                }
            ]
        }
    },
    template: `
        <div class="page-container">
            <h1 class="page-title">📚 Minha Biblioteca de Romance & Fantasia</h1>
            <p class="page-subtitle">
                Explore minha coleção de livros favoritos, onde cada página é uma porta para mundos mágicos 
                e histórias de amor inesquecíveis.
            </p>

            <div class="list-section">
                <h3>📖 Atualmente Lendo</h3>
                <div class="list-items">
                    <div class="list-item">
                        <span class="list-item-icon">📖</span>
                        <div class="list-item-content">
                            <h4>O Jogo</h4>
                            <p>Elle Kennedy • Romance Contemporâneo</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">💜</span>
                        <div class="list-item-content">
                            <h4>Bridgerton - O Duque e Eu</h4>
                            <p>Julia Quinn • Romance Histórico</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="cards-grid">
                <div v-for="livro in livrosFavoritos" :key="livro.id" class="card">
                    <div class="card-header">
                        <div class="card-icon">{{ livro.icon }}</div>
                        <div>
                            <h3 class="card-title">{{ livro.titulo }}</h3>
                            <p class="card-subtitle">{{ livro.autor }} • {{ livro.genero }}</p>
                        </div>
                    </div>
                    <p class="card-description">{{ livro.descricao }}</p>
                    <div class="card-tags">
                        <span v-for="tag in livro.tags" :key="tag" class="tag">{{ tag }}</span>
                    </div>
                </div>
            </div>

            <div class="list-section">
                <h3>📚 Próximas Leituras</h3>
                <div class="list-items">
                    <div class="list-item">
                        <span class="list-item-icon">🌙</span>
                        <div class="list-item-content">
                            <h4>Caraval</h4>
                            <p>Stephanie Meyer • Fantasia Romântica</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">🏰</span>
                        <div class="list-item-content">
                            <h4>Corte de Espinhos e Rosas</h4>
                            <p>Sarah J. Maas • Fantasia Romântica</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">⚔️</span>
                        <div class="list-item-content">
                            <h4>A Quinta Estação</h4>
                            <p>N.K. Jemisin • Fantasia Científica</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};

// Componente Filmes
const Filmes = {
    data() {
        return {
            filmesFavoritos: [
                {
                    id: 1,
                    titulo: 'O Senhor dos Anéis (Trilogia)',
                    diretor: 'Peter Jackson',
                    ano: '2001-2003',
                    icon: '🏔️',
                    descricao: 'A adaptação cinematográfica perfeita que trouxe a Terra-média para a vida com uma grandiosidade épica incomparável.',
                    tags: ['Épico', 'Aventura', 'Oscar', 'Fantasia']
                },
                {
                    id: 2,
                    titulo: 'Harry Potter (Saga)',
                    diretor: 'Chris Columbus / Alfonso Cuarón / Mike Newell / David Yates',
                    ano: '2001-2011',
                    icon: '🧙‍♂️',
                    descricao: 'Dez anos de magia cinematográfica que acompanharam o crescimento de uma geração inteira de fãs.',
                    tags: ['Magia', 'Crescimento', 'Amizade', 'Nostalgia']
                },
                {
                    id: 3,
                    titulo: 'A Bela e a Fera',
                    diretor: 'Bill Condon',
                    ano: '2017',
                    icon: '🌹',
                    descricao: 'A versão live-action da Disney que combina romance clássico com números musicais deslumbrantes.',
                    tags: ['Romance', 'Musical', 'Disney', 'Conto de Fadas']
                },
                {
                    id: 4,
                    titulo: 'Orgulho e Preconceito',
                    diretor: 'Joe Wright',
                    ano: '2005',
                    icon: '💕',
                    descricao: 'A adaptação cinematográfica perfeita de Jane Austen, com Keira Knightley brilhando como Elizabeth Bennet.',
                    tags: ['Romance', 'Período', 'Literatura', 'Drama']
                },
                {
                    id: 5,
                    titulo: 'O Labirinto do Fauno',
                    diretor: 'Guillermo del Toro',
                    ano: '2006',
                    icon: '🧚‍♀️',
                    descricao: 'Fantasia sombria que mistura realidade e magia de forma poética e emocionante.',
                    tags: ['Fantasia Sombria', 'Arte', 'Poético', 'Oscar']
                },
                {
                    id: 6,
                    titulo: 'Como Eu Era Antes de Você',
                    diretor: 'Thea Sharrock',
                    ano: '2016',
                    icon: '💝',
                    descricao: 'Romance tocante que explora amor, vida e escolhas difíceis de forma profundamente emotiva.',
                    tags: ['Romance', 'Drama', 'Emocionante', 'Vida']
                },
                {
                    id: 7,
                    titulo: 'Gilmore Girls',
                    diretor: 'Amy Sherman-Palladino',
                    ano: '2000-2007',
                    icon: '☕',
                    descricao: 'Série que define comfort viewing com diálogos rápidos, relacionamentos familiares e muito café. Perfeita para maratonar.',
                    tags: ['Comfort TV', 'Família', 'Comédia', 'Drama']
                }
            ]
        }
    },
    template: `
        <div class="page-container">
            <h1 class="page-title">🎬 Meu Cinema de Romance & Fantasia</h1>
            <p class="page-subtitle">
                Descubra os filmes que moldaram minha paixão por histórias épicas e romances inesquecíveis. 
                Cada filme é uma experiência única que toca o coração.
            </p>

            <div class="list-section">
                <h3>🍿 Assistindo Agora</h3>
                <div class="list-items">
                    <div class="list-item">
                        <span class="list-item-icon">📺</span>
                        <div class="list-item-content">
                            <h4>Gilmore Girls</h4>
                            <p>Netflix • Drama/Comédia Romântica</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">🌟</span>
                        <div class="list-item-content">
                            <h4>Os Anéis de Poder</h4>
                            <p>Prime Video • Fantasia Épica</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="cards-grid">
                <div v-for="filme in filmesFavoritos" :key="filme.id" class="card">
                    <div class="card-header">
                        <div class="card-icon">{{ filme.icon }}</div>
                        <div>
                            <h3 class="card-title">{{ filme.titulo }}</h3>
                            <p class="card-subtitle">{{ filme.diretor }} • {{ filme.ano }}</p>
                        </div>
                    </div>
                    <p class="card-description">{{ filme.descricao }}</p>
                    <div class="card-tags">
                        <span v-for="tag in filme.tags" :key="tag" class="tag">{{ tag }}</span>
                    </div>
                </div>
            </div>

            <div class="list-section">
                <h3>📺 Lista de Desejos</h3>
                <div class="list-items">
                    <div class="list-item">
                        <span class="list-item-icon">🗡️</span>
                        <div class="list-item-content">
                            <h4>House of the Dragon</h4>
                            <p>HBO • Fantasia Épica</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">👑</span>
                        <div class="list-item-content">
                            <h4>A Roda do Tempo</h4>
                            <p>Prime Video • Fantasia</p>
                        </div>
                    </div>
                    <div class="list-item">
                        <span class="list-item-icon">🦋</span>
                        <div class="list-item-content">
                            <h4>Outlander (Série)</h4>
                            <p>Starz • Romance Histórico</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};



// Componente Recomendações
const Recomendacoes = {
    data() {
        return {
            recomendacoesLivros: [
                {
                    titulo: 'O Assassino do Rei',
                    autor: 'Robin Hobb',
                    motivo: 'Para quem ama fantasia com desenvolvimento profundo de personagens',
                    icon: '🗡️'
                },
                {
                    titulo: 'Sombra e Ossos',
                    autor: 'Leigh Bardugo',
                    motivo: 'Fantasia sombria com sistema de magia único e romance intenso',
                    icon: '🌑'
                },
                {
                    titulo: 'Red Queen',
                    autor: 'Victoria Aveyard',
                    motivo: 'Distopia com poderes sobrenaturais e reviravoltas surpreendentes',
                    icon: '👑'
                }
            ],
            recomendacoesFilmes: [
                {
                    titulo: 'O Formato da Água',
                    diretor: 'Guillermo del Toro',
                    motivo: 'Romance fantástico único com visual deslumbrante',
                    icon: '🌊'
                },
                {
                    titulo: 'Stardust',
                    diretor: 'Matthew Vaughn',
                    motivo: 'Conto de fadas moderno cheio de magia e aventura',
                    icon: '⭐'
                },
                {
                    titulo: 'Your Name',
                    diretor: 'Makoto Shinkai',
                    motivo: 'Anime romântico que mistura fantasia e emoção de forma única',
                    icon: '🌠'
                }
            ]
        }
    },
    template: `
        <div class="page-container">
            <h1 class="page-title">💫 Minhas Recomendações</h1>
            <p class="page-subtitle">
                Descubra novas histórias baseadas no que mais amo em romance e fantasia. 
                Estas são minhas recomendações pessoais para quem quer se aventurar nestes gêneros.
            </p>

            <div class="list-section">
                <h3>📚 Livros que Você Precisa Ler</h3>
                <div class="list-items">
                    <div v-for="livro in recomendacoesLivros" :key="livro.titulo" class="list-item">
                        <span class="list-item-icon">{{ livro.icon }}</span>
                        <div class="list-item-content">
                            <h4>{{ livro.titulo }}</h4>
                            <p><strong>{{ livro.autor }}</strong> • {{ livro.motivo }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="list-section">
                <h3>🎬 Filmes para Emocionar</h3>
                <div class="list-items">
                    <div v-for="filme in recomendacoesFilmes" :key="filme.titulo" class="list-item">
                        <span class="list-item-icon">{{ filme.icon }}</span>
                        <div class="list-item-content">
                            <h4>{{ filme.titulo }}</h4>
                            <p><strong>{{ filme.diretor }}</strong> • {{ filme.motivo }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="hero-section">
                <h2 class="hero-title">💭 Por que Romance & Fantasia?</h2>
                <p class="hero-description">
                    Estes gêneros me permitem escapar da realidade e explorar emoções profundas. 
                    A fantasia expande minha imaginação para mundos impossíveis, enquanto o romance 
                    me conecta com a essência humana mais pura: o amor. Juntos, criam histórias 
                    que transformam não apenas o entretenimento, mas a forma como vejo a vida.
                </p>
            </div>

            <div class="favorites-section">
                <h3>🌟 Dicas para Novos Fãs</h3>
                <div class="favorites-grid">
                    <div class="favorite-item">
                        <span class="favorite-icon">📖</span>
                        <h4 class="favorite-title">Comece com Clássicos</h4>
                        <p class="favorite-description">Harry Potter e LOTR são portas de entrada perfeitas</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">💕</span>
                        <h4 class="favorite-title">Explore Subgêneros</h4>
                        <p class="favorite-description">Romance histórico, fantasia urbana, epic fantasy...</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">🎭</span>
                        <h4 class="favorite-title">Adaptações</h4>
                        <p class="favorite-description">Filmes podem apresentar você a novos livros</p>
                    </div>
                    <div class="favorite-item">
                        <span class="favorite-icon">👥</span>
                        <h4 class="favorite-title">Comunidade</h4>
                        <p class="favorite-description">Junte-se a grupos de leitura e fóruns de discussão</p>
                    </div>
                </div>
            </div>
        </div>
    `
};

// Configuração das Rotas
const routes = [
    { path: '/', component: Home },
    { path: '/livros', component: Livros },
    { path: '/filmes', component: Filmes },
    { path: '/recomendacoes', component: Recomendacoes }
];

// Criação do Router
const router = createRouter({
    history: createWebHashHistory(),
    routes
});

// Criação da Aplicação
createApp({}).use(router).mount('#app');