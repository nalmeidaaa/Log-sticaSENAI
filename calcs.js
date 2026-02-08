// Dependencia necessária para usar o prompt de entrada de dados no terminal:
// npm install prompt-sync

// Protótipo de cálculos do projeto Logística Senai
const prompt = require('prompt-sync')();
const { Console } = require('console');
const { TIMEOUT } = require('dns');
const { waitForDebugger } = require('inspector');

console.log(`\n⚙️  Bem-vindo(a) ao sistema de gerenciamento de móveis do Senai!\n(Para encerrar o programa, insira o número 0.)\n`)
// console.log(`Digite 1 se você deseja inserir os dados dos objetos através dos códigos QR, \ndigite 2 para inserir os dados manualmente \ne digite 3 para ver os objetos cadastrados:\n`)
console.log(`Digite 1 para inserir os dados dos objetos através dos códigos QR, \nDigite 2 para inserir os dados manualmente, \nDigite 3 para ver os objetos cadastrados.`)
let escolha

let QRCode
let QRCodeArray
let prefixo = 1
let numeroSala
let numeroObjeto
let tipoObjeto
let objetoExistente
let objetos = [] // Array para armazenar os objetos lidos dos QR Codes

// Prefixo 1 = Cadeira
// Prefixo 2 = Mesa
// Prefixo 3 = Estante
// Número da sala do objeto fica após o prefixo (dois dígitos)
// Número do objeto fica nos 2 números seguintes ao número da sala
// Exemplo: QRCode 10203 = Terceira cadeira da sala 02
// 10501 = Primeira cadeira da sala 01

for (let o = 0; o < 5; o++) {
    escolha = prompt("Digite sua escolha (1, 2 ou 3):")
    if (escolha == '3') {
        if (objetos.length == 0) {
            console.log("Nenhum objeto cadastrado ainda! Por favor, insira os dados dos objetos primeiro.")
        } else {
            console.log(objetos)
        }
    } else if (escolha == '2') {
        // Código para inserir os dados manualmente
        console.log("Opção 2 selecionada. Por favor, insira os dados dos objetos manualmente.")
        for (let i = 0; i > -1; i++) {
            numeroSala = prompt("Digite o número da sala do " + (i + 1) + "º produto:")
            if (numeroSala.length == 1) {
                numeroSala = "0" + numeroSala // Adicionando um zero à esquerda para manter o formato de dois dígitos
            }

            if (isNaN(numeroSala) || numeroSala < 0 || numeroSala > 99 || !Number.isInteger(Number(numeroSala))) {
                console.log("Número da sala inválido! Por favor, insira um número válido.")
                i--
            } else if (numeroSala == '00') {
                console.log("Ok, voltando ao menu principal...")
                break
            } else {
                numeroObjeto = prompt("Digite o número do objeto do " + (i + 1) + "º produto:")
                if (isNaN(numeroObjeto) || numeroObjeto < 0 || numeroObjeto > 99 || !Number.isInteger(Number(numeroObjeto))) {
                    console.log("Número do objeto inválido! Por favor, insira um número válido.")
                    i--
                } else if (numeroObjeto == '0') {
                    console.log("Ok, voltando ao menu principal...")
                    break
                } else {
                    if (numeroObjeto.length == 1) {
                        numeroObjeto = "0" + numeroObjeto // Adicionando um zero à esquerda para manter o formato de dois dígitos
                    }
                    tipoObjeto = prompt("Digite o tipo do objeto (Cadeira, Mesa ou Estante) do " + (i + 1) + "º produto:")
                    if (tipoObjeto.toLowerCase() != "cadeira" && tipoObjeto.toLowerCase() != "mesa" && tipoObjeto.toLowerCase() != "estante" && tipoObjeto != "0") {
                        console.log("Tipo de objeto inválido! Por favor, insira um tipo válido.")
                        i--
                    } else if (tipoObjeto.toLowerCase() == "cadeira") {
                        prefixo = '1'
                    } else if (tipoObjeto.toLowerCase() == "mesa") {
                        prefixo = '2'
                    } else if (tipoObjeto.toLowerCase() == "estante") {
                        prefixo = '3'
                    } else if (tipoObjeto == '0') {
                        console.log("Ok, voltando ao menu principal...")
                        break
                    }

                    // agora um if para verificar se o objeto já existe na sala, para evitar duplicidade de QR Codes
                    objetoExistente = objetos.find(objeto => objeto.sala === numeroSala && objeto.objeto === numeroObjeto)
                    if (objetoExistente) {
                        console.log("Já existe um objeto do tipo " + tipoObjeto + " com esse número na sala " + numeroSala + "! Por favor, insira um número de objeto diferente.")
                        i--
                        continue
                    } else {
                        QRCode = prefixo + numeroSala + numeroObjeto // Gerando o código QR com base nos dados inseridos
                        objetos.push({
                            tipo: tipoObjeto,
                            sala: numeroSala,
                            objeto: numeroObjeto,
                            QRCode: QRCode
                        })
                    }
                }
            }
        }
    } else if (escolha == '1') {
        // Código para inserir os dados através dos códigos QR
        console.log("Opção 1 selecionada. Por favor, insira os códigos QR dos objetos.")

        for (let i = 0; i < 5; i++) {
            QRCode = prompt("Digite o código QR do " + (i + 1) + "º produto:")
            if (QRCode == '0') {
                console.log("Ok, voltando ao menu principal...")
                break
            }
            if (QRCode.length != 5) {
                console.log("Código QR inválido! O código QR deve conter exatamente 5 dígitos. Por favor, insira um código QR válido.")
                i--
                continue
            } else if (isNaN(QRCode) || !Number.isInteger(Number(QRCode))) {
                console.log("Código QR inválido! O código QR deve conter apenas dígitos numéricos. Por favor, insira um código QR válido.")
                i--
                continue
            }

            QRCodeArray = QRCode.split('') // Transformando a string do QRCode em um array para facilitar a manipulação dos dígitos

            prefixo = QRCodeArray[0] // Pegando o primeiro dígito do QRCode para identificar o tipo do objeto


            if (prefixo != '1' && prefixo != '2' && prefixo != '3') {
                console.log("Código inválido! Por favor, insira um código QR válido.")
                i--
            } else {
                if (prefixo == '1') {
                    tipoObjeto = "Cadeira"
                }
                if (prefixo == '2') {
                    tipoObjeto = "Mesa"
                }
                if (prefixo == '3') {
                    tipoObjeto = "Estante"
                }

                numeroSala = QRCodeArray[1] + QRCodeArray[2] // Pegando os dígitos 2 e 3 do QRCode para identificar a sala
                numeroObjeto = QRCodeArray[3] + QRCodeArray[4] // Pegando os dígitos 4 e 5 do QRCode para identificar o número do objeto

                objetos.push({
                    tipo: tipoObjeto,
                    sala: numeroSala,
                    objeto: numeroObjeto
                })

            }
        }

    } else if (escolha == '0') {

        console.log(`\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\nPrograma encerrado.`)

        break
    } else {
        console.log("Opção inválida! Por favor, insira uma opção válida.")
    }
}