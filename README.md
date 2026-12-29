<div align="center">

[![Nove Círculos](docs/capa.png)](https://amorim-exe.github.io/nove-circulos/)

# Nove Círculos

**Desça o inferno com uma foice. Cada círculo tem dono.**

Hack and slash em pixel art, inspirado no *Inferno* de Dante.<br>
Hordas, combos, rock pesado e nove chefes entre você e a saída.

[![Jogar agora](https://img.shields.io/badge/%E2%96%B6%20JOGAR%20AGORA-e02840?style=for-the-badge)](https://amorim-exe.github.io/nove-circulos/)

![JavaScript](https://img.shields.io/badge/JavaScript-puro-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)
![Dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-8c1430?style=for-the-badge)
![Controle](https://img.shields.io/badge/controle-PS5%20%7C%20Xbox-3a3f58?style=for-the-badge)

[Como jogar](#como-jogar) · [Controles](#controles) · [Os nove círculos](#os-nove-círculos) · [Por dentro](#por-dentro)

</div>

---

![Combate contra uma horda no círculo da Heresia](docs/combate.gif)

Você é o **Cavaleiro Caído**: armadura negra, chifres e uma foice maior do que o bom senso. A cada círculo, ache os dois selos, abra o portão e derrube quem manda ali. Depois desça mais.

Se vencer Lúcifer, o inferno recomeça. Mais fundo, e pior.

## O que te espera

- **Hordas que cercam.** Quanto mais inimigos vivos, mais a câmera se afasta para caber o estrago.
- **Combos que valem.** Golpes seguidos e variados sobem o multiplicador até x12, e a Fúria dobra tudo. Levar dano corta o combo pela metade.
- **Absolver ou punir.** Inimigos enfraquecidos esperam sua decisão. Absolver cura. Punir dá pontos e fúria. O final presta atenção.
- **Mapas ramificados.** Cada descida sorteia salas, selos, desafios e altares.
- **11 relíquias.** Cruzes extras, esquiva que corta, onda no quarto golpe. Elas acumulam.
- **Morrer também rende.** Inimigos e chefes soltam almas. Gaste no altar em melhorias que ficam para sempre e em dois heróis novos: o **Ceifador**, que se cura a cada morte, e a **Exilada**, mais rápida e com esquiva dupla.
- **Chuva e rios de sangue.** Chove nos nove círculos, e cada sala é cortada por um rio de sangue que corre e espirra quando você pisa.
- **Trilha própria.** O rock é sintetizado na hora pelo navegador, com uma tonalidade para cada círculo.
- **Modo Brutal.** Para quem achou o normal educado demais. Pontos x1,5.

| A horda | A fúria |
|:---:|:---:|
| ![Horda no quinto círculo](docs/horda.png) | ![Fúria no segundo círculo](docs/furia.png) |

## Como jogar

**No navegador:** [amorim-exe.github.io/nove-circulos](https://amorim-exe.github.io/nove-circulos/). Não há nada para instalar.

**No seu computador:** baixe o repositório, sem etapa de build.

```bash
git clone https://github.com/amorim-exe/nove-circulos.git
```

Abra o `index.html` no navegador e desça. A internet só é usada para carregar as fontes.

## Controles

Ligue o controle por cabo ou Bluetooth e aperte qualquer botão: as dicas na tela mudam sozinhas. Tem vibração, e dá para desligar na pausa.

**DualSense no Bluetooth:** para sentir a vibração sem fio, clique com o mouse em "Ativar vibração sem fio" no menu e escolha o controle. Funciona no Chrome e no Edge.

| Ação | Teclado | PS5 | Xbox |
|---|---|---|---|
| Andar | WASD ou setas | Analógico esquerdo | Analógico esquerdo |
| Olhar em volta | | Analógico direito | Analógico direito |
| Foice, 4 golpes | J ou Z | Quadrado | X |
| Golpe pesado, quebra escudo | K ou X | Triângulo | Y |
| Pular, pulo duplo | Espaço | X | A |
| Esquiva | L, C ou Shift | Bola | B |
| Lançar para o ar | O ou B | L1 | LB |
| Cruz | I ou V | R1 | RB |
| Absolver | E | R2 | RT |
| Punir | Q | L2 | LT |
| Fúria | U ou F | R3 | RS |
| Mapa | Tab | Create | View |
| Pausa | Esc | Options | Menu |

**Vale treinar:** foice, foice, pesado gira a lâmina em volta de você. Pesado no ar é um mergulho.

No celular, os botões aparecem na tela. Jogue deitado: o analógico nasce onde o polegar encosta e a vida fica no alto.

## Os nove círculos

| | Círculo | Quem manda | |
|:---:|---|---|---|
| I | **Limbo** | Caronte, o Barqueiro | *Aqui ninguém grita. Só suspiram.* |
| II | **Luxúria** | Minos, o Juiz dos Mortos | *O vento nunca solta quem se deixou levar.* |
| III | **Gula** | Cérbero, Três Fomes | *A chuva é podre e a fome não acaba.* |
| IV | **Ganância** | Pluto, o Lobo de Ouro | *Todo ouro do mundo, e nada para comprar.* |
| V | **Ira** | Flégias, a Ira do Estige | *No fundo do Estige, eles ainda brigam.* |
| VI | **Heresia** | Medusa, Não Olhe Para Ela | *Os túmulos estão abertos. E acesos.* |
| VII | **Violência** | Minotauro, o Rio de Sangue | *O rio ferve com tudo o que derramaram.* |
| VIII | **Fraude** | Gerião, o Rosto Honesto | *Nada aqui é o que diz ser. Inclusive a saída.* |
| IX | **Traição** | Lúcifer, o Primeiro Traidor | *O centro do inferno não queima. Congela.* |

![Lúcifer, no nono círculo](docs/chefe.png)

## Por dentro

JavaScript puro e Canvas 2D. Sem engine, sem framework, sem etapa de build.

Não existe um único arquivo de sprite ou de áudio aqui: personagens, cenários, efeitos e música são gerados por código enquanto você joga. As imagens da pasta `docs` só servem a este README.

| Arquivo | O que faz |
|---|---|
| `index.html` | Página, menus e botões de toque |
| `game.js` | Combate, inimigos, controles, pontuação e progresso |
| `map.js` | Salas, portões, ondas, luz e clima |
| `art.js` | Herói, inimigos e cenários desenhados por código |
| `bosses.js` | Os nove chefes |
| `view.js` | Câmera, animação e painel |
| `audio.js` | Rock e efeitos sintetizados com Web Audio |

O recorde e o progresso ficam salvos no próprio navegador.

---

<div align="center">

*Deixai toda esperança, vós que entrais. A foice pode trazer.*

</div>
