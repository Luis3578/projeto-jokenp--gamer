const buttonStone = document.querySelector(".stone")
const buttonPaper = document.querySelector(".paper")
const buttonScissors = document.querySelector(".scissors")

const playerScore = document.querySelector(".player-score")
const draw = document.querySelector(".draw")
const computer = document.querySelector(".computer")
const divResult = document.querySelector(".result")

const imgPlayer = document.querySelector(".icon-left")
const imgComputer = document.querySelector(".icon-right")

const playerLeft = document.querySelector(".player-left")
const machineRight = document.querySelector(".machine-right")

const pResult = document.createElement("p")
divResult.appendChild(pResult)

const resetClassElement = (element) => {
    element.classList.remove("circle-player", "circle-machine", "circle-draw")
}

const choicesImg = [
    { name: 'pedra', img: "assets/image/stone-machine.png" },
    { name: 'papel', img: "assets/image/file-machine.png" },
    { name: 'tesoura', img: "assets/image/scissors-machine.png" }
]

const choicesImgplayer = [
    { name: 'pedra', img: "assets/image/stone-player.png" },
    { name: 'papel', img: "assets/image/file-player.png" },
    { name: 'tesoura', img: "assets/image/scissors-player.png" }
]

let playerPoints = 0
let drawPoints = 0
let computerPoints = 0



const playGame = (playerChoice) => {

    let index = Math.floor(Math.random() * choicesImg.length)
    let pc = choicesImg[index]
    let playerChoiceObj = choicesImgplayer.find((choice) => choice.name === playerChoice)

    resetClassElement(playerLeft)
    resetClassElement(machineRight)

    pResult.classList.add("p-result")


    if ((playerChoice === 'pedra' && pc.name === 'tesoura') || (playerChoice === 'papel' && pc.name === 'pedra') || (playerChoice === 'tesoura' && pc.name === 'papel')) {
        imgPlayer.src = playerChoiceObj.img
        imgComputer.src = pc.img

        playerPoints++

        playerScore.textContent = `${playerPoints}`

        playerLeft.classList.add("circle-player")
        pResult.textContent = "você acertou!"

        pResult.style.background = '#DCFCE7'
        pResult.style.color = '#166534'
        pResult.style.border = '2px solid #1665343f'

    } else if ((playerChoice === 'pedra' && pc.name === 'papel') || (playerChoice === 'papel' && pc.name === 'tesoura') || (playerChoice === 'tesoura' && pc.name === 'pedra')) {
        imgPlayer.src = playerChoiceObj.img
        imgComputer.src = pc.img

        computerPoints++

        computer.textContent = `${computerPoints}`

        machineRight.classList.add("circle-machine")

        pResult.textContent = "máquina acertou!"

        pResult.style.background = '#FEE2E2'
        pResult.style.color = '#991B1B'
        pResult.style.border = '2px solid #991b1b44'

    } else if (playerChoice === pc.name) {
        imgPlayer.src = playerChoiceObj.img
        imgComputer.src = pc.img
        drawPoints++

        draw.textContent = `${drawPoints}`
        pResult.textContent = "empate!"

        pResult.style.background = '#D3E4FE'
        pResult.style.color = '#424754'
        pResult.style.border = '2px solid #4247542c'

        machineRight.classList.add("circle-draw")
        playerLeft.classList.add("circle-draw")

    }
}


// JOGAR PEDRA
buttonStone.addEventListener("click", () => playGame("pedra"))
buttonPaper.addEventListener("click", () => playGame("papel"))
buttonScissors.addEventListener("click", () => playGame("tesoura"))