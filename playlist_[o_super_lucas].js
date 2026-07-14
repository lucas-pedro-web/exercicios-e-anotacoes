const prompt = require('prompt-sync')();

// // === ETAPA 1 ===

// // 1. Crie um array com pelo menos 5 titulos de musicas
// // const playlist = [];
// const playlist = ["last resort", "kiss me trhu the phone", "Bad", "Body", "Unsainted"]; 
// console.log(playlist);

// // 2. Adicione pelo menos 3 musicas com push()
// playlist.push("Urantia", "505", "Honey Babe");
// console.log("--------------------------------");

// // 3. Exiba todas as musicas com um loop for...of
// for (let musica of playlist){
//     console.log(`${musica}`);
// };
// console.log("-------------------------------");

// // 4. Verifique se "Honey Babe" esta na lista com includes()
// // -> Se estiver: console.log("Musica encontrada!")
// // -> Se nao: console.log("Musica nao encontrada.")
// if(playlist.includes("Honey Babe")){
//     console.log("musica encontrada");
    
// }else{
//     console.log("musica não encontrada");
    
// };
// console.log("-----------------------------");

// // 5. Remova a ultima musica com pop() e exiba qual foi removida
// let muscaRemovida = playlist.pop();
// console.log(`a ultima musica da sua playlist (${muscaRemovida}) foi removida`);
// console.log("--------------------------");

// // 6. Adicione uma nova musica no INICIO da lista com unshift()
// playlist.unshift("cheiro do verde");
// for(let musica of playlist){
//     console.log(`${musica}`);
    
// };
// console.log("--------------------------------");

// // 7. Exiba a playlist atualizada com for...of
// for(musica of playlist){
//     console.log(musica);
    
// };


// console.log("--------------------------");

// === ETAPA 2 ===
// Cada musica deve ter: { titulo, artista, duracao, curtida }
// Exemplo:
// { titulo: "Blinding Lights", artista: "The Weeknd", duracao: "3:20", curtida: true }


const playlistDetalhada = [
    {
        titulo: "state diving",
        artista: "kouth",
        duracao: 2.59,
        curtida: true//prompt("vc quer curtir essa musca?: ")
    },
    {
        titulo: "last resort",
        artista: "Papa roach",
        duracao: 2.59,
        curtida: true//prompt("vc quer curtir essa musca?: ")
    },
    {
        titulo: "Honey Babe",
        artista: "Matuê",
        duracao: 2.56,
        curtida: true//prompt("vc quer curtir essa musca?: ")
    },
    {
        titulo: "505",
        artista: "artic monkeys",
        duracao: 4.13,
        curtida: false//prompt("vc quer curtir essa musca?: ")
    },
    {
        titulo: "Body",
        artista: "don toliver",
        duracao: 2.35,
        curtida: true//prompt("vc quer curtir essa musca?: ")
    }
];

// // 1. Liste todas as musicas exibindo:
// // "[titulo] - [artista] ([duracao])"
// for (let musica of playlistDetalhada){
//     console.log(`${musica.artista}, ${musica.titulo}, ${musica.duracao}, ${musica.curtida}`);
// };
// console.log("--------------------------");

// // 2. Procure uma musica pelo titulo usando for...of + if
// // -> Se encontrar: exiba todos os dados dela
// // -> Se nao encontrar: exiba "Musica nao encontrada."

let pesquisarTitulo = prompt("digite o titulo de uma musica: ");
musicaEncontrada = false;
for(let musica of playlistDetalhada) {
    if(musica.titulo === pesquisarTitulo){
        console.log(`${musica.artista}, ${musica.titulo}, ${musica.duracao}, curtida: ${musica.curtida}`);
        musicaEncontrada = true;
        break
    }
    if(musicaEncontrada){
        console.log("n ta na playlist");
        
    }
};


// console.log("--------------------------");





// // 3. Liste APENAS as musicas curtidas (curtida === true) usando for...of + if
// // -> Exiba "[titulo] - [artista]" para cada uma

// let musicaCurtida = true;
// for (musicaCurtida of playlistDetalhada){
//     if (musicaCurtida.curtida === true){
//         console.log(`a musica: ${musicaCurtida.titulo} do(a) artista: ${musicaCurtida.artista} é foda`);
        
//     }
// };
// console.log("--------------------------");



// // 4. Conte quantas musicas foram curtidas usando for...of + if
// // -> Use uma variavel contadora que começa em 0
// // -> Exiba: "Total de musicas curtidas: X"
// let musicaCurtidaContador = 0;
// for(let musica of playlistDetalhada){
//     if(musica.curtida === true){
//         musicaCurtidaContador+= musica.curtida;
        
//     }
// };
// console.log(`vc tem um total de ${musicaCurtidaContador} musicas curtidas`);
// console.log("--------------------------");

// // === ETAPA 3 ===

// const filaDeReproducao = [];

// // 1. Adicione 3 musicas na fila com push()
// // (pode usar strings simples com o titulo)
// filaDeReproducao.push("G verdade"), filaDeReproducao.push("Who Will You Follow"), filaDeReproducao.push("Yes or No");
// console.log(filaDeReproducao);
// console.log("--------------------------");

// // 2. Exiba a fila atual com for...of
// for(musica_na_filadereprodução of filaDeReproducao){
//     console.log(`na fila a musca ${musica_na_filadereprodução}`);
    
// };
// console.log("--------------------------");

// // 3. "Reproduza" a proxima musica da fila com shift()
// // -> Exiba: "Reproduzindo: [titulo]"
// // -> Faca isso 2 vezes

// console.log(`reproduzindo [${filaDeReproducao.shift()}] e `);
// console.log(`reproduzindo [${filaDeReproducao.shift()}]`);
// console.log("--------------------------");

// // 4. Exiba a fila apos as reproducoes
// console.log(`a musica que irá tocar após as duas ultimas reproduções é: ${filaDeReproducao}`);
// console.log("--------------------------");


// // 5. DESAFIO: encontre a musica com MAIS curtidas da playlistDetalhada...
// // espera, todas tem true ou false. Entao: encontre a primeira musica
// // NAO curtida usando for...of + if e exiba seus dados.
// // -> Se todas forem curtidas: exiba "Todas as musicas foram curtidas!"

// for(musica of playlistDetalhada){
//     if(musica.curtida == true){
//         console.log(`essa musica foi curtida: ${musica.titulo}, de ${musica.artista}, com duração de ${musica.duracao} minutos, ${musica.curtida}`);
        
//     }else{
//         console.log(`essa musica NÃO foi curtida: ${musica.titulo} de ${musica.artista} com duração de ${musica.duracao} minutos, ${musica.curtida}`);
        
//     }
    
// };
// console.log("--------------------------");

// console.log("'Um programador que termina a Etapa 1 entendendo cada linha vale mais do que um que entrega a Etapa 3 sem saber o que escreveu.'");
// console.log("aura = +9999");
