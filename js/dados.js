// Gerado por ferramentas/gerar.py a partir de conteudo/. Não edite à mão.
window.HERMIT_DADOS = {
 "versaoRustc": "1.97.0",
 "mundos": [
  {
   "id": "boot",
   "numero": 1,
   "ato": 1,
   "nome": {
    "pt": "Boot",
    "en": "Boot"
   },
   "tema": {
    "pt": "Primeiros passos: ler código, variáveis e tipos",
    "en": "First steps: reading code, variables and types"
   },
   "cena": "boot",
   "missoes": [
    {
     "id": "boot-programa",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "O que é um programa",
      "en": "What a program is"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "Um programa é uma lista de instruções que o computador segue, uma depois da outra. Aqui na estação, cada máquina obedece a um programa escrito em Rust. Você não precisa saber nada antes: vamos ler juntos.",
        "en": "A program is a list of instructions the computer follows, one after the other. Here on the station, every machine obeys a program written in Rust. You do not need to know anything yet: we will read it together."
       }
      },
      {
       "texto": {
        "pt": "Este é o menor programa útil. fn main() é o ponto de partida: tudo o que está entre as chaves { } acontece quando o programa roda. println! escreve uma linha na tela, e o texto vai entre aspas. O ponto e vírgula fecha a instrução.",
        "en": "This is the smallest useful program. fn main() is the starting point: everything between the braces { } happens when the program runs. println! writes one line on the screen, with the text in quotes. The semicolon ends the instruction."
       },
       "palpite": {
        "erradas": [
         "fn main()",
         "println!(\"Olá, Nacre!\");"
        ],
        "porque": {
         "pt": "println! escreve só o que está entre as aspas. O resto do código não aparece na tela.",
         "en": "println! writes only what is between the quotes. The rest of the code does not show on the screen."
        }
       },
       "codigo": "fn main() {\n    println!(\"Olá, Nacre!\");\n}",
       "saida": "Olá, Nacre!"
      },
      {
       "texto": {
        "pt": "Com duas instruções, o computador faz uma e depois a outra, de cima para baixo. Embaixo de cada exemplo aparece a saída real do programa, o que ele escreveu na tela.",
        "en": "With two instructions, the computer does one and then the other, top to bottom. Under each example you see the program's real output, what it wrote on the screen."
       },
       "codigo": "fn main() {\n    println!(\"Ligando a estação...\");\n    println!(\"Painel pronto.\");\n}",
       "saida": "Ligando a estação...\nPainel pronto."
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que este programa escreve na tela?",
       "en": "What does this program write on the screen?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "\"Hora de trabalhar!\" e depois \"Hermit acordou.\"",
        "en": "\"Hora de trabalhar!\" and then \"Hermit acordou.\""
       },
       {
        "pt": "\"Hermit acordou.\" e depois \"Hora de trabalhar!\"",
        "en": "\"Hermit acordou.\" and then \"Hora de trabalhar!\"",
        "certa": true
       },
       {
        "pt": "Nada, porque falta o ponto e vírgula.",
        "en": "Nothing, because a semicolon is missing."
       }
      ],
      "explicacao": {
       "pt": "As instruções rodam na ordem em que estão escritas, de cima para baixo.",
       "en": "Instructions run in the order they are written, top to bottom."
      },
      "codigo": "fn main() {\n    println!(\"Hermit acordou.\");\n    println!(\"Hora de trabalhar!\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Hermit acordou.\nHora de trabalhar!"
      }
     }
    },
    {
     "id": "boot-variaveis",
     "tipo": "licao",
     "personagem": "torque",
     "titulo": {
      "pt": "Variáveis guardam valores",
      "en": "Variables hold values"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "Eu sou o Torque, cuido das peças e dos tipos. Uma variável é uma etiqueta com um nome que guarda um valor. let cria a variável. Para mostrar o valor dentro de um texto, coloque o nome entre chaves: {energia}.",
        "en": "I am Torque, I look after parts and types. A variable is a labeled box that holds a value. let creates the variable. To show its value inside a text, put the name in braces: {energia}."
       },
       "codigo": "fn main() {\n    let energia = 100;\n    println!(\"Energia: {energia}\");\n}",
       "saida": "Energia: 100"
      },
      {
       "texto": {
        "pt": "Todo valor tem um tipo, que diz que espécie de coisa ele é. u32 é número inteiro sem sinal (0, 1, 2...). f64 é número com casas decimais. &str é texto. bool é verdadeiro (true) ou falso (false). Você pode escrever o tipo depois de dois pontos, ou deixar o Rust descobrir sozinho.",
        "en": "Every value has a type, which says what kind of thing it is. u32 is a whole number without sign (0, 1, 2...). f64 is a number with decimals. &str is text. bool is true or false. You can write the type after a colon, or let Rust figure it out."
       },
       "codigo": "fn main() {\n    let tensao: u32 = 12;\n    let temperatura: f64 = 21.5;\n    let nome: &str = \"Hermit\";\n    let ligado: bool = true;\n    println!(\"{nome}: {tensao} V, {temperatura} °C, ligado = {ligado}\");\n}",
       "saida": "Hermit: 12 V, 21.5 °C, ligado = true"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que este programa escreve?",
       "en": "What does this program write?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Total: carga + reserva",
        "en": "Total: carga + reserva"
       },
       {
        "pt": "Total: 75",
        "en": "Total: 75",
        "certa": true
       },
       {
        "pt": "Total: 4035",
        "en": "Total: 4035"
       }
      ],
      "explicacao": {
       "pt": "As chaves vazias {} são preenchidas com o valor que vem depois da vírgula. carga + reserva é uma conta entre números: 40 + 35 = 75.",
       "en": "The empty braces {} are filled with the value after the comma. carga + reserva is arithmetic between numbers: 40 + 35 = 75."
      },
      "codigo": "fn main() {\n    let carga = 40;\n    let reserva = 35;\n    println!(\"Total: {}\", carga + reserva);\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Total: 75"
      }
     }
    },
    {
     "id": "boot-mut",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Valores que mudam: mut",
      "en": "Values that change: mut"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "Em Rust, uma variável nasce imutável: depois de criada, não muda. Isso evita que uma parte do programa altere um valor sem querer. Quando você precisa mudar o valor, peça com mut ao criar a variável.",
        "en": "In Rust, a variable starts immutable: once created, it does not change. That prevents one part of the program from changing a value by accident. When you need to change it, ask with mut when creating the variable."
       },
       "codigo": "fn main() {\n    let mut contador = 0;\n    println!(\"Antes: {contador}\");\n    contador = contador + 1;\n    println!(\"Depois: {contador}\");\n}",
       "saida": "Antes: 0\nDepois: 1"
      },
      {
       "texto": {
        "pt": "Repare: contador = contador + 1 pega o valor atual, soma 1 e guarda de volta. Sem o mut, o compilador recusaria essa linha e explicaria o motivo. Isso não é um castigo: é o compilador avisando antes de a máquina quebrar.",
        "en": "Notice: contador = contador + 1 takes the current value, adds 1 and stores it back. Without mut, the compiler would refuse that line and explain why. That is not a punishment: it is the compiler warning us before the machine breaks."
       }
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Você quer uma variável nivel que comece em 0 e depois receba 50. Como ela deve ser criada?",
       "en": "You want a variable nivel that starts at 0 and later gets 50. How should it be created?"
      },
      "opcoes": [
       {
        "pt": "let nivel = 0;",
        "en": "let nivel = 0;"
       },
       {
        "pt": "let mut nivel = 0;",
        "en": "let mut nivel = 0;",
        "certa": true
       },
       {
        "pt": "mut nivel = 0;",
        "en": "mut nivel = 0;"
       }
      ],
      "explicacao": {
       "pt": "let cria a variável e mut permite trocar o valor depois. As duas palavras andam juntas: let mut.",
       "en": "let creates the variable and mut allows changing its value later. The two words go together: let mut."
      }
     }
    },
    {
     "id": "boot-ligar",
     "tipo": "reparo",
     "personagem": "hermit",
     "titulo": {
      "pt": "Ligar o painel de energia",
      "en": "Power up the panel"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "Primeiro reparo de verdade! O painel de energia precisa começar em 0 e chegar a 100.",
       "en": "First real repair! The power panel must start at 0 and reach 100."
      },
      {
       "pt": "O programa dele está quase certo, mas o compilador recusa uma linha. Primeiro você prevê o que acontece, depois conserta na oficina.",
       "en": "Its program is almost right, but the compiler refuses one line. First you predict what happens, then you fix it in the workshop."
      }
     ],
     "objetivo": {
      "pt": "Faça a função ligar_painel devolver 100.",
      "en": "Make ligar_painel return 100."
     },
     "estado": {
      "antes": {
       "pt": "Painel de energia: desligado. Leitura: 0.",
       "en": "Power panel: off. Reading: 0."
      },
      "depois": {
       "pt": "Painel de energia: ligado. Leitura: 100.",
       "en": "Power panel: on. Reading: 100."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador vai dizer sobre este código?",
       "en": "What will the compiler say about this code?"
      },
      "opcoes": [
       {
        "pt": "Compila e devolve 100, porque o último valor atribuído é o que vale.",
        "en": "It compiles and returns 100, because the last assigned value is the one that counts."
       },
       {
        "pt": "Erro: energia recebe um novo valor, mas não foi criada com mut.",
        "en": "Error: energia gets a new value, but was not created with mut.",
        "certa": true
       },
       {
        "pt": "Compila, mas devolve 0.",
        "en": "It compiles, but returns 0."
       }
      ],
      "explicacao": {
       "pt": "energia nasceu imutável e a linha energia = 100 tenta mudá-la. Leia o diagnóstico: ele aponta a linha e até sugere a correção (help).",
       "en": "energia was born immutable and the line energia = 100 tries to change it. Read the diagnostic: it points to the line and even suggests the fix (help)."
      },
      "codigo": "fn ligar_painel() -> u32 {\n    let energia = 0;\n    println!(\"painel iniciando com {energia}\");\n    energia = 100;\n    energia\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0384]: cannot assign twice to immutable variable `energia`\n --> src/main.rs:4:5\n  |\n2 |     let energia = 0;\n  |         ------- first assignment to `energia`\n3 |     println!(\"painel iniciando com {energia}\");\n4 |     energia = 100;\n  |     ^^^^^^^^^^^^^ cannot assign twice to immutable variable\n  |\nhelp: consider making this binding mutable\n  |\n2 |     let mut energia = 0;\n  |         +++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0384`."
      }
     },
     "pistas": [
      {
       "pt": "A função precisa terminar devolvendo 100. A última linha, energia, sem ponto e vírgula, é o valor devolvido.",
       "en": "The function must end returning 100. The last line, energia, without a semicolon, is the returned value."
      },
      {
       "pt": "Variáveis são imutáveis por padrão. A palavra mut libera novas atribuições.",
       "en": "Variables are immutable by default. The mut keyword allows new assignments."
      },
      {
       "pt": "Olhe a linha 2, onde energia é criada: acrescente mut depois de let.",
       "en": "Look at line 2, where energia is created: add mut after let."
      }
     ],
     "solucaoComentario": {
      "pt": "Bastava declarar a variável como mutável. Outra solução correta seria criar energia já com 100, sem reatribuir.",
      "en": "Declaring the variable as mutable was enough. Another correct solution would be to create energia with 100 directly."
     },
     "falhas": {
      "energia": {
       "pt": "O painel acendeu, mas a leitura não é 100.",
       "en": "The panel turned on, but the reading is not 100."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Este programa compila? Repare que não há mut.",
       "en": "Does this program compile? Notice there is no mut."
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim. O segundo let cria uma variável nova com o mesmo nome (sombreamento). Nada foi modificado.",
        "en": "Yes. The second let creates a new variable with the same name (shadowing). Nothing was mutated.",
        "certa": true
       },
       {
        "pt": "Não. temperatura é imutável, então falta mut antes do nome para poder usar let outra vez na mesma função.",
        "en": "No. temperatura is immutable, so mut is missing before the name to be able to use let again in the same function."
       }
      ],
      "explicacao": {
       "pt": "Sombreamento não é mutação: cada let cria um valor novo. Diferente de usar = numa variável que já existe.",
       "en": "Shadowing is not mutation: each let creates a new value. Different from using = on an existing variable."
      },
      "codigo": "fn main() {\n    let temperatura = 20;\n    let temperatura = temperatura + 5;\n    println!(\"{temperatura}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "25"
      }
     },
     "codigo": {
      "inicial": "fn ligar_painel() -> u32 {\n    let energia = 0;\n    println!(\"painel iniciando com {energia}\");\n    energia = 100;\n    energia\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(ligar_painel(), 100, \"HERMIT_FALHA:energia\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn ligar_painel() -> u32 {\n    let mut energia = 0; // mut: o valor pode mudar\n    println!(\"painel iniciando com {energia}\");\n    energia = 100;\n    energia\n}\n"
     }
    },
    {
     "id": "boot-tipos",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "O medidor de tensão",
      "en": "The voltage meter"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "O medidor de tensão marca 12,5 volts, um número com casas decimais.",
       "en": "The voltage meter reads 12.5 volts, a number with decimals."
      },
      {
       "pt": "Alguém guardou essa leitura numa caixa de tipo u32, que só aceita inteiros. Será que cabe?",
       "en": "Someone stored that reading in a u32 box, which only takes whole numbers. Will it fit?"
      }
     ],
     "objetivo": {
      "pt": "Faça ler_tensao devolver 12.5.",
      "en": "Make ler_tensao return 12.5."
     },
     "estado": {
      "antes": {
       "pt": "Medidor de tensão: travado, exibindo erro.",
       "en": "Voltage meter: stuck, showing an error."
      },
      "depois": {
       "pt": "Medidor de tensão: 12,5 V.",
       "en": "Voltage meter: 12.5 V."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que acontece com let tensao: u32 = 12.5?",
       "en": "What happens with let tensao: u32 = 12.5?"
      },
      "opcoes": [
       {
        "pt": "O Rust arredonda para 12, mostra um aviso e segue em frente.",
        "en": "Rust rounds it down to 12, shows a warning and simply moves on."
       },
       {
        "pt": "Erro de tipos: 12.5 é decimal e u32 só guarda inteiros.",
        "en": "Type error: 12.5 is a decimal and u32 only holds whole numbers.",
        "certa": true
       },
       {
        "pt": "Compila, mas trava ao rodar.",
        "en": "It compiles, but crashes when running."
       }
      ],
      "explicacao": {
       "pt": "O Rust não converte tipos escondido. Ele avisa que esperava um u32 e encontrou um número decimal (mismatched types).",
       "en": "Rust does not convert types behind your back. It warns that it expected a u32 and found a decimal (mismatched types)."
      },
      "codigo": "fn ler_tensao() -> f64 {\n    let tensao: u32 = 12.5;\n    tensao\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0308]: mismatched types\n --> src/main.rs:2:23\n  |\n2 |     let tensao: u32 = 12.5;\n  |                 ---   ^^^^ expected `u32`, found floating-point number\n  |                 |\n  |                 expected due to this\n\nerror[E0308]: mismatched types\n --> src/main.rs:3:5\n  |\n1 | fn ler_tensao() -> f64 {\n  |                    --- expected `f64` because of return type\n2 |     let tensao: u32 = 12.5;\n3 |     tensao\n  |     ^^^^^^ expected `f64`, found `u32`\n  |\nhelp: you can convert a `u32` to an `f64`, producing the floating point representation of the integer\n  |\n3 |     tensao.into()\n  |           +++++++\n\nerror: aborting due to 2 previous errors\n\nFor more information about this error, try `rustc --explain E0308`."
      }
     },
     "pistas": [
      {
       "pt": "A função promete devolver f64 (veja depois da seta ->).",
       "en": "The function promises to return f64 (see after the arrow ->)."
      },
      {
       "pt": "f64 é o tipo dos números com casas decimais.",
       "en": "f64 is the type for numbers with decimals."
      },
      {
       "pt": "Na linha 2, troque u32 por f64.",
       "en": "On line 2, change u32 to f64."
      }
     ],
     "solucaoComentario": {
      "pt": "Com f64 o valor cabe e combina com o tipo que a função devolve. Também daria para tirar a anotação (let tensao = 12.5;): o Rust deduziria f64.",
      "en": "With f64 the value fits and matches the function's return type. Removing the annotation (let tensao = 12.5;) would also work: Rust would infer f64."
     },
     "falhas": {
      "tensao": {
       "pt": "Compilou, mas o medidor não mostra 12,5.",
       "en": "It compiled, but the meter does not show 12.5."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "E somar um u32 com um f64, compila?",
       "en": "What about adding a u32 to an f64, does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: o Rust converte o u32 para f64 sozinho, porque f64 guarda mais, e a conta dá 9.5 no fim.",
        "en": "Yes: Rust converts the u32 to f64 on its own, because f64 can hold more, and the result is 9.5 in the end."
       },
       {
        "pt": "Não: o Rust não mistura tipos numéricos diferentes numa conta sem conversão explícita.",
        "en": "No: Rust does not mix different number types in arithmetic without an explicit conversion.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Seria preciso converter um dos lados, por exemplo pecas as f64 + peso. Assim fica claro onde pode haver perda de precisão.",
       "en": "You would need to convert one side, for example pecas as f64 + peso. That makes it clear where precision could be lost."
      },
      "codigo": "fn main() {\n    let pecas: u32 = 7;\n    let peso: f64 = 2.5;\n    println!(\"{}\", pecas + peso);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0277]: cannot add `f64` to `u32`\n --> src/main.rs:4:26\n  |\n4 |     println!(\"{}\", pecas + peso);\n  |                          ^ no implementation for `u32 + f64`\n  |\n  = help: the trait `Add<f64>` is not implemented for `u32`\nhelp: the following other types implement trait `Add<Rhs>`\n --> /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/ops/arith.rs:98:8\n  |\n  = note: `u32` implements `Add`\n ::: /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/ops/arith.rs:113:0\n  |\n  = note: in this macro invocation\n --> /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/internal_macros.rs:22:8\n  |\n  = note: `&u32` implements `Add<u32>`\n ::: /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/internal_macros.rs:33:8\n  |\n  = note: `u32` implements `Add<&u32>`\n ::: /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/internal_macros.rs:44:8\n  |\n  = note: `&u32` implements `Add`\n  = note: this error originates in the macro `add_impl` (in Nightly builds, run with -Z macro-backtrace for more info)\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0277`."
      }
     },
     "codigo": {
      "inicial": "fn ler_tensao() -> f64 {\n    let tensao: u32 = 12.5;\n    tensao\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(ler_tensao(), 12.5, \"HERMIT_FALHA:tensao\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn ler_tensao() -> f64 {\n    let tensao: f64 = 12.5; // f64 guarda números com casas decimais\n    tensao\n}\n"
     }
    },
    {
     "id": "boot-desafio",
     "tipo": "desafio",
     "personagem": "torque",
     "titulo": {
      "pt": "Desafio: somar as baterias",
      "en": "Challenge: add the batteries"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "Agora sem previsão: escreva você mesmo. A estação tem duas baterias, uma com 40 e outra com 35.",
       "en": "No prediction this time: write it yourself. The station has two batteries, one with 40 and one with 35."
      }
     ],
     "objetivo": {
      "pt": "Crie as variáveis bateria_a (40) e bateria_b (35) e devolva a soma.",
      "en": "Create the variables bateria_a (40) and bateria_b (35) and return their sum."
     },
     "estado": {
      "antes": {
       "pt": "Baterias: desconectadas. Carga total: 0.",
       "en": "Batteries: disconnected. Total charge: 0."
      },
      "depois": {
       "pt": "Baterias conectadas. Carga total: 75.",
       "en": "Batteries connected. Total charge: 75."
      }
     },
     "pistas": [
      {
       "pt": "A função devolve o valor da última linha sem ponto e vírgula. Hoje ela devolve 0.",
       "en": "The function returns the value of the last line without a semicolon. Right now it returns 0."
      },
      {
       "pt": "Use let para criar cada bateria e + para somar.",
       "en": "Use let to create each battery and + to add."
      },
      {
       "pt": "Troque o 0 por bateria_a + bateria_b, depois de criar as duas variáveis.",
       "en": "Replace the 0 with bateria_a + bateria_b, after creating both variables."
      }
     ],
     "solucaoComentario": {
      "pt": "Duas variáveis e uma expressão final. As linhas com // são comentários: o compilador as ignora.",
      "en": "Two variables and a final expression. Lines with // are comments: the compiler ignores them."
     },
     "falhas": {
      "total": {
       "pt": "Compilou, mas a carga total não é 75.",
       "en": "It compiled, but the total charge is not 75."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Se a última linha fosse bateria_a + bateria_b; (com ponto e vírgula), o que mudaria?",
       "en": "If the last line were bateria_a + bateria_b; (with a semicolon), what would change?"
      },
      "opcoes": [
       {
        "pt": "Nada: o ponto e vírgula é só estilo, e a última linha de uma função é sempre devolvida para quem chamou.",
        "en": "Nothing: the semicolon is just style, and the last line of a function is always returned to whoever called the function, with or without it."
       },
       {
        "pt": "A soma viraria uma instrução e a função não devolveria mais o valor: o compilador reclamaria do tipo.",
        "en": "The sum would become a statement and the function would no longer return the value: the compiler would complain about the type.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Sem ponto e vírgula, a última linha é uma expressão e vira o valor devolvido. Com ponto e vírgula, ela é só uma instrução.",
       "en": "Without a semicolon, the last line is an expression and becomes the returned value. With a semicolon, it is just a statement."
      }
     },
     "codigo": {
      "inicial": "fn carga_total() -> u32 {\n    // Crie uma variável bateria_a com 40\n    // e uma variável bateria_b com 35.\n    // Devolva a soma das duas.\n    0\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(carga_total(), 75, \"HERMIT_FALHA:total\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn carga_total() -> u32 {\n    let bateria_a = 40;\n    let bateria_b = 35;\n    bateria_a + bateria_b // sem ponto e vírgula: este é o valor devolvido\n}\n"
     }
    }
   ]
  },
  {
   "id": "control",
   "numero": 2,
   "ato": 1,
   "nome": {
    "pt": "Control",
    "en": "Control"
   },
   "tema": {
    "pt": "Decisões e repetições: if, else e for",
    "en": "Decisions and repetition: if, else and for"
   },
   "cena": "control",
   "missoes": [
    {
     "id": "control-if",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Decidir com if e else",
      "en": "Deciding with if and else"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "As máquinas precisam escolher. if testa uma condição: se for verdadeira, roda o primeiro bloco; senão (else), roda o segundo. Comparações: > maior, < menor, >= maior ou igual, <= menor ou igual, == igual, != diferente.",
        "en": "Machines need to choose. if tests a condition: if it is true, the first block runs; otherwise (else), the second one does. Comparisons: > greater, < less, >= greater or equal, <= less or equal, == equal, != different."
       },
       "codigo": "fn main() {\n    let temperatura = 85;\n    if temperatura > 80 {\n        println!(\"Alerta: superaquecimento!\");\n    } else {\n        println!(\"Temperatura normal.\");\n    }\n}",
       "saida": "Alerta: superaquecimento!"
      },
      {
       "texto": {
        "pt": "Em Rust, if também pode produzir um valor. Aqui, velocidade recebe 2 ou 5 dependendo da carga. Repare que os dois lados precisam ser do mesmo tipo.",
        "en": "In Rust, if can also produce a value. Here, velocidade gets 2 or 5 depending on the load. Notice both sides must have the same type."
       },
       "codigo": "fn main() {\n    let carga = 30;\n    let velocidade = if carga > 50 { 2 } else { 5 };\n    println!(\"Velocidade: {velocidade}\");\n}",
       "saida": "Velocidade: 5"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Com pressão exatamente 50, o que aparece?",
       "en": "With pressure exactly 50, what appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Abrir válvula",
        "en": "Abrir válvula"
       },
       {
        "pt": "Manter válvula fechada",
        "en": "Manter válvula fechada",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "50 > 50 é falso: 50 não é maior que ele mesmo. Para incluir o 50, a condição teria de ser >=.",
       "en": "50 > 50 is false: 50 is not greater than itself. To include 50, the condition would need >=."
      },
      "codigo": "fn main() {\n    let pressao = 50;\n    if pressao > 50 {\n        println!(\"Abrir válvula\");\n    } else {\n        println!(\"Manter válvula fechada\");\n    }\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Manter válvula fechada"
      }
     }
    },
    {
     "id": "control-esteira",
     "tipo": "reparo",
     "personagem": "hermit",
     "titulo": {
      "pt": "A esteira apressada",
      "en": "The hurried conveyor"
     },
     "falhaInicial": "resultado",
     "xp": 40,
     "briefing": [
      {
       "pt": "A esteira deve andar devagar (2) quando a carga é pesada, acima de 50, e rápido (5) quando é leve.",
       "en": "The conveyor must run slowly (2) when the load is heavy, above 50, and fast (5) when it is light."
      },
      {
       "pt": "Mas as caixas pesadas estão caindo. Este programa compila sem erro: o problema está na lógica.",
       "en": "But heavy boxes keep falling off. This program compiles fine: the problem is in the logic."
      }
     ],
     "objetivo": {
      "pt": "velocidade deve devolver 2 para carga acima de 50 e 5 para as outras.",
      "en": "velocidade must return 2 for loads above 50 and 5 otherwise."
     },
     "estado": {
      "antes": {
       "pt": "Esteira: rápida demais com carga pesada. Caixas caindo.",
       "en": "Conveyor: too fast with heavy loads. Boxes falling."
      },
      "depois": {
       "pt": "Esteira: devagar com carga pesada, rápida com carga leve.",
       "en": "Conveyor: slow with heavy loads, fast with light loads."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Com carga 80, qual velocidade este programa escolhe?",
       "en": "With load 80, which speed does this program choose?"
      },
      "opcoes": [
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "5",
        "en": "5",
        "certa": true
       },
       {
        "pt": "Não compila.",
        "en": "It does not compile."
       }
      ],
      "explicacao": {
       "pt": "80 < 50 é falso, então o else roda e devolve 5. A condição está invertida: ela trata como pesada a carga que é leve.",
       "en": "80 < 50 is false, so the else runs and returns 5. The condition is reversed: it treats light loads as heavy."
      },
      "codigo": "fn velocidade(carga: u32) -> u32 {\n    if carga < 50 {\n        2\n    } else {\n        5\n    }\n}\n\nfn main() {\n    println!(\"Carga 80 -> velocidade {}\", velocidade(80));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Carga 80 -> velocidade 5"
      }
     },
     "pistas": [
      {
       "pt": "O compilador não vai reclamar: o programa é válido, só faz a coisa errada.",
       "en": "The compiler will not complain: the program is valid, it just does the wrong thing."
      },
      {
       "pt": "Carga pesada é carga maior que 50.",
       "en": "A heavy load is a load greater than 50."
      },
      {
       "pt": "Na linha 2, troque < por >.",
       "en": "On line 2, change < to >."
      }
     ],
     "solucaoComentario": {
      "pt": "Com carga > 50 a esteira desacelera para as caixas pesadas. Também valeria manter < e trocar os valores de lugar.",
      "en": "With carga > 50 the conveyor slows down for heavy boxes. Keeping < and swapping the values would also work."
     },
     "falhas": {
      "pesada": {
       "pt": "Com carga 80 a esteira ainda não anda a 2.",
       "en": "With load 80 the conveyor still does not run at 2."
      },
      "leve": {
       "pt": "Com carga 20 a esteira não anda a 5.",
       "en": "With load 20 the conveyor does not run at 5."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Com a condição carga > 50 e carga exatamente 50, o que aparece?",
       "en": "With the condition carga > 50 and load exactly 50, what appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "5",
        "en": "5",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Limites importam: 50 não é maior que 50. Sempre teste o valor exato da fronteira.",
       "en": "Boundaries matter: 50 is not greater than 50. Always test the exact boundary value."
      },
      "codigo": "fn main() {\n    let carga = 50;\n    let velocidade = if carga > 50 { 2 } else { 5 };\n    println!(\"{velocidade}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "5"
      }
     },
     "codigo": {
      "inicial": "fn velocidade(carga: u32) -> u32 {\n    if carga < 50 {\n        2\n    } else {\n        5\n    }\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(velocidade(80), 2, \"HERMIT_FALHA:pesada\");\n    assert_eq!(velocidade(20), 5, \"HERMIT_FALHA:leve\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn velocidade(carga: u32) -> u32 {\n    if carga > 50 { // carga pesada: mais devagar\n        2\n    } else {\n        5\n    }\n}\n"
     }
    },
    {
     "id": "control-loops",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Repetir com for",
      "en": "Repeating with for"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "for repete um bloco para cada item de uma sequência. 1..4 é a faixa que começa em 1 e para ANTES do 4: 1, 2, 3.",
        "en": "for repeats a block for each item in a sequence. 1..4 is the range that starts at 1 and stops BEFORE 4: 1, 2, 3."
       },
       "codigo": "fn main() {\n    for caixa in 1..4 {\n        println!(\"Conferindo caixa {caixa}\");\n    }\n}",
       "saida": "Conferindo caixa 1\nConferindo caixa 2\nConferindo caixa 3"
      },
      {
       "texto": {
        "pt": "Com ..= o último número entra: 1..=4 vai de 1 a 4.",
        "en": "With ..= the last number is included: 1..=4 goes from 1 to 4."
       },
       "palpite": {
        "erradas": [
         "Conferindo caixa 1\nConferindo caixa 2\nConferindo caixa 3",
         "Conferindo caixa {caixa}"
        ],
        "porque": {
         "pt": "1..=4 inclui o 4: o laço dá quatro voltas, e a cada volta caixa vale um número.",
         "en": "1..=4 includes 4: the loop runs four times, and caixa holds a new number each time."
        }
       },
       "codigo": "fn main() {\n    for caixa in 1..=4 {\n        println!(\"Conferindo caixa {caixa}\");\n    }\n}",
       "saida": "Conferindo caixa 1\nConferindo caixa 2\nConferindo caixa 3\nConferindo caixa 4"
      },
      {
       "texto": {
        "pt": "Também dá para percorrer uma lista de valores entre colchetes (um array). Aqui o laço soma cada leitura num total, que precisa de mut porque muda a cada volta.",
        "en": "You can also walk through a list of values in brackets (an array). Here the loop adds each reading to a total, which needs mut because it changes every turn."
       },
       "codigo": "fn main() {\n    let mut total = 0;\n    for leitura in [70, 85, 90] {\n        total = total + leitura;\n    }\n    println!(\"Soma das leituras: {total}\");\n}",
       "saida": "Soma das leituras: 245"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Quantas voltas o laço dá?",
       "en": "How many turns does the loop take?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "3",
        "en": "3",
        "certa": true
       },
       {
        "pt": "4",
        "en": "4"
       }
      ],
      "explicacao": {
       "pt": "0..3 passa por 0, 1 e 2: três voltas. O _ diz que não precisamos do número em si.",
       "en": "0..3 goes through 0, 1 and 2: three turns. The _ says we do not need the number itself."
      },
      "codigo": "fn main() {\n    let mut voltas = 0;\n    for _ in 0..3 {\n        voltas = voltas + 1;\n    }\n    println!(\"{voltas}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "3"
      }
     }
    },
    {
     "id": "control-contagem",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Um lote esquecido",
      "en": "A forgotten batch"
     },
     "falhaInicial": "resultado",
     "xp": 40,
     "briefing": [
      {
       "pt": "Os lotes de 1 a 5 precisam ser somados para fechar o inventário. O total certo é 15.",
       "en": "Batches 1 to 5 must be added up to close the inventory. The right total is 15."
      },
      {
       "pt": "O contador está entregando um número menor. Algum lote ficou de fora.",
       "en": "The counter is delivering a smaller number. Some batch was left out."
      }
     ],
     "objetivo": {
      "pt": "somar_lotes deve devolver 1 + 2 + 3 + 4 + 5 = 15.",
      "en": "somar_lotes must return 1 + 2 + 3 + 4 + 5 = 15."
     },
     "estado": {
      "antes": {
       "pt": "Inventário de lotes: total 10, lote 5 sem contar.",
       "en": "Batch inventory: total 10, batch 5 not counted."
      },
      "depois": {
       "pt": "Inventário de lotes: total 15, todos os lotes contados.",
       "en": "Batch inventory: total 15, all batches counted."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Que total este programa mostra?",
       "en": "What total does this program show?"
      },
      "opcoes": [
       {
        "pt": "15",
        "en": "15"
       },
       {
        "pt": "10",
        "en": "10",
        "certa": true
       },
       {
        "pt": "Erro de compilação.",
        "en": "Compile error."
       }
      ],
      "explicacao": {
       "pt": "1..5 para antes do 5: soma 1 + 2 + 3 + 4 = 10.",
       "en": "1..5 stops before 5: it adds 1 + 2 + 3 + 4 = 10."
      },
      "codigo": "fn somar_lotes() -> u32 {\n    let mut total = 0;\n    for lote in 1..5 {\n        total = total + lote;\n    }\n    total\n}\n\nfn main() {\n    println!(\"Soma dos lotes: {}\", somar_lotes());\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Soma dos lotes: 10"
      }
     },
     "pistas": [
      {
       "pt": "O total deveria incluir o lote 5.",
       "en": "The total should include batch 5."
      },
      {
       "pt": "a..b para antes de b; a..=b inclui b.",
       "en": "a..b stops before b; a..=b includes b."
      },
      {
       "pt": "Na linha 3, troque 1..5 por 1..=5.",
       "en": "On line 3, change 1..5 to 1..=5."
      }
     ],
     "solucaoComentario": {
      "pt": "1..=5 inclui o último lote. 1..6 também funcionaria, mas ..= deixa a intenção mais clara.",
      "en": "1..=5 includes the last batch. 1..6 would also work, but ..= makes the intent clearer."
     },
     "falhas": {
      "soma": {
       "pt": "Compilou, mas o total não é 15.",
       "en": "It compiled, but the total is not 15."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Quantas vezes conta 10..13?",
       "en": "How many times does 10..13 count?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "3",
        "en": "3",
        "certa": true
       },
       {
        "pt": "4",
        "en": "4"
       },
       {
        "pt": "13",
        "en": "13"
       }
      ],
      "explicacao": {
       "pt": "10, 11 e 12: o tamanho de a..b é b menos a.",
       "en": "10, 11 and 12: the size of a..b is b minus a."
      },
      "codigo": "fn main() {\n    let mut contagem = 0;\n    for _ in 10..13 {\n        contagem = contagem + 1;\n    }\n    println!(\"{contagem}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "3"
      }
     },
     "codigo": {
      "inicial": "fn somar_lotes() -> u32 {\n    let mut total = 0;\n    for lote in 1..5 {\n        total = total + lote;\n    }\n    total\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(somar_lotes(), 15, \"HERMIT_FALHA:soma\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn somar_lotes() -> u32 {\n    let mut total = 0;\n    for lote in 1..=5 { // ..= inclui o 5\n        total = total + lote;\n    }\n    total\n}\n"
     }
    },
    {
     "id": "control-desafio",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Desafio: contar alarmes",
      "en": "Challenge: count alarms"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "Eu sou a Rivet, inspetora. Cinco sensores mandam temperaturas. Preciso saber quantos passam de 80 graus.",
       "en": "I am Rivet, the inspector. Five sensors send temperatures. I need to know how many go above 80 degrees."
      }
     ],
     "objetivo": {
      "pt": "alarmes deve contar quantas temperaturas são maiores que 80.",
      "en": "alarmes must count how many temperatures are greater than 80."
     },
     "estado": {
      "antes": {
       "pt": "Painel de alarmes: sem contagem.",
       "en": "Alarm panel: no count."
      },
      "depois": {
       "pt": "Painel de alarmes: contagem correta de sensores acima de 80.",
       "en": "Alarm panel: correct count of sensors above 80."
      }
     },
     "pistas": [
      {
       "pt": "Percorra temperaturas com for e decida com if.",
       "en": "Walk through temperaturas with for and decide with if."
      },
      {
       "pt": "quantidade já tem mut: some 1 a ela a cada temperatura alta.",
       "en": "quantidade already has mut: add 1 to it for each high temperature."
      },
      {
       "pt": "for t in temperaturas { if t > 80 { quantidade = quantidade + 1; } }",
       "en": "for t in temperaturas { if t > 80 { quantidade = quantidade + 1; } }"
      }
     ],
     "solucaoComentario": {
      "pt": "Um laço com uma decisão dentro: o padrão mais comum da programação. Os testes conferem também o caso de 80 exatos, que não dispara.",
      "en": "A loop with a decision inside: the most common pattern in programming. The tests also check exactly 80, which does not trigger."
     },
     "falhas": {
      "contagem": {
       "pt": "A contagem de alarmes não confere.",
       "en": "The alarm count does not match."
      },
      "limite": {
       "pt": "Uma temperatura de 80 exatos não deveria disparar o alarme.",
       "en": "A temperature of exactly 80 should not trigger the alarm."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Se a regra mudasse para \"80 ou mais\", qual comparação usar?",
       "en": "If the rule changed to \"80 or more\", which comparison should you use?"
      },
      "opcoes": [
       {
        "pt": "t > 80",
        "en": "t > 80"
       },
       {
        "pt": "t >= 80",
        "en": "t >= 80",
        "certa": true
       },
       {
        "pt": "t == 80",
        "en": "t == 80"
       }
      ],
      "explicacao": {
       "pt": ">= inclui o próprio limite. Ler a regra com atenção evita erros de fronteira.",
       "en": ">= includes the limit itself. Reading the rule carefully avoids boundary errors."
      }
     },
     "codigo": {
      "inicial": "fn alarmes(temperaturas: [i32; 5]) -> u32 {\n    // Conte quantas temperaturas passam de 80.\n    let mut quantidade = 0;\n    quantidade\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(alarmes([70, 85, 90, 60, 81]), 3, \"HERMIT_FALHA:contagem\");\n    assert_eq!(alarmes([10, 20, 30, 40, 80]), 0, \"HERMIT_FALHA:limite\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn alarmes(temperaturas: [i32; 5]) -> u32 {\n    let mut quantidade = 0;\n    for t in temperaturas {\n        if t > 80 { // 80 exatos não dispara o alarme\n            quantidade = quantidade + 1;\n        }\n    }\n    quantidade\n}\n"
     }
    }
   ]
  },
  {
   "id": "machinery",
   "numero": 3,
   "ato": 1,
   "nome": {
    "pt": "Machinery",
    "en": "Machinery"
   },
   "tema": {
    "pt": "Funções, retorno, escopo e testes iniciais",
    "en": "Functions, return values, scope and first tests"
   },
   "cena": "machinery",
   "missoes": [
    {
     "id": "machinery-funcoes",
     "tipo": "licao",
     "personagem": "torque",
     "titulo": {
      "pt": "Funções: rotinas reutilizáveis",
      "en": "Functions: reusable routines"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "Uma função é uma rotina com nome. Ela recebe valores (parâmetros, entre parênteses, cada um com seu tipo) e pode devolver um resultado, cujo tipo vem depois da seta ->. A última expressão, sem ponto e vírgula, é o que ela devolve.",
        "en": "A function is a named routine. It receives values (parameters, in parentheses, each with its type) and can return a result, whose type comes after the arrow ->. The last expression, without a semicolon, is what it returns."
       },
       "codigo": "fn dobro(valor: u32) -> u32 {\n    valor * 2\n}\n\nfn main() {\n    let resultado = dobro(21);\n    println!(\"Dobro de 21: {resultado}\");\n}",
       "saida": "Dobro de 21: 42"
      },
      {
       "texto": {
        "pt": "Escopo é onde uma variável existe. Uma variável criada dentro de um bloco { } some quando o bloco termina. A de fora continua valendo.",
        "en": "Scope is where a variable exists. A variable created inside a block { } disappears when the block ends. The outer one stays valid."
       },
       "codigo": "fn main() {\n    let externo = 10;\n    {\n        let interno = 5;\n        println!(\"Dentro do bloco: {externo} e {interno}\");\n    }\n    println!(\"Fora do bloco: {externo}\");\n}",
       "saida": "Dentro do bloco: 10 e 5\nFora do bloco: 10"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que aparece na tela?",
       "en": "What appears on the screen?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "7",
        "en": "7"
       },
       {
        "pt": "10",
        "en": "10",
        "certa": true
       },
       {
        "pt": "43",
        "en": "43"
       }
      ],
      "explicacao": {
       "pt": "Primeiro ajustar(4) dá 7, depois ajustar(7) dá 10. A chamada de dentro acontece primeiro.",
       "en": "First ajustar(4) gives 7, then ajustar(7) gives 10. The inner call happens first."
      },
      "codigo": "fn ajustar(leitura: u32) -> u32 {\n    leitura + 3\n}\n\nfn main() {\n    println!(\"{}\", ajustar(ajustar(4)));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "10"
      }
     }
    },
    {
     "id": "machinery-calibrar",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Rotina de calibragem",
      "en": "Calibration routine"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "A rotina calibrar deve dobrar a leitura de um sensor.",
       "en": "The calibrar routine must double a sensor reading."
      },
      {
       "pt": "Parece certo à primeira vista, mas um único caractere a mais muda tudo.",
       "en": "It looks right at first glance, but one extra character changes everything."
      }
     ],
     "objetivo": {
      "pt": "calibrar deve devolver o dobro da leitura.",
      "en": "calibrar must return double the reading."
     },
     "estado": {
      "antes": {
       "pt": "Calibrador: braço parado, sem leitura de saída.",
       "en": "Calibrator: arm stopped, no output reading."
      },
      "depois": {
       "pt": "Calibrador: braço em movimento, leitura dobrada.",
       "en": "Calibrator: arm moving, reading doubled."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que o compilador vai recusar esta função?",
       "en": "Why will the compiler refuse this function?"
      },
      "opcoes": [
       {
        "pt": "Porque não se pode multiplicar u32.",
        "en": "Because you cannot multiply u32."
       },
       {
        "pt": "Porque o ponto e vírgula transforma a conta numa instrução, e a função fica sem devolver o u32 prometido.",
        "en": "Because the semicolon turns the math into a statement, and the function no longer returns the promised u32.",
        "certa": true
       },
       {
        "pt": "Porque falta a palavra return: em Rust, toda função que promete um valor precisa escrevê-la na última linha.",
        "en": "Because the return keyword is missing: in Rust, every function that promises a value must write it on the last line."
       }
      ],
      "explicacao": {
       "pt": "Com ponto e vírgula, a função não devolve nada, o tipo () do Rust. O diagnóstico mostra isso e sugere remover o ponto e vírgula.",
       "en": "With the semicolon, the function returns nothing, Rust's () type. The diagnostic shows this and suggests removing the semicolon."
      },
      "codigo": "fn calibrar(leitura: u32) -> u32 {\n    leitura * 2;\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0308]: mismatched types\n --> src/main.rs:1:30\n  |\n1 | fn calibrar(leitura: u32) -> u32 {\n  |    --------                  ^^^ expected `u32`, found `()`\n  |    |\n  |    implicitly returns `()` as its body has no tail or `return` expression\n2 |     leitura * 2;\n  |                - help: remove this semicolon to return this value\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0308`."
      }
     },
     "pistas": [
      {
       "pt": "A função promete devolver um u32.",
       "en": "The function promises to return a u32."
      },
      {
       "pt": "A última expressão sem ponto e vírgula é o valor devolvido.",
       "en": "The last expression without a semicolon is the returned value."
      },
      {
       "pt": "Na linha 2, apague o ponto e vírgula depois de leitura * 2.",
       "en": "On line 2, delete the semicolon after leitura * 2."
      }
     ],
     "solucaoComentario": {
      "pt": "Sem o ponto e vírgula, leitura * 2 é o valor da função. Escrever return leitura * 2; também funciona.",
      "en": "Without the semicolon, leitura * 2 is the function's value. Writing return leitura * 2; also works."
     },
     "falhas": {
      "calibragem": {
       "pt": "Compilou, mas calibrar(21) não deu 42.",
       "en": "It compiled, but calibrar(21) did not give 42."
      },
      "zero": {
       "pt": "Compilou, mas calibrar(0) não deu 0.",
       "en": "It compiled, but calibrar(0) did not give 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Esta função usa return com ponto e vírgula. Compila?",
       "en": "This function uses return with a semicolon. Does it compile?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim: return devolve o valor na hora, com ou sem ser a última linha.",
        "en": "Yes: return hands the value back right away, last line or not.",
        "certa": true
       },
       {
        "pt": "Não: o ponto e vírgula transforma o return numa instrução sem valor.",
        "en": "No: the semicolon turns the return into a statement without any value."
       }
      ],
      "explicacao": {
       "pt": "return é explícito e não depende da regra da última expressão. É útil para sair cedo de uma função.",
       "en": "return is explicit and does not depend on the last-expression rule. It is useful for leaving a function early."
      },
      "codigo": "fn medir() -> u32 {\n    return 7;\n}\n\nfn main() {\n    println!(\"{}\", medir());\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "7"
      }
     },
     "codigo": {
      "inicial": "fn calibrar(leitura: u32) -> u32 {\n    leitura * 2;\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(calibrar(21), 42, \"HERMIT_FALHA:calibragem\");\n    assert_eq!(calibrar(0), 0, \"HERMIT_FALHA:zero\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn calibrar(leitura: u32) -> u32 {\n    leitura * 2 // sem ponto e vírgula: a expressão é o valor devolvido\n}\n"
     }
    },
    {
     "id": "machinery-escopo",
     "tipo": "reparo",
     "personagem": "hermit",
     "titulo": {
      "pt": "O ajuste que sumiu",
      "en": "The vanishing adjustment"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "A rotina prepara um ajuste dentro de um bloco e depois tenta usá-lo.",
       "en": "The routine prepares an adjustment inside a block and then tries to use it."
      },
      {
       "pt": "Mas quando o bloco termina, o que foi criado nele deixa de existir.",
       "en": "But when the block ends, what was created in it stops existing."
      }
     ],
     "objetivo": {
      "pt": "ajustar deve devolver 15 (ajuste 5 vezes 3).",
      "en": "ajustar must return 15 (adjustment 5 times 3)."
     },
     "estado": {
      "antes": {
       "pt": "Ajuste fino: perdido ao sair do bloco.",
       "en": "Fine adjustment: lost when leaving the block."
      },
      "depois": {
       "pt": "Ajuste fino: aplicado, resultado 15.",
       "en": "Fine adjustment: applied, result 15."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre ajuste * 3?",
       "en": "What does the compiler say about ajuste * 3?"
      },
      "opcoes": [
       {
        "pt": "Que ajuste não existe ali: ele só valia dentro do bloco.",
        "en": "That ajuste does not exist there: it only lived inside the block.",
        "certa": true
       },
       {
        "pt": "Que ajuste precisa de mut para ser usado de novo fora do bloco.",
        "en": "That ajuste needs mut in order to be used again outside the block."
       },
       {
        "pt": "Nada, compila e dá 15.",
        "en": "Nothing, it compiles and gives 15."
       }
      ],
      "explicacao": {
       "pt": "Fora do bloco, o nome ajuste não existe (cannot find value). Cada variável vale do let até o fim do bloco onde nasceu.",
       "en": "Outside the block, the name ajuste does not exist (cannot find value). Each variable lives from its let until the end of its block."
      },
      "codigo": "fn ajustar() -> u32 {\n    {\n        let ajuste = 5;\n        println!(\"ajuste preparado: {ajuste}\");\n    }\n    ajuste * 3\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0425]: cannot find value `ajuste` in this scope\n --> src/main.rs:6:5\n  |\n6 |     ajuste * 3\n  |     ^^^^^^\n  |\nhelp: the binding `ajuste` is available in a different scope in the same function\n --> src/main.rs:3:13\n  |\n3 |         let ajuste = 5;\n  |             ^^^^^^\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0425`."
      }
     },
     "pistas": [
      {
       "pt": "A variável precisa existir na linha que a usa.",
       "en": "The variable must exist on the line that uses it."
      },
      {
       "pt": "Uma variável vale do let até o fim do bloco { } onde foi criada.",
       "en": "A variable lives from its let until the end of the block { } where it was created."
      },
      {
       "pt": "Mova let ajuste = 5; para antes do bloco, logo no começo da função.",
       "en": "Move let ajuste = 5; before the block, at the start of the function."
      }
     ],
     "solucaoComentario": {
      "pt": "Criada fora do bloco, a variável vale até o fim da função e o bloco ainda consegue usá-la.",
      "en": "Created outside the block, the variable lives until the end of the function and the block can still use it."
     },
     "falhas": {
      "ajuste": {
       "pt": "Compilou, mas o resultado não é 15.",
       "en": "It compiled, but the result is not 15."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O que este programa mostra?",
       "en": "What does this program show?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "dentro: 40 e fora: 40",
        "en": "dentro: 40 and fora: 40"
       },
       {
        "pt": "dentro: 40 e fora: 4",
        "en": "dentro: 40 and fora: 4",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O total de dentro é uma variável nova que esconde a de fora só até o fim do bloco. A de fora nunca mudou.",
       "en": "The inner total is a new variable that hides the outer one only until the block ends. The outer one never changed."
      },
      "codigo": "fn main() {\n    let total = 4;\n    {\n        let total = total * 10;\n        println!(\"dentro: {total}\");\n    }\n    println!(\"fora: {total}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "dentro: 40\nfora: 4"
      }
     },
     "codigo": {
      "inicial": "fn ajustar() -> u32 {\n    {\n        let ajuste = 5;\n        println!(\"ajuste preparado: {ajuste}\");\n    }\n    ajuste * 3\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(ajustar(), 15, \"HERMIT_FALHA:ajuste\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn ajustar() -> u32 {\n    let ajuste = 5; // fora do bloco: vale até o fim da função\n    {\n        println!(\"ajuste preparado: {ajuste}\");\n    }\n    ajuste * 3\n}\n"
     }
    },
    {
     "id": "machinery-testes",
     "tipo": "licao",
     "personagem": "rivet",
     "titulo": {
      "pt": "Testes: provar que funciona",
      "en": "Tests: proving it works"
     },
     "xp": 15,
     "slides": [
      {
       "texto": {
        "pt": "Um teste confere se o código faz o que deveria. assert_eq!(a, b) compara dois valores: se forem iguais, segue; se forem diferentes, o programa para na hora e mostra os dois. É assim que verifico cada reparo da estação, com testes escondidos.",
        "en": "A test checks that code does what it should. assert_eq!(a, b) compares two values: if equal, it continues; if different, the program stops right there and shows both. That is how I check each station repair, with hidden tests."
       },
       "codigo": "fn dobro(valor: u32) -> u32 {\n    valor * 2\n}\n\nfn main() {\n    assert_eq!(dobro(2), 4);\n    assert_eq!(dobro(10), 20);\n    println!(\"Todos os testes passaram.\");\n}",
       "saida": "Todos os testes passaram."
      },
      {
       "texto": {
        "pt": "Em projetos de verdade, os testes ficam em funções marcadas com #[test] e rodam com cargo test. A ideia é a mesma: escrever o resultado esperado antes de confiar no código.",
        "en": "In real projects, tests live in functions marked #[test] and run with cargo test. The idea is the same: write the expected result before trusting the code."
       }
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que acontece quando este programa roda?",
       "en": "What happens when this program runs?"
      },
      "esperado": "panico",
      "opcoes": [
       {
        "pt": "Mostra ok.",
        "en": "It shows ok."
       },
       {
        "pt": "Para no segundo assert_eq!, porque triplo(4) dá 12, não 13.",
        "en": "It stops at the second assert_eq!, because triplo(4) is 12, not 13.",
        "certa": true
       },
       {
        "pt": "Não compila: não pode haver dois assert_eq! na mesma função main.",
        "en": "It does not compile: you cannot have two assert_eq! in the same main function."
       }
      ],
      "explicacao": {
       "pt": "O primeiro teste passa e o segundo falha. A mensagem mostra left (o que veio) e right (o que era esperado).",
       "en": "The first test passes and the second fails. The message shows left (what came) and right (what was expected)."
      },
      "codigo": "fn triplo(valor: u32) -> u32 {\n    valor * 3\n}\n\nfn main() {\n    assert_eq!(triplo(3), 9);\n    assert_eq!(triplo(4), 13);\n    println!(\"ok\");\n}",
      "resultado": {
       "tipo": "panico",
       "texto": "thread 'main' panicked at src/main.rs:7:5:\nassertion `left == right` failed\n  left: 12\n right: 13"
      }
     }
    },
    {
     "id": "machinery-desafio",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Desafio: a média dos sensores",
      "en": "Challenge: the sensor average"
     },
     "falhaInicial": "execucao",
     "xp": 50,
     "briefing": [
      {
       "pt": "A função media ainda não existe: tem só um todo!(), que trava o programa de propósito. Escreva o corpo dela.",
       "en": "The media function does not exist yet: it only has todo!(), which stops the program on purpose. Write its body."
      }
     ],
     "objetivo": {
      "pt": "media(a, b) deve devolver a média inteira dos dois valores.",
      "en": "media(a, b) must return the whole-number average of the two values."
     },
     "estado": {
      "antes": {
       "pt": "Painel de médias: rotina vazia (todo!).",
       "en": "Average panel: empty routine (todo!)."
      },
      "depois": {
       "pt": "Painel de médias: calculando a média dos sensores.",
       "en": "Average panel: computing the sensor average."
      }
     },
     "pistas": [
      {
       "pt": "Rodar agora dá falha de execução: todo!() significa \"ainda não fiz\".",
       "en": "Running it now gives a runtime failure: todo!() means \"not done yet\"."
      },
      {
       "pt": "Média de dois números: some e divida por 2.",
       "en": "Average of two numbers: add them and divide by 2."
      },
      {
       "pt": "Troque todo!() por (a + b) / 2.",
       "en": "Replace todo!() with (a + b) / 2."
      }
     ],
     "solucaoComentario": {
      "pt": "Os parênteses garantem que a soma acontece antes da divisão. Com u32, a divisão descarta a parte decimal.",
      "en": "The parentheses ensure the sum happens before the division. With u32, division drops the decimal part."
     },
     "falhas": {
      "media": {
       "pt": "media(10, 20) não deu 15.",
       "en": "media(10, 20) did not give 15."
      },
      "iguais": {
       "pt": "media(7, 7) não deu 7.",
       "en": "media(7, 7) did not give 7."
      },
      "zero": {
       "pt": "media(0, 4) não deu 2.",
       "en": "media(0, 4) did not give 2."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Quanto dá media(3, 4) com u32?",
       "en": "What is media(3, 4) with u32?"
      },
      "opcoes": [
       {
        "pt": "3.5",
        "en": "3.5"
       },
       {
        "pt": "3",
        "en": "3",
        "certa": true
       },
       {
        "pt": "4",
        "en": "4"
       }
      ],
      "explicacao": {
       "pt": "7 / 2 entre inteiros dá 3: a parte decimal é descartada, não arredondada. Para 3.5, os valores precisariam ser f64.",
       "en": "7 / 2 between integers is 3: the decimal part is dropped, not rounded. For 3.5, the values would need to be f64."
      }
     },
     "codigo": {
      "inicial": "fn media(a: u32, b: u32) -> u32 {\n    todo!()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(media(10, 20), 15, \"HERMIT_FALHA:media\");\n    assert_eq!(media(7, 7), 7, \"HERMIT_FALHA:iguais\");\n    assert_eq!(media(0, 4), 2, \"HERMIT_FALHA:zero\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn media(a: u32, b: u32) -> u32 {\n    (a + b) / 2 // divisão de inteiros: a parte decimal é descartada\n}\n"
     }
    }
   ]
  },
  {
   "id": "ownership",
   "numero": 4,
   "ato": 2,
   "nome": {
    "pt": "Ownership",
    "en": "Ownership"
   },
   "tema": {
    "pt": "Propriedade: cada valor tem um dono",
    "en": "Ownership: every value has one owner"
   },
   "cena": "ownership",
   "missoes": [
    {
     "id": "ownership-dono",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Quem é o dono?",
      "en": "Who is the owner?"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Começa aqui o coração de Rust. Números simples, como 7, são copiados quando você faz let b = a: os dois continuam valendo. Isso acontece com tipos simples que não são donos de nenhum recurso, como números e bool: eles implementam Copy.",
        "en": "Rust's core idea starts here. Simple numbers like 7 are copied when you write let b = a: both stay valid. This happens with simple types that own no resource, such as numbers and bool: they implement Copy."
       },
       "codigo": "fn main() {\n    let a = 7;\n    let b = a;\n    println!(\"a = {a}, b = {b}\");\n}",
       "saida": "a = 7, b = 7"
      },
      {
       "texto": {
        "pt": "Uma String guarda texto numa memória que ela possui. Em vez de copiar essa memória, let nova_dona = peca TRANSFERE a posse (move). A partir daí, só nova_dona pode usar a peça: cada valor tem exatamente um dono.",
        "en": "A String keeps text in memory it owns. Instead of copying that memory, let nova_dona = peca TRANSFERS ownership (a move). From then on, only nova_dona can use the part: every value has exactly one owner."
       },
       "palpite": {
        "erradas": [
         "Agora a peça é de nova_dona: peca",
         "Agora a peça é de nova_dona:"
        ],
        "porque": {
         "pt": "O texto mudou de dona, mas continua o mesmo: nova_dona guarda ENG-7.",
         "en": "The text changed owners but is still the same: nova_dona holds ENG-7."
        }
       },
       "codigo": "fn main() {\n    let peca = String::from(\"ENG-7\");\n    let nova_dona = peca;\n    println!(\"Agora a peça é de nova_dona: {nova_dona}\");\n}",
       "saida": "Agora a peça é de nova_dona: ENG-7"
      },
      {
       "texto": {
        "pt": "Quando o dono sai de escopo, no fim do bloco, o valor é descartado e a memória é liberada sozinha. Não existe coleta de lixo nem free manual: a posse diz quando limpar.",
        "en": "When the owner goes out of scope, at the end of its block, the value is dropped and its memory is freed automatically. No garbage collector, no manual free: ownership says when to clean up."
       },
       "codigo": "fn main() {\n    {\n        let etiqueta = String::from(\"LOTE-3\");\n        println!(\"Usando {etiqueta}\");\n    }\n    println!(\"A etiqueta foi descartada ao fim do bloco.\");\n}",
       "saida": "Usando LOTE-3\nA etiqueta foi descartada ao fim do bloco."
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Este programa compila?",
       "en": "Does this program compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim, mostra ROT-2: as duas variáveis apontam para o mesmo texto.",
        "en": "Yes, it shows ROT-2: both variables point to the very same text."
       },
       {
        "pt": "Não: peca foi movida para outra e não pode mais ser usada.",
        "en": "No: peca was moved into outra and can no longer be used.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Depois do move, peca deixa de valer. O compilador mostra onde o valor foi movido e onde você tentou usá-lo de novo.",
       "en": "After the move, peca is no longer valid. The compiler shows where the value moved and where you tried to use it again."
      },
      "codigo": "fn main() {\n    let peca = String::from(\"ROT-2\");\n    let outra = peca;\n    println!(\"{peca}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: borrow of moved value: `peca`\n --> src/main.rs:4:16\n  |\n2 |     let peca = String::from(\"ROT-2\");\n  |         ---- move occurs because `peca` has type `String`, which does not implement the `Copy` trait\n3 |     let outra = peca;\n  |                 ---- value moved here\n4 |     println!(\"{peca}\");\n  |                ^^^^ value borrowed here after move\n  |\nhelp: consider cloning the value if the performance cost is acceptable\n  |\n3 |     let outra = peca.clone();\n  |                     ++++++++\n\nwarning: unused variable: `outra`\n --> src/main.rs:3:9\n  |\n3 |     let outra = peca;\n  |         ^^^^^ help: if this is intentional, prefix it with an underscore: `_outra`\n  |\n  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default\n\nerror: aborting due to 1 previous error; 1 warning emitted\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     }
    },
    {
     "id": "ownership-funcoes",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Posse entra e sai de funções",
      "en": "Ownership in and out of functions"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Passar uma String para uma função também é um movimento: a função vira a dona da peça. Depois da chamada, quem chamou não pode mais usar aquela variável.",
        "en": "Passing a String to a function is also a move: the function becomes the owner. After the call, the caller can no longer use that variable."
       },
       "codigo": "fn instalar(peca: String) {\n    println!(\"instalada: {peca}\");\n}\n\nfn main() {\n    let engrenagem = String::from(\"engrenagem A\");\n    instalar(engrenagem);\n    println!(\"a função cuidou da peça\");\n}",
       "saida": "instalada: engrenagem A\na função cuidou da peça"
      },
      {
       "texto": {
        "pt": "Para ter a peça de volta, a função devolve o valor. Quem chama guarda o retorno numa variável, que pode até ter o mesmo nome.",
        "en": "To get the part back, the function returns the value. The caller stores the result in a variable, which can even have the same name."
       },
       "palpite": {
        "erradas": [
         "engrenagem A",
         "engrenagem A engrenagem A (polida)"
        ],
        "porque": {
         "pt": "polir recebe a peça, acrescenta \" (polida)\" e devolve. A variável nova guarda o que voltou.",
         "en": "polir takes the part, adds \" (polida)\" and gives it back. The new variable holds what came back."
        }
       },
       "codigo": "fn polir(peca: String) -> String {\n    let mut p = peca;\n    p.push_str(\" (polida)\");\n    p\n}\n\nfn main() {\n    let engrenagem = String::from(\"engrenagem A\");\n    let engrenagem = polir(engrenagem);\n    println!(\"{engrenagem}\");\n}",
       "saida": "engrenagem A (polida)"
      },
      {
       "texto": {
        "pt": "Números, bool e char são pequenos e copiáveis (Copy). Passar um deles para uma função faz uma cópia, e o original continua valendo.",
        "en": "Numbers, bool and char are small and copyable (Copy). Passing one to a function makes a copy, and the original stays valid."
       },
       "codigo": "fn dobrar(n: i32) -> i32 {\n    n * 2\n}\n\nfn main() {\n    let carga = 21;\n    let dobro = dobrar(carga);\n    println!(\"carga {carga}, dobro {dobro}\");\n}",
       "saida": "carga 21, dobro 42"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que acontece com este programa?",
       "en": "What happens with this program?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Escreve \"guardada: LOTE-9\" e depois \"LOTE-9\".",
        "en": "It prints \"guardada: LOTE-9\" and then \"LOTE-9\"."
       },
       {
        "pt": "Erro de compilação: etiqueta foi movida para guardar e não pode mais ser usada.",
        "en": "Compile error: etiqueta was moved into guardar and cannot be used anymore.",
        "certa": true
       },
       {
        "pt": "Escreve só \"LOTE-9\".",
        "en": "It prints only \"LOTE-9\"."
       }
      ],
      "explicacao": {
       "pt": "guardar recebeu a posse da String. A última linha tenta usar algo que já mudou de dono, e o compilador avisa: \"borrow of moved value\".",
       "en": "guardar took ownership of the String. The last line tries to use something that already changed owner, and the compiler says: \"borrow of moved value\"."
      },
      "codigo": "fn guardar(etiqueta: String) {\n    println!(\"guardada: {etiqueta}\");\n}\n\nfn main() {\n    let etiqueta = String::from(\"LOTE-9\");\n    guardar(etiqueta);\n    println!(\"{etiqueta}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: borrow of moved value: `etiqueta`\n --> src/main.rs:8:16\n  |\n6 |     let etiqueta = String::from(\"LOTE-9\");\n  |         -------- move occurs because `etiqueta` has type `String`, which does not implement the `Copy` trait\n7 |     guardar(etiqueta);\n  |             -------- value moved here\n8 |     println!(\"{etiqueta}\");\n  |                ^^^^^^^^ value borrowed here after move\n  |\nnote: consider changing this parameter type in function `guardar` to borrow instead if owning the value isn't necessary\n --> src/main.rs:1:22\n  |\n1 | fn guardar(etiqueta: String) {\n  |    -------           ^^^^^^ this parameter takes ownership of the value\n  |    |\n  |    in this function\nhelp: consider cloning the value if the performance cost is acceptable\n  |\n7 |     guardar(etiqueta.clone());\n  |                     ++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     }
    },
    {
     "id": "ownership-treino",
     "tipo": "guiado",
     "personagem": "torque",
     "titulo": {
      "pt": "Treino: quem é o dono?",
      "en": "Practice: who is the owner?"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Antes de consertar máquinas, vamos treinar posse com exercícios curtos. Eles conferem na hora, sem enviar nada para o Playground.",
       "en": "Before fixing machines, let us practice ownership with short exercises. They check instantly, without sending anything to the Playground."
      },
      {
       "pt": "Errar aqui não tira pontos. Se travar, depois de duas tentativas aparece a resposta.",
       "en": "Mistakes here cost no points. If you get stuck, the answer shows up after two tries."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o programa escrever \"válvula e válvula\", usando as duas variáveis.",
        "en": "Fill in so the program prints \"válvula e válvula\", using both variables."
       },
       "lacunas": [
        {
         "opcoes": [
          "a.clone()",
          "a"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Com let b = a, a String mudaria de dono e a deixaria de valer. clone() faz uma cópia independente, e as duas variáveis continuam donas do próprio texto.",
        "en": "With let b = a, the String would change owner and a would stop being valid. clone() makes an independent copy, and both variables keep owning their own text."
       },
       "codigo": "fn main() {\n    let a = String::from(\"válvula\");\n    let b = __0__;\n    println!(\"{a} e {b}\");\n}",
       "saida": "válvula e válvula"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para a função devolver a peça com \"-OK\" no fim.",
        "en": "Fill in so the function returns the part with \"-OK\" at the end."
       },
       "lacunas": [
        {
         "opcoes": [
          "String",
          "()",
          "i32"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "p",
          "p;"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "A função promete devolver String e termina com p, sem ponto e vírgula: esse é o valor devolvido. Com p; a última linha vira uma instrução e a função devolveria nada.",
        "en": "The function promises to return String and ends with p, without a semicolon: that is the returned value. With p; the last line becomes a statement and the function would return nothing."
       },
       "codigo": "fn etiquetar(peca: String) -> __0__ {\n    let mut p = peca;\n    p.push_str(\"-OK\");\n    __1__\n}\n\nfn main() {\n    let peca = String::from(\"P7\");\n    let peca = etiquetar(peca);\n    println!(\"{peca}\");\n}",
       "saida": "P7-OK"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha as linhas em ordem para o motor ir à revisão e voltar.",
        "en": "Put the lines in order so the motor goes to service and comes back."
       },
       "explicacao": {
        "pt": "Primeiro a peça precisa existir, depois vai para revisar, que devolve a posse, e só então dá para mostrar a peça revisada.",
        "en": "First the part must exist, then it goes to revisar, which gives ownership back, and only then can you show the serviced part."
       },
       "prefixo": "fn revisar(peca: String) -> String {\n    println!(\"recebida: {peca}\");\n    let mut p = peca;\n    p.push_str(\" (revisado)\");\n    p\n}\n\nfn main() {",
       "linhas": [
        "    let motor = String::from(\"motor\");",
        "    let motor = revisar(motor);",
        "    println!(\"devolvida: {motor}\");"
       ],
       "ordem": [
        2,
        1,
        0
       ],
       "sufixo": "}",
       "saida": "recebida: motor\ndevolvida: motor (revisado)"
      }
     ]
    },
    {
     "id": "ownership-mover",
     "tipo": "reparo",
     "personagem": "hermit",
     "titulo": {
      "pt": "Uma peça, um responsável",
      "en": "One part, one owner"
     },
     "falhaInicial": "compilacao",
     "xp": 60,
     "briefing": [
      {
       "pt": "O robô de montagem recebe a engrenagem ENG-7 e a instala na esteira.",
       "en": "The assembly robot receives gear ENG-7 and installs it on the conveyor."
      },
      {
       "pt": "Depois disso, o console antigo tenta escrever no registro o código da mesma engrenagem.",
       "en": "After that, the old console tries to write the same gear's code into the log."
      },
      {
       "pt": "Se a peça mudou de responsável, o console antigo ainda deveria poder usá-la? Vamos descobrir.",
       "en": "If the part changed owners, should the old console still be able to use it? Let's find out."
      }
     ],
     "objetivo": {
      "pt": "A função reparo deve devolver o relatório da instalação e o registro da peça, sem usar a engrenagem depois que ela mudou de dono.",
      "en": "reparo must return the installation report and the part log, without using the gear after it changed owners."
     },
     "estado": {
      "antes": {
       "pt": "Engrenagem ENG-7: com o robô A. Esteira parada. Registro vazio.",
       "en": "Gear ENG-7: held by robot A. Conveyor stopped. Log empty."
      },
      "depois": {
       "pt": "Engrenagem ENG-7: instalada pelo robô B. Esteira em movimento. Registro: ENG-7.",
       "en": "Gear ENG-7: installed by robot B. Conveyor running. Log: ENG-7."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Depois de instalar(engrenagem), o que acontece na linha que lê engrenagem.codigo?",
       "en": "After instalar(engrenagem), what happens on the line that reads engrenagem.codigo?"
      },
      "opcoes": [
       {
        "pt": "Funciona: a função só olhou a peça, e a variável continua valendo até o fim do main, como sempre.",
        "en": "It works: the function only looked at the part, and the variable stays valid until the end of main, as always."
       },
       {
        "pt": "Erro: a engrenagem foi movida para instalar, e a variável antiga não pode mais ser usada.",
        "en": "Error: the gear was moved into instalar, and the old variable can no longer be used.",
        "certa": true
       },
       {
        "pt": "Compila, mas o código lido sai vazio.",
        "en": "It compiles, but the code it reads comes out empty."
       }
      ],
      "explicacao": {
       "pt": "Peca não é Copy. Passá-la por valor transfere a posse (move) para o parâmetro de instalar. Depois do move, a variável engrenagem não vale mais, e o compilador recusa o uso.",
       "en": "Peca is not Copy. Passing it by value transfers ownership (a move) into instalar's parameter. After the move, engrenagem is no longer valid, and the compiler refuses the use."
      },
      "codigo": "struct Peca {\n    codigo: String,\n}\n\nfn instalar(peca: Peca) -> String {\n    format!(\"instalada: {}\", peca.codigo)\n}\n\nfn reparo() -> (String, String) {\n    let engrenagem = Peca { codigo: String::from(\"ENG-7\") };\n    let relatorio = instalar(engrenagem);\n    let registro = format!(\"registro: {}\", engrenagem.codigo);\n    (relatorio, registro)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: borrow of moved value: `engrenagem`\n  --> src/main.rs:12:44\n   |\n10 |     let engrenagem = Peca { codigo: String::from(\"ENG-7\") };\n   |         ---------- move occurs because `engrenagem` has type `Peca`, which does not implement the `Copy` trait\n11 |     let relatorio = instalar(engrenagem);\n   |                              ---------- value moved here\n12 |     let registro = format!(\"registro: {}\", engrenagem.codigo);\n   |                                            ^^^^^^^^^^^^^^^^^ value borrowed here after move\n   |\nnote: consider changing this parameter type in function `instalar` to borrow instead if owning the value isn't necessary\n  --> src/main.rs:5:19\n   |\n 5 | fn instalar(peca: Peca) -> String {\n   |    --------       ^^^^ this parameter takes ownership of the value\n   |    |\n   |    in this function\nnote: if `Peca` implemented `Clone`, you could clone the value\n  --> src/main.rs:1:1\n   |\n 1 | struct Peca {\n   | ^^^^^^^^^^^ consider implementing `Clone` for this type\n...\n11 |     let relatorio = instalar(engrenagem);\n   |                              ---------- you could clone this value\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "pistas": [
      {
       "pt": "O registro precisa ser escrito sem tocar em uma peça que já foi entregue.",
       "en": "The log must be written without touching a part that was already handed over."
      },
      {
       "pt": "Depois de um move, só o novo dono pode usar o valor. Antes do move, o dono original pode usá-lo à vontade.",
       "en": "After a move, only the new owner can use the value. Before the move, the original owner can use it freely."
      },
      {
       "pt": "E se o registro fosse escrito antes da instalação? Compare as linhas 11 e 12.",
       "en": "What if the log were written before installing? Compare lines 11 and 12."
      }
     ],
     "solucaoComentario": {
      "pt": "Trocar a ordem resolve: usamos a peça enquanto ainda somos donos e só depois a entregamos. Também seria correto fazer instalar receber &Peca (um empréstimo), ou derivar Clone e entregar uma cópia, com o custo de duplicar a peça.",
      "en": "Swapping the order fixes it: we use the part while we still own it and only then hand it over. Making instalar take &Peca (a borrow) would also be correct, or deriving Clone and handing over a copy, at the cost of duplicating the part."
     },
     "falhas": {
      "relatorio": {
       "pt": "Compilou, mas o relatório da instalação não confere.",
       "en": "It compiled, but the installation report does not match."
      },
      "registro": {
       "pt": "Compilou, mas o registro da peça não confere.",
       "en": "It compiled, but the part log does not match."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "E com um número? Este código compila?",
       "en": "What about a number? Does this code compile?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Não: lote foi movido para registrar, como acontece com toda variável passada.",
        "en": "No: lote was moved into registrar, as happens with every variable you pass."
       },
       {
        "pt": "Sim: u32 é Copy, então registrar recebe uma cópia e lote continua válido.",
        "en": "Yes: u32 is Copy, so registrar gets a copy and lote stays valid.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Tipos simples que não são donos de nenhum recurso, como números e bool, são Copy: passar por valor copia os bits, e o original continua usável. Peca tem uma String dentro, que é dona de memória, por isso move.",
       "en": "Simple types that own no resource, such as numbers and bool, are Copy: passing by value copies the bits and the original stays usable. Peca holds a String, which owns memory, so it moves."
      },
      "codigo": "fn registrar(lote: u32) -> u32 {\n    lote\n}\n\nfn main() {\n    let lote: u32 = 7;\n    let copia = registrar(lote);\n    println!(\"{lote} {copia}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "7 7"
      }
     },
     "codigo": {
      "inicial": "struct Peca {\n    codigo: String,\n}\n\nfn instalar(peca: Peca) -> String {\n    format!(\"instalada: {}\", peca.codigo)\n}\n\nfn reparo() -> (String, String) {\n    let engrenagem = Peca { codigo: String::from(\"ENG-7\") };\n    let relatorio = instalar(engrenagem);\n    let registro = format!(\"registro: {}\", engrenagem.codigo);\n    (relatorio, registro)\n}\n",
      "oculto": "\nfn main() {\n    let (relatorio, registro) = reparo();\n    assert_eq!(relatorio, \"instalada: ENG-7\", \"HERMIT_FALHA:relatorio\");\n    assert_eq!(registro, \"registro: ENG-7\", \"HERMIT_FALHA:registro\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "struct Peca {\n    codigo: String,\n}\n\nfn instalar(peca: Peca) -> String {\n    format!(\"instalada: {}\", peca.codigo)\n}\n\nfn reparo() -> (String, String) {\n    let engrenagem = Peca { codigo: String::from(\"ENG-7\") };\n    // o registro lê a peça enquanto ela ainda é nossa\n    let registro = format!(\"registro: {}\", engrenagem.codigo);\n    // só então a posse vai para instalar\n    let relatorio = instalar(engrenagem);\n    (relatorio, registro)\n}\n"
     }
    },
    {
     "id": "ownership-copiar",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Cópia ou movimento?",
      "en": "Copy or move?"
     },
     "falhaInicial": "compilacao",
     "xp": 60,
     "briefing": [
      {
       "pt": "A calibragem lê duas vezes o mesmo sensor de potência e também duplica a carga da bateria.",
       "en": "Calibration reads the same power sensor twice and also duplicates the battery charge."
      },
      {
       "pt": "Torque montou a rotina, mas ela trava na segunda leitura do sensor.",
       "en": "Torque built the routine, but it stalls on the second sensor reading."
      },
      {
       "pt": "Uma leitura é só um par de números. Faz sentido ela ser movida, ou poderia ser copiada como um número?",
       "en": "A reading is just a pair of numbers. Does it make sense for it to move, or could it be copied like a number?"
      }
     ],
     "objetivo": {
      "pt": "Faça calibrar compilar e devolver energia 80 e potência total 72, mantendo as duas leituras do sensor.",
      "en": "Make calibrar compile and return energy 80 and total power 72, keeping both sensor readings."
     },
     "estado": {
      "antes": {
       "pt": "Bateria: 40. Sensor: 12 V, 3 A. Calibragem travada na segunda leitura.",
       "en": "Battery: 40. Sensor: 12 V, 3 A. Calibration stalled on the second reading."
      },
      "depois": {
       "pt": "Bateria: 80. Sensor lido duas vezes: 72 W no total. Calibragem concluída.",
       "en": "Battery: 80. Sensor read twice: 72 W total. Calibration complete."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Qual linha o compilador vai recusar?",
       "en": "Which line will the compiler refuse?"
      },
      "opcoes": [
       {
        "pt": "let reserva = carga; (a carga foi movida)",
        "en": "let reserva = carga; (the charge was moved)"
       },
       {
        "pt": "let segunda = potencia(sensor); (o sensor já foi movido na primeira leitura)",
        "en": "let segunda = potencia(sensor); (the sensor was already moved by the first reading)",
        "certa": true
       },
       {
        "pt": "As duas.",
        "en": "Both."
       }
      ],
      "explicacao": {
       "pt": "carga é u32, que é Copy: reserva recebe uma cópia. Leitura é uma struct sem Copy, então a primeira chamada de potencia move o sensor e a segunda não pode mais usá-lo.",
       "en": "carga is u32, which is Copy: reserva gets a copy. Leitura is a struct without Copy, so the first potencia call moves the sensor and the second can no longer use it."
      },
      "codigo": "struct Leitura {\n    tensao: u32,\n    corrente: u32,\n}\n\nfn potencia(leitura: Leitura) -> u32 {\n    leitura.tensao * leitura.corrente\n}\n\nfn calibrar() -> (u32, u32) {\n    let carga: u32 = 40;\n    let reserva = carga;\n    let sensor = Leitura { tensao: 12, corrente: 3 };\n    let primeira = potencia(sensor);\n    let segunda = potencia(sensor);\n    (carga + reserva, primeira + segunda)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: use of moved value: `sensor`\n  --> src/main.rs:15:28\n   |\n13 |     let sensor = Leitura { tensao: 12, corrente: 3 };\n   |         ------ move occurs because `sensor` has type `Leitura`, which does not implement the `Copy` trait\n14 |     let primeira = potencia(sensor);\n   |                             ------ value moved here\n15 |     let segunda = potencia(sensor);\n   |                            ^^^^^^ value used here after move\n   |\nnote: consider changing this parameter type in function `potencia` to borrow instead if owning the value isn't necessary\n  --> src/main.rs:6:22\n   |\n 6 | fn potencia(leitura: Leitura) -> u32 {\n   |    --------          ^^^^^^^ this parameter takes ownership of the value\n   |    |\n   |    in this function\nnote: if `Leitura` implemented `Clone`, you could clone the value\n  --> src/main.rs:1:1\n   |\n 1 | struct Leitura {\n   | ^^^^^^^^^^^^^^ consider implementing `Clone` for this type\n...\n14 |     let primeira = potencia(sensor);\n   |                             ------ you could clone this value\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "pistas": [
      {
       "pt": "As duas chamadas de potencia(sensor) precisam continuar no código.",
       "en": "Both potencia(sensor) calls must stay in the code."
      },
      {
       "pt": "Uma struct só com campos Copy pode virar Copy também, se você pedir com #[derive(...)].",
       "en": "A struct with only Copy fields can become Copy too, if you ask for it with #[derive(...)]."
      },
      {
       "pt": "Acima de struct Leitura, Copy precisa vir acompanhado de Clone.",
       "en": "Above struct Leitura, Copy must come together with Clone."
      }
     ],
     "solucaoComentario": {
      "pt": "Com #[derive(Clone, Copy)], passar a leitura copia os dois números, como acontece com u32. Isso só é possível porque todos os campos são Copy: uma Peca com String não poderia. Fazer potencia receber &Leitura também seria correto.",
      "en": "With #[derive(Clone, Copy)], passing the reading copies both numbers, just like u32. That only works because every field is Copy: a Peca with a String could not. Making potencia take &Leitura would also be correct."
     },
     "falhas": {
      "energia": {
       "pt": "Compilou, mas a energia da bateria não é 80.",
       "en": "It compiled, but the battery energy is not 80."
      },
      "potencia": {
       "pt": "Compilou, mas a potência total não é 72. As duas leituras continuam lá?",
       "en": "It compiled, but total power is not 72. Are both readings still there?"
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Daria para colocar #[derive(Clone, Copy)] nesta struct?",
       "en": "Could #[derive(Clone, Copy)] go on this struct?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: qualquer struct pode ser Copy, basta escrever o derive em cima dela e o Rust copia os campos.",
        "en": "Yes: any struct can be Copy, just write the derive above it and Rust will copy all of the fields."
       },
       {
        "pt": "Não: String é dona de memória e não é Copy, então Etiqueta também não pode ser. Clone, sim.",
        "en": "No: String owns memory and is not Copy, so Etiqueta cannot be either. Clone, yes.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Copy é uma cópia barata de bits. Um tipo que é dono de memória, como String ou Vec, precisa de Clone, que é explícito e pode custar caro.",
       "en": "Copy is a cheap bit copy. A type that owns memory, like String or Vec, needs Clone, which is explicit and may be expensive."
      },
      "codigo": "#[derive(Clone, Copy)]\nstruct Etiqueta {\n    nome: String,\n    lote: u32,\n}\n\nfn main() {\n    let e = Etiqueta { nome: String::from(\"A\"), lote: 1 };\n    println!(\"{} {}\", e.nome, e.lote);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0204]: the trait `Copy` cannot be implemented for this type\n --> src/main.rs:2:8\n  |\n1 | #[derive(Clone, Copy)]\n  |                 ---- in this derive macro expansion\n2 | struct Etiqueta {\n  |        ^^^^^^^^\n3 |     nome: String,\n  |     ------------ this field does not implement `Copy`\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0204`."
      }
     },
     "codigo": {
      "inicial": "struct Leitura {\n    tensao: u32,\n    corrente: u32,\n}\n\nfn potencia(leitura: Leitura) -> u32 {\n    leitura.tensao * leitura.corrente\n}\n\nfn calibrar() -> (u32, u32) {\n    let carga: u32 = 40;\n    let reserva = carga;\n    let sensor = Leitura { tensao: 12, corrente: 3 };\n    let primeira = potencia(sensor);\n    let segunda = potencia(sensor);\n    (carga + reserva, primeira + segunda)\n}\n",
      "oculto": "\nfn main() {\n    let (energia, potencia_total) = calibrar();\n    assert_eq!(energia, 80, \"HERMIT_FALHA:energia\");\n    assert_eq!(potencia_total, 72, \"HERMIT_FALHA:potencia\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "#[derive(Clone, Copy)] // Leitura agora é copiada, como um número\nstruct Leitura {\n    tensao: u32,\n    corrente: u32,\n}\n\nfn potencia(leitura: Leitura) -> u32 {\n    leitura.tensao * leitura.corrente\n}\n\nfn calibrar() -> (u32, u32) {\n    let carga: u32 = 40;\n    let reserva = carga;\n    let sensor = Leitura { tensao: 12, corrente: 3 };\n    let primeira = potencia(sensor);\n    let segunda = potencia(sensor);\n    (carga + reserva, primeira + segunda)\n}\n"
     }
    },
    {
     "id": "ownership-clone",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Clone consciente",
      "en": "Conscious clone"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O almoxarifado precisa de duas etiquetas iguais, LOTE-3: uma fica na caixa, outra vai para o registro.",
       "en": "The storeroom needs two identical labels, LOTE-3: one stays on the box, the other goes to the log."
      },
      {
       "pt": "Só que let copia = original não faz uma cópia de String. O que ele faz?",
       "en": "But let copia = original does not copy a String. What does it do?"
      }
     ],
     "objetivo": {
      "pt": "duplicar deve devolver duas Strings independentes com LOTE-3.",
      "en": "duplicar must return two independent Strings with LOTE-3."
     },
     "estado": {
      "antes": {
       "pt": "Etiquetadora: uma etiqueta só, disputada por duas caixas.",
       "en": "Labeler: a single label, disputed by two boxes."
      },
      "depois": {
       "pt": "Etiquetadora: duas etiquetas LOTE-3, uma para cada destino.",
       "en": "Labeler: two LOTE-3 labels, one for each destination."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre (original, copia)?",
       "en": "What does the compiler say about (original, copia)?"
      },
      "opcoes": [
       {
        "pt": "Nada: devolve as duas etiquetas, porque atribuir a outra variável faz uma cópia.",
        "en": "Nothing: it returns both labels, because assigning to another variable makes a copy."
       },
       {
        "pt": "Erro: original foi movida para copia e não pode ser usada de novo.",
        "en": "Error: original moved into copia and cannot be used again.",
        "certa": true
       },
       {
        "pt": "Erro: falta mut.",
        "en": "Error: mut is missing."
       }
      ],
      "explicacao": {
       "pt": "let copia = original move a String. O diagnóstico sugere clonar o valor, se o custo de duplicar for aceitável.",
       "en": "let copia = original moves the String. The diagnostic suggests cloning the value, if the cost of duplicating is acceptable."
      },
      "codigo": "fn duplicar() -> (String, String) {\n    let original = String::from(\"LOTE-3\");\n    let copia = original;\n    (original, copia)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: use of moved value: `original`\n --> src/main.rs:4:6\n  |\n2 |     let original = String::from(\"LOTE-3\");\n  |         -------- move occurs because `original` has type `String`, which does not implement the `Copy` trait\n3 |     let copia = original;\n  |                 -------- value moved here\n4 |     (original, copia)\n  |      ^^^^^^^^ value used here after move\n  |\nhelp: consider cloning the value if the performance cost is acceptable\n  |\n3 |     let copia = original.clone();\n  |                         ++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "pistas": [
      {
       "pt": "Você precisa de duas Strings de verdade, cada uma com seu dono.",
       "en": "You need two real Strings, each with its own owner."
      },
      {
       "pt": ".clone() cria uma cópia completa e independente do valor.",
       "en": ".clone() makes a full, independent copy of the value."
      },
      {
       "pt": "Na linha 3, use original.clone().",
       "en": "On line 3, use original.clone()."
      }
     ],
     "solucaoComentario": {
      "pt": "clone duplica a memória do texto: agora há duas Strings e dois donos. É explícito de propósito, porque copiar dados grandes custa tempo e memória.",
      "en": "clone duplicates the text's memory: now there are two Strings and two owners. It is explicit on purpose, because copying large data costs time and memory."
     },
     "falhas": {
      "original": {
       "pt": "A etiqueta original não confere.",
       "en": "The original label does not match."
      },
      "copia": {
       "pt": "A cópia não confere.",
       "en": "The copy does not match."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Depois do clone, mudamos o original. O que aparece?",
       "en": "After the clone, we change the original. What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "LOTE-3-A LOTE-3-A",
        "en": "LOTE-3-A LOTE-3-A"
       },
       {
        "pt": "LOTE-3-A LOTE-3",
        "en": "LOTE-3-A LOTE-3",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O clone é independente: mudar um não muda o outro.",
       "en": "The clone is independent: changing one does not change the other."
      },
      "codigo": "fn main() {\n    let mut original = String::from(\"LOTE-3\");\n    let copia = original.clone();\n    original.push_str(\"-A\");\n    println!(\"{original} {copia}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "LOTE-3-A LOTE-3"
      }
     },
     "codigo": {
      "inicial": "fn duplicar() -> (String, String) {\n    let original = String::from(\"LOTE-3\");\n    let copia = original;\n    (original, copia)\n}\n",
      "oculto": "\nfn main() {\n    let (original, copia) = duplicar();\n    assert_eq!(original, \"LOTE-3\", \"HERMIT_FALHA:original\");\n    assert_eq!(copia, \"LOTE-3\", \"HERMIT_FALHA:copia\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn duplicar() -> (String, String) {\n    let original = String::from(\"LOTE-3\");\n    let copia = original.clone(); // uma segunda String, independente\n    (original, copia)\n}\n"
     }
    },
    {
     "id": "ownership-desafio",
     "tipo": "desafio",
     "personagem": "hermit",
     "titulo": {
      "pt": "Desafio: etiquetar e devolver",
      "en": "Challenge: label and give back"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "As caixas do setor precisam de etiqueta antes de sair. Quem etiqueta recebe as caixas, mas tem que devolvê-las prontas.",
       "en": "The sector boxes need a label before leaving. Whoever labels them receives the boxes, but must hand them back ready."
      },
      {
       "pt": "Aqui você junta tudo do setor: a função toma posse, muda o que é dela e passa a posse de volta.",
       "en": "Here you put the whole sector together: the function takes ownership, changes what it owns and passes ownership back."
      }
     ],
     "objetivo": {
      "pt": "etiquetar deve devolver as caixas com \"-OK\" no fim de cada nome e a quantidade de caixas.",
      "en": "etiquetar must return the boxes with \"-OK\" at the end of each name and how many boxes there are."
     },
     "estado": {
      "antes": {
       "pt": "Expedição: caixas sem etiqueta, contagem zerada.",
       "en": "Shipping: unlabeled boxes, count at zero."
      },
      "depois": {
       "pt": "Expedição: A1-OK, B2-OK e C3-OK prontas, 3 caixas.",
       "en": "Shipping: A1-OK, B2-OK and C3-OK ready, 3 boxes."
      }
     },
     "pistas": [
      {
       "pt": "A função é dona de caixas: pode desmontar o vetor e montar outro.",
       "en": "The function owns caixas: it can take the vector apart and build another one."
      },
      {
       "pt": "Percorra com for mut caixa in caixas, use push_str(\"-OK\") e guarde num vetor novo.",
       "en": "Loop with for mut caixa in caixas, use push_str(\"-OK\") and keep them in a new vector."
      },
      {
       "pt": "No fim, devolva a tupla (prontas, prontas.len()). Guarde o tamanho antes de devolver o vetor.",
       "en": "At the end, return the tuple (prontas, prontas.len()). Store the length before returning the vector."
      }
     ],
     "solucaoComentario": {
      "pt": "Devolver valores é a forma mais simples de \"emprestar\" sem referências: a posse vai e volta. No próximo setor, as referências fazem isso sem mover nada.",
      "en": "Returning values is the simplest way to \"lend\" without references: ownership goes and comes back. In the next sector, references do this without moving anything."
     },
     "falhas": {
      "etiquetas": {
       "pt": "As caixas não voltaram com \"-OK\" no nome, na mesma ordem.",
       "en": "The boxes did not come back with \"-OK\" in the name, in the same order."
      },
      "quantidade": {
       "pt": "A quantidade de caixas não confere.",
       "en": "The box count does not match."
      },
      "vazio": {
       "pt": "Sem caixas, a função deve devolver um vetor vazio e 0.",
       "en": "With no boxes, the function must return an empty vector and 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Depois de etiquetar(caixas), o programa tenta usar caixas de novo. O que acontece?",
       "en": "After etiquetar(caixas), the program tries to use caixas again. What happens?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Mostra \"2 2\" e depois a lista, porque a função só leu os itens.",
        "en": "Shows \"2 2\" and then the list, because the function only read the items."
       },
       {
        "pt": "Não compila: caixas foi movida para dentro da função.",
        "en": "It does not compile: caixas was moved into the function.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Quem continua dono é prontas, que recebeu a posse de volta. O nome antigo não vale mais.",
       "en": "The owner now is prontas, which got ownership back. The old name is no longer valid."
      },
      "codigo": "fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {\n    let n = caixas.len();\n    (caixas, n)\n}\n\nfn main() {\n    let caixas = vec![String::from(\"A1\"), String::from(\"B2\")];\n    let (prontas, n) = etiquetar(caixas);\n    println!(\"{} {}\", caixas.len(), n);\n    println!(\"{:?}\", prontas);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: borrow of moved value: `caixas`\n --> src/main.rs:9:23\n  |\n7 |     let caixas = vec![String::from(\"A1\"), String::from(\"B2\")];\n  |         ------ move occurs because `caixas` has type `Vec<String>`, which does not implement the `Copy` trait\n8 |     let (prontas, n) = etiquetar(caixas);\n  |                                  ------ value moved here\n9 |     println!(\"{} {}\", caixas.len(), n);\n  |                       ^^^^^^ value borrowed here after move\n  |\nnote: consider changing this parameter type in function `etiquetar` to borrow instead if owning the value isn't necessary\n --> src/main.rs:1:22\n  |\n1 | fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {\n  |    ---------         ^^^^^^^^^^^ this parameter takes ownership of the value\n  |    |\n  |    in this function\nhelp: consider cloning the value if the performance cost is acceptable\n  |\n8 |     let (prontas, n) = etiquetar(caixas.clone());\n  |                                        ++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "codigo": {
      "inicial": "fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {\n    // Ponha \"-OK\" no fim do nome de cada caixa\n    // e devolva as caixas junto com quantas são.\n    (Vec::new(), 0)\n}\n",
      "oculto": "\nfn main() {\n    let caixas = vec![String::from(\"A1\"), String::from(\"B2\"), String::from(\"C3\")];\n    let (prontas, n) = etiquetar(caixas);\n    assert_eq!(prontas, vec![\"A1-OK\", \"B2-OK\", \"C3-OK\"], \"HERMIT_FALHA:etiquetas\");\n    assert_eq!(n, 3, \"HERMIT_FALHA:quantidade\");\n    let (vazio, zero) = etiquetar(Vec::new());\n    assert!(vazio.is_empty() && zero == 0, \"HERMIT_FALHA:vazio\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn etiquetar(caixas: Vec<String>) -> (Vec<String>, usize) {\n    let mut prontas = Vec::new();\n    for mut caixa in caixas { // cada caixa muda de dono: sai do vetor antigo e entra no novo\n        caixa.push_str(\"-OK\");\n        prontas.push(caixa);\n    }\n    let quantidade = prontas.len();\n    (prontas, quantidade) // devolver é passar a posse de volta para quem chamou\n}\n"
     }
    }
   ]
  },
  {
   "id": "borrowing",
   "numero": 5,
   "ato": 2,
   "nome": {
    "pt": "Borrowing",
    "en": "Borrowing"
   },
   "tema": {
    "pt": "Empréstimos: usar sem tomar posse",
    "en": "Borrowing: using without taking ownership"
   },
   "cena": "borrowing",
   "missoes": [
    {
     "id": "borrowing-ref",
     "tipo": "licao",
     "personagem": "rivet",
     "titulo": {
      "pt": "Emprestar com & e &mut",
      "en": "Borrowing with & and &mut"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Nem sempre faz sentido entregar a posse. Com & você empresta o valor só para leitura: a função olha e devolve, e o dono continua sendo o dono.",
        "en": "Handing over ownership does not always make sense. With & you lend the value for reading only: the function looks and gives it back, and the owner stays the owner."
       },
       "codigo": "fn contar(texto: &String) -> usize {\n    texto.len()\n}\n\nfn main() {\n    let registro = String::from(\"ENG-7\");\n    let tamanho = contar(&registro);\n    println!(\"{registro} tem {tamanho} letras\");\n}",
       "saida": "ENG-7 tem 5 letras"
      },
      {
       "texto": {
        "pt": "Com &mut você empresta para alteração. A variável precisa ter mut, e a chamada também diz &mut, para ficar claro quem pode mudar o quê.",
        "en": "With &mut you lend for changing. The variable needs mut, and the call also says &mut, so it is clear who may change what."
       },
       "palpite": {
        "erradas": [
         "ENG-7",
         "revisado ENG-7"
        ],
        "porque": {
         "pt": "A função recebeu o próprio registro emprestado para alterar, então a mudança continua depois dela.",
         "en": "The function borrowed the record itself to change it, so the change stays after it ends."
        }
       },
       "codigo": "fn acrescentar(texto: &mut String) {\n    texto.push_str(\" revisado\");\n}\n\nfn main() {\n    let mut registro = String::from(\"ENG-7\");\n    acrescentar(&mut registro);\n    println!(\"{registro}\");\n}",
       "saida": "ENG-7 revisado"
      },
      {
       "texto": {
        "pt": "A regra de ouro: a qualquer momento, OU muitos empréstimos de leitura (&), OU um único empréstimo de alteração (&mut). Nunca os dois ao mesmo tempo. E um empréstimo dura só até o último uso.",
        "en": "The golden rule: at any moment, EITHER many read borrows (&), OR a single write borrow (&mut). Never both at once. And a borrow lasts only until its last use."
       }
      },
      {
       "texto": {
        "pt": "Uma fatia (slice) empresta só um pedaço: &lotes[0..2] olha os itens das posições 0 e 1, sem copiar nada.",
        "en": "A slice borrows just a piece: &lotes[0..2] looks at the items at positions 0 and 1, without copying anything."
       },
       "codigo": "fn main() {\n    let lotes = [3, 8, 2, 5];\n    let primeiros = &lotes[0..2];\n    println!(\"{:?}\", primeiros);\n}",
       "saida": "[3, 8]"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Este programa compila?",
       "en": "Does this program compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim, mostra 20: a e b apontam para o mesmo número, e o Rust sempre lê o valor mais novo.",
        "en": "Yes, it shows 20: a and b point to the same number, and Rust always reads the newest value."
       },
       {
        "pt": "Não: a ainda vai ser lido no println enquanto b pega o empréstimo exclusivo.",
        "en": "No: a is still read in the println while b takes the exclusive borrow.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Enquanto o empréstimo de leitura a ainda vai ser usado, não pode existir um &mut. Se o println de a viesse antes do &mut, compilaria.",
       "en": "While the read borrow a is still going to be used, no &mut may exist. If the println of a came before the &mut, it would compile."
      },
      "codigo": "fn main() {\n    let mut nivel = 10;\n    let a = &nivel;\n    let b = &mut nivel;\n    *b = 20;\n    println!(\"{a}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0502]: cannot borrow `nivel` as mutable because it is also borrowed as immutable\n --> src/main.rs:4:13\n  |\n3 |     let a = &nivel;\n  |             ------ immutable borrow occurs here\n4 |     let b = &mut nivel;\n  |             ^^^^^^^^^^ mutable borrow occurs here\n5 |     *b = 20;\n6 |     println!(\"{a}\");\n  |                - immutable borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0502`."
      }
     }
    },
    {
     "id": "borrowing-str",
     "tipo": "licao",
     "personagem": "echo",
     "titulo": {
      "pt": "Texto emprestado: &str",
      "en": "Borrowed text: &str"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "String é a dona de um texto. &str é uma vista emprestada de um texto, sem ser dona. Textos entre aspas, como \"Nacre\", já são &str.",
        "en": "String owns its text. &str is a borrowed view of some text, without owning it. Text in quotes, like \"Nacre\", is already a &str."
       },
       "codigo": "fn main() {\n    let nome: &str = \"Nacre\";\n    let dono: String = String::from(\"estação\");\n    println!(\"{nome} e {dono}\");\n}",
       "saida": "Nacre e estação"
      },
      {
       "texto": {
        "pt": "Uma função que só lê texto deve receber &str. Assim ela aceita uma String emprestada (&aviso) e também texto entre aspas. Quem emprestou continua dono.",
        "en": "A function that only reads text should take &str. That way it accepts a borrowed String (&aviso) and also quoted text. The lender stays the owner."
       },
       "palpite": {
        "erradas": [
         "[alto-falante] turno trocado\n[alto-falante] porta 3 aberta",
         "turno trocado\nporta 3 aberta\no aviso continua aqui: turno trocado"
        ],
        "porque": {
         "pt": "anunciar só leu o aviso. main continua dono dele e pode usá-lo na última linha.",
         "en": "anunciar only read the notice. main still owns it and can use it on the last line."
        }
       },
       "codigo": "fn anunciar(msg: &str) {\n    println!(\"[alto-falante] {msg}\");\n}\n\nfn main() {\n    let aviso = String::from(\"turno trocado\");\n    anunciar(&aviso);\n    anunciar(\"porta 3 aberta\");\n    println!(\"o aviso continua aqui: {aviso}\");\n}",
       "saida": "[alto-falante] turno trocado\n[alto-falante] porta 3 aberta\no aviso continua aqui: turno trocado"
      },
      {
       "texto": {
        "pt": "Fatias de texto funcionam como fatias de lista: &codigo[0..3] pega do começo até antes da posição 3. Em texto sem acento, cada letra ocupa uma posição.",
        "en": "Text slices work like list slices: &codigo[0..3] takes from the start up to before position 3. In text without accents, each letter takes one position."
       },
       "codigo": "fn main() {\n    let codigo = String::from(\"ENG-42\");\n    let setor = &codigo[0..3];\n    let numero = &codigo[4..6];\n    println!(\"setor {setor}, número {numero}\");\n}",
       "saida": "setor ENG, número 42"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que este programa escreve?",
       "en": "What does this program print?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Erro: rotulo foi movido para tamanho.",
        "en": "Error: rotulo was moved into tamanho."
       },
       {
        "pt": "\"CAIXA tem 5 letras\".",
        "en": "\"CAIXA tem 5 letras\".",
        "certa": true
       },
       {
        "pt": "Erro: uma &String não serve onde se espera &str.",
        "en": "Error: a &String does not fit where a &str is expected."
       }
      ],
      "explicacao": {
       "pt": "tamanho só pegou o texto emprestado (&rotulo), então rotulo continua valendo. E o Rust converte &String em &str sozinho.",
       "en": "tamanho only borrowed the text (&rotulo), so rotulo stays valid. And Rust turns &String into &str on its own."
      },
      "codigo": "fn tamanho(t: &str) -> usize {\n    t.len()\n}\n\nfn main() {\n    let rotulo = String::from(\"CAIXA\");\n    let n = tamanho(&rotulo);\n    println!(\"{rotulo} tem {n} letras\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "CAIXA tem 5 letras"
      }
     }
    },
    {
     "id": "borrowing-treino",
     "tipo": "guiado",
     "personagem": "rivet",
     "titulo": {
      "pt": "Treino: emprestar sem perder",
      "en": "Practice: lend without losing"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Rivet aqui. Vamos treinar & e &mut antes dos consoles de verdade.",
       "en": "Rivet here. Let us practice & and &mut before the real consoles."
      },
      {
       "pt": "Cada exercício confere na hora. Leia o código inteiro antes de escolher.",
       "en": "Each exercise checks instantly. Read the whole code before choosing."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para somar as caixas e ainda mostrar a lista no fim.",
        "en": "Fill in to add up the boxes and still show the list at the end."
       },
       "lacunas": [
        {
         "opcoes": [
          "&Vec<i32>",
          "Vec<i32>"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "&caixas",
          "caixas"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "somar só precisa ler, então recebe &Vec<i32> e a chamada empresta com &caixas. Sem o &, a lista mudaria de dono e não daria para mostrá-la depois.",
        "en": "somar only needs to read, so it takes &Vec<i32> and the call lends with &caixas. Without &, the list would change owner and could not be shown afterwards."
       },
       "codigo": "fn somar(lista: __0__) -> i32 {\n    let mut total = 0;\n    for n in lista {\n        total += n;\n    }\n    total\n}\n\nfn main() {\n    let caixas = vec![3, 8, 2];\n    let total = somar(__1__);\n    println!(\"total {total}, lista {caixas:?}\");\n}",
       "saida": "total 13, lista [3, 8, 2]"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para a função conseguir alterar o nível: o programa deve escrever \"nível 15\".",
        "en": "Fill in so the function can change the level: the program should print \"nível 15\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "&mut i32",
          "&i32",
          "i32"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "&mut nivel",
          "&nivel"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Para alterar algo emprestado, o empréstimo é &mut dos dois lados: no tipo do parâmetro e na chamada. O * diz \"o valor para onde a referência aponta\".",
        "en": "To change something borrowed, the loan is &mut on both sides: in the parameter type and in the call. The * means \"the value the reference points to\"."
       },
       "codigo": "fn reabastecer(nivel: __0__) {\n    *nivel += 5;\n}\n\nfn main() {\n    let mut nivel = 10;\n    reabastecer(__1__);\n    println!(\"nível {nivel}\");\n}",
       "saida": "nível 15"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem: primeiro uma leitura, depois uma alteração, sem quebrar a regra de ouro.",
        "en": "Put in order: first a read, then a change, without breaking the golden rule."
       },
       "explicacao": {
        "pt": "O empréstimo de leitura termina na última vez em que é usado. Só depois disso pode começar o empréstimo de alteração, e o dono volta a ler quando o console terminou.",
        "en": "The read loan ends the last time it is used. Only after that can the change loan start, and the owner reads again once the console is done."
       },
       "prefixo": "fn main() {\n    let mut inventario = vec![3, 8, 2];",
       "linhas": [
        "    let leitura = &inventario;",
        "    println!(\"leitura {leitura:?}\");",
        "    let console = &mut inventario;",
        "    console.push(5);",
        "    println!(\"agora {inventario:?}\");"
       ],
       "ordem": [
        0,
        2,
        4,
        1,
        3
       ],
       "sufixo": "}",
       "saida": "leitura [3, 8, 2]\nagora [3, 8, 2, 5]"
      }
     ]
    },
    {
     "id": "borrowing-emprestar",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "Inspeção sem desmontagem",
      "en": "Inspect without dismantling"
     },
     "falhaInicial": "compilacao",
     "xp": 80,
     "briefing": [
      {
       "pt": "O inventário da oficina tem três caixas de peças. Dois consoles precisam ler o inventário: um conta as caixas, outro soma as peças.",
       "en": "The workshop inventory has three boxes of parts. Two consoles need to read it: one counts the boxes, the other adds up the parts."
      },
      {
       "pt": "Depois, um terceiro console repõe uma caixa.",
       "en": "Then a third console restocks one box."
      },
      {
       "pt": "Rivet reclama que, do jeito que está, o primeiro console leva o inventário embora. Dá para inspecionar sem desmontar?",
       "en": "Rivet complains that, as it is, the first console walks away with the inventory. Can we inspect it without dismantling it?"
      }
     ],
     "objetivo": {
      "pt": "A função inspecao deve devolver 3 caixas, 13 peças e o inventário reposto [3, 8, 2, 5], sem transferir a posse do inventário para os consoles de leitura.",
      "en": "inspecao must return 3 boxes, 13 parts and the restocked inventory [3, 8, 2, 5], without transferring ownership of the inventory to the reading consoles."
     },
     "estado": {
      "antes": {
       "pt": "Inventário: [3, 8, 2]. Consoles de leitura: desconectados. Reposição: aguardando.",
       "en": "Inventory: [3, 8, 2]. Reading consoles: disconnected. Restock: waiting."
      },
      "depois": {
       "pt": "Inventário: [3, 8, 2, 5]. Consoles leram 3 caixas e 13 peças. Reposição concluída.",
       "en": "Inventory: [3, 8, 2, 5]. Consoles read 3 boxes and 13 parts. Restock complete."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Depois de contar(inventario), o que acontece na linha que chama somar(inventario)?",
       "en": "After contar(inventario), what happens on the line that calls somar(inventario)?"
      },
      "opcoes": [
       {
        "pt": "Funciona: contar só olhou o inventário para saber o tamanho, e uma leitura nunca muda quem é o dono do Vec.",
        "en": "It works: contar only looked at the inventory to get its size, and reading never changes who owns the Vec."
       },
       {
        "pt": "Erro: contar recebeu o Vec por valor, então o inventário foi movido para lá e não pode mais ser usado.",
        "en": "Error: contar took the Vec by value, so the inventory moved there and can no longer be used.",
        "certa": true
       },
       {
        "pt": "Compila, mas somar recebe um inventário vazio.",
        "en": "It compiles, but somar gets an empty inventory."
       }
      ],
      "explicacao": {
       "pt": "Vec<u32> não é Copy. Passar por valor move a posse para contar, que descarta o inventário ao terminar. O diagnóstico até sugere trocar o parâmetro por uma referência.",
       "en": "Vec<u32> is not Copy. Passing it by value moves ownership into contar, which drops the inventory when done. The diagnostic even suggests changing the parameter to a reference."
      },
      "codigo": "fn contar(itens: Vec<u32>) -> usize {\n    itens.len()\n}\n\nfn somar(itens: Vec<u32>) -> u32 {\n    itens.iter().sum()\n}\n\nfn repor(itens: &mut Vec<u32>) {\n    itens.push(5);\n}\n\nfn inspecao() -> (usize, u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let quantidade = contar(inventario);\n    let total = somar(inventario);\n    repor(&mut inventario);\n    (quantidade, total, inventario)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: use of moved value: `inventario`\n  --> src/main.rs:16:23\n   |\n14 |     let mut inventario = vec![3, 8, 2];\n   |         -------------- move occurs because `inventario` has type `Vec<u32>`, which does not implement the `Copy` trait\n15 |     let quantidade = contar(inventario);\n   |                             ---------- value moved here\n16 |     let total = somar(inventario);\n   |                       ^^^^^^^^^^ value used here after move\n   |\nnote: consider changing this parameter type in function `contar` to borrow instead if owning the value isn't necessary\n  --> src/main.rs:1:18\n   |\n 1 | fn contar(itens: Vec<u32>) -> usize {\n   |    ------        ^^^^^^^^ this parameter takes ownership of the value\n   |    |\n   |    in this function\nhelp: consider cloning the value if the performance cost is acceptable\n   |\n15 |     let quantidade = contar(inventario.clone());\n   |                                       ++++++++\n\nerror[E0382]: borrow of moved value: `inventario`\n  --> src/main.rs:17:11\n   |\n14 |     let mut inventario = vec![3, 8, 2];\n   |         -------------- move occurs because `inventario` has type `Vec<u32>`, which does not implement the `Copy` trait\n15 |     let quantidade = contar(inventario);\n16 |     let total = somar(inventario);\n   |                       ---------- value moved here\n17 |     repor(&mut inventario);\n   |           ^^^^^^^^^^^^^^^ value borrowed here after move\n   |\nnote: consider changing this parameter type in function `somar` to borrow instead if owning the value isn't necessary\n  --> src/main.rs:5:17\n   |\n 5 | fn somar(itens: Vec<u32>) -> u32 {\n   |    -----        ^^^^^^^^ this parameter takes ownership of the value\n   |    |\n   |    in this function\nhelp: consider cloning the value if the performance cost is acceptable\n   |\n16 |     let total = somar(inventario.clone());\n   |                                 ++++++++\n\nerror: aborting due to 2 previous errors\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "pistas": [
      {
       "pt": "As funções contar e somar só precisam olhar o inventário; repor precisa alterá-lo.",
       "en": "The functions contar and somar only need to look at the inventory; repor needs to change it."
      },
      {
       "pt": "&T empresta para leitura sem mover; &mut T empresta para alteração. repor já mostra como fica um empréstimo mutável.",
       "en": "&T borrows for reading without moving; &mut T borrows for changing. repor already shows what a mutable borrow looks like."
      },
      {
       "pt": "Mude os parâmetros de contar e somar para receber uma referência, e passe &inventario nas linhas 15 e 16.",
       "en": "Change the parameters of contar and somar to take a reference, and pass &inventario on lines 15 and 16."
      }
     ],
     "solucaoComentario": {
      "pt": "Os consoles de leitura recebem empréstimos compartilhados e devolvem o inventário ao terminar. Usei &[u32] (uma slice), que aceita qualquer sequência de u32; &Vec<u32> também está correto. Clonar o vetor para cada console funcionaria, mas duplicaria o inventário.",
      "en": "The reading consoles get shared borrows and give the inventory back when done. I used &[u32] (a slice), which accepts any sequence of u32; &Vec<u32> is also correct. Cloning the vector for each console would work, but would duplicate the inventory."
     },
     "falhas": {
      "contagem": {
       "pt": "Compilou, mas a contagem de caixas não é 3.",
       "en": "It compiled, but the box count is not 3."
      },
      "soma": {
       "pt": "Compilou, mas a soma de peças não é 13.",
       "en": "It compiled, but the parts total is not 13."
      },
      "reposicao": {
       "pt": "Compilou, mas o inventário devolvido não foi reposto. A reposição alterou o inventário original ou uma cópia?",
       "en": "It compiled, but the returned inventory was not restocked. Did the restock change the original inventory or a copy?"
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Trocamos a ordem das operações. E agora, compila?",
       "en": "We changed the order of operations. Does it compile now?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Não: primeiro empresta o inventário até o fim do bloco, mesmo sem ser usado de novo.",
        "en": "No: primeiro borrows the inventory until the end of the block, even if it is not used again."
       },
       {
        "pt": "Sim: o empréstimo de primeiro termina no último uso, no println, antes do push.",
        "en": "Yes: primeiro's borrow ends at its last use, the println, before the push.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Um empréstimo não dura necessariamente até o fim do bloco: ele vale até o último uso. Por isso a ordem das operações importa.",
       "en": "A borrow does not necessarily last until the end of the block: it lasts until its last use. That is why the order of operations matters."
      },
      "codigo": "fn main() {\n    let mut inventario = vec![3, 8, 2];\n    let primeiro = &inventario[0];\n    println!(\"primeiro item: {primeiro}\");\n    inventario.push(5);\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "primeiro item: 3"
      }
     },
     "codigo": {
      "inicial": "fn contar(itens: Vec<u32>) -> usize {\n    itens.len()\n}\n\nfn somar(itens: Vec<u32>) -> u32 {\n    itens.iter().sum()\n}\n\nfn repor(itens: &mut Vec<u32>) {\n    itens.push(5);\n}\n\nfn inspecao() -> (usize, u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let quantidade = contar(inventario);\n    let total = somar(inventario);\n    repor(&mut inventario);\n    (quantidade, total, inventario)\n}\n",
      "oculto": "\nfn main() {\n    let (quantidade, total, inventario) = inspecao();\n    assert_eq!(quantidade, 3, \"HERMIT_FALHA:contagem\");\n    assert_eq!(total, 13, \"HERMIT_FALHA:soma\");\n    assert_eq!(inventario, vec![3, 8, 2, 5], \"HERMIT_FALHA:reposicao\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn contar(itens: &[u32]) -> usize { // empresta só para ler\n    itens.len()\n}\n\nfn somar(itens: &[u32]) -> u32 {\n    itens.iter().sum()\n}\n\nfn repor(itens: &mut Vec<u32>) { // empresta para alterar\n    itens.push(5);\n}\n\nfn inspecao() -> (usize, u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let quantidade = contar(&inventario);\n    let total = somar(&inventario);\n    repor(&mut inventario);\n    (quantidade, total, inventario)\n}\n"
     }
    },
    {
     "id": "borrowing-conflito",
     "tipo": "reparo",
     "personagem": "hermit",
     "titulo": {
      "pt": "Conflito de consoles",
      "en": "Console conflict"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "Um console anota qual é a primeira caixa do inventário. Logo depois, o braço de reposição acrescenta uma caixa.",
       "en": "One console notes the first box in the inventory. Right after, the restock arm adds a box."
      },
      {
       "pt": "No fim, o relatório usa a anotação. Se o inventário mudou no meio do caminho, a anotação ainda é confiável?",
       "en": "At the end, the report uses the note. If the inventory changed along the way, is the note still reliable?"
      }
     ],
     "objetivo": {
      "pt": "registrar deve devolver o primeiro item (3) e o inventário reposto [3, 8, 2, 5].",
      "en": "registrar must return the first item (3) and the restocked inventory [3, 8, 2, 5]."
     },
     "estado": {
      "antes": {
       "pt": "Console de anotação e braço de reposição: travados em conflito.",
       "en": "Note console and restock arm: deadlocked in conflict."
      },
      "depois": {
       "pt": "Primeiro item anotado (3), inventário reposto: [3, 8, 2, 5].",
       "en": "First item noted (3), inventory restocked: [3, 8, 2, 5]."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que o compilador recusa o push?",
       "en": "Why does the compiler refuse the push?"
      },
      "opcoes": [
       {
        "pt": "Porque o vetor foi criado sem mut, e sem essa palavra nenhum método consegue acrescentar itens a ele depois.",
        "en": "Because the vector was created without mut, and without that keyword no method can add items to it later on."
       },
       {
        "pt": "Porque primeiro ainda empresta o inventário (e vai ser usado depois) quando o push pede acesso exclusivo.",
        "en": "Because primeiro still borrows the inventory (and is used later) when push asks for exclusive access.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "push pode mover os itens na memória: uma referência antiga apontaria para lugar nenhum. O Rust impede isso antes de rodar.",
       "en": "push may move the items in memory: an old reference would point nowhere. Rust prevents that before running."
      },
      "codigo": "fn registrar() -> (u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let primeiro = &inventario[0];\n    inventario.push(5);\n    (*primeiro, inventario)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0502]: cannot borrow `inventario` as mutable because it is also borrowed as immutable\n --> src/main.rs:4:5\n  |\n3 |     let primeiro = &inventario[0];\n  |                     ---------- immutable borrow occurs here\n4 |     inventario.push(5);\n  |     ^^^^^^^^^^^^^^^^^^ mutable borrow occurs here\n5 |     (*primeiro, inventario)\n  |      --------- immutable borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0502`."
      }
     },
     "pistas": [
      {
       "pt": "O relatório só precisa do NÚMERO da primeira caixa, não de uma referência a ela.",
       "en": "The report only needs the NUMBER of the first box, not a reference to it."
      },
      {
       "pt": "u32 é Copy: dá para guardar uma cópia do número em vez de emprestar.",
       "en": "u32 is Copy: you can keep a copy of the number instead of borrowing."
      },
      {
       "pt": "Na linha 3, tire o & (let primeiro = inventario[0];) e, na linha 5, tire o * .",
       "en": "On line 3, remove the & (let primeiro = inventario[0];) and on line 5 remove the * ."
      }
     ],
     "solucaoComentario": {
      "pt": "Copiando o número, nada fica emprestado e o push pode acontecer. Outra solução seria guardar o valor (*primeiro) numa variável antes do push.",
      "en": "By copying the number, nothing stays borrowed and push can happen. Another solution would be to store the value (*primeiro) in a variable before the push."
     },
     "falhas": {
      "primeiro": {
       "pt": "O primeiro item anotado não é 3.",
       "en": "The first noted item is not 3."
      },
      "inventario": {
       "pt": "O inventário devolvido não é [3, 8, 2, 5].",
       "en": "The returned inventory is not [3, 8, 2, 5]."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Dois empréstimos &mut do mesmo valor ao mesmo tempo. Compila?",
       "en": "Two &mut borrows of the same value at once. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: cada um soma 1, um depois do outro, e o valor final sai certo.",
        "en": "Yes: each one adds 1, one after the other, and the final value is right."
       },
       {
        "pt": "Não: só pode existir um empréstimo exclusivo ativo por vez.",
        "en": "No: only one exclusive borrow may be active at a time.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Dois &mut ativos permitiriam alterações conflitantes. O diagnóstico é o E0499.",
       "en": "Two active &mut would allow conflicting changes. The diagnostic is E0499."
      },
      "codigo": "fn main() {\n    let mut nivel = 10;\n    let a = &mut nivel;\n    let b = &mut nivel;\n    *a += 1;\n    *b += 1;\n    println!(\"{nivel}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0499]: cannot borrow `nivel` as mutable more than once at a time\n --> src/main.rs:4:13\n  |\n3 |     let a = &mut nivel;\n  |             ---------- first mutable borrow occurs here\n4 |     let b = &mut nivel;\n  |             ^^^^^^^^^^ second mutable borrow occurs here\n5 |     *a += 1;\n  |     ------- first borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0499`."
      }
     },
     "codigo": {
      "inicial": "fn registrar() -> (u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let primeiro = &inventario[0];\n    inventario.push(5);\n    (*primeiro, inventario)\n}\n",
      "oculto": "\nfn main() {\n    let (primeiro, inventario) = registrar();\n    assert_eq!(primeiro, 3, \"HERMIT_FALHA:primeiro\");\n    assert_eq!(inventario, vec![3, 8, 2, 5], \"HERMIT_FALHA:inventario\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn registrar() -> (u32, Vec<u32>) {\n    let mut inventario = vec![3, 8, 2];\n    let primeiro = inventario[0]; // copia o número (u32 é Copy); nada fica emprestado\n    inventario.push(5);\n    (primeiro, inventario)\n}\n"
     }
    },
    {
     "id": "borrowing-slices",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Fatia certa",
      "en": "The right slice"
     },
     "falhaInicial": "resultado",
     "xp": 40,
     "briefing": [
      {
       "pt": "O console de expedição deve olhar só os dois primeiros lotes da fila, sem copiar a fila inteira.",
       "en": "The shipping console must look at only the first two batches in the queue, without copying the whole queue."
      }
     ],
     "objetivo": {
      "pt": "primeiros deve devolver uma fatia com os dois primeiros itens.",
      "en": "primeiros must return a slice with the first two items."
     },
     "estado": {
      "antes": {
       "pt": "Expedição: enviando três lotes em vez de dois.",
       "en": "Shipping: sending three batches instead of two."
      },
      "depois": {
       "pt": "Expedição: dois primeiros lotes [3, 8] separados.",
       "en": "Shipping: first two batches [3, 8] picked."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que este programa mostra?",
       "en": "What does this program show?"
      },
      "opcoes": [
       {
        "pt": "[3, 8]",
        "en": "[3, 8]"
       },
       {
        "pt": "[3, 8, 2]",
        "en": "[3, 8, 2]",
        "certa": true
       },
       {
        "pt": "[8, 2]",
        "en": "[8, 2]"
       }
      ],
      "explicacao": {
       "pt": "0..3 vai do índice 0 até antes do 3: três itens. As posições começam em zero.",
       "en": "0..3 goes from index 0 up to before 3: three items. Positions start at zero."
      },
      "codigo": "fn primeiros(itens: &[u32]) -> &[u32] {\n    &itens[0..3]\n}\n\nfn main() {\n    let lotes = [3, 8, 2, 5];\n    println!(\"{:?}\", primeiros(&lotes));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "[3, 8, 2]"
      }
     },
     "pistas": [
      {
       "pt": "Compila e roda, mas devolve itens demais.",
       "en": "It compiles and runs, but returns too many items."
      },
      {
       "pt": "a..b pega os índices de a até antes de b.",
       "en": "a..b takes the indices from a up to before b."
      },
      {
       "pt": "Troque 0..3 por 0..2 (ou ..2).",
       "en": "Change 0..3 to 0..2 (or ..2)."
      }
     ],
     "solucaoComentario": {
      "pt": "A fatia empresta um pedaço do array original: nada é copiado, e o array continua com 4 itens.",
      "en": "The slice borrows a piece of the original array: nothing is copied, and the array still has 4 items."
     },
     "falhas": {
      "fatia": {
       "pt": "A fatia devolvida não é [3, 8].",
       "en": "The returned slice is not [3, 8]."
      },
      "original": {
       "pt": "O array original mudou de tamanho.",
       "en": "The original array changed size."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O que &lotes[2..] mostra?",
       "en": "What does &lotes[2..] show?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "[3, 8]",
        "en": "[3, 8]"
       },
       {
        "pt": "[2, 5]",
        "en": "[2, 5]",
        "certa": true
       },
       {
        "pt": "[8, 2, 5]",
        "en": "[8, 2, 5]"
       }
      ],
      "explicacao": {
       "pt": "Sem o fim, a fatia vai do índice 2 até o último item.",
       "en": "Without an end, the slice goes from index 2 to the last item."
      },
      "codigo": "fn main() {\n    let lotes = [3, 8, 2, 5];\n    let fim = &lotes[2..];\n    println!(\"{:?}\", fim);\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "[2, 5]"
      }
     },
     "codigo": {
      "inicial": "fn primeiros(itens: &[u32]) -> &[u32] {\n    &itens[0..3]\n}\n",
      "oculto": "\nfn main() {\n    let lotes = [3, 8, 2, 5];\n    assert_eq!(primeiros(&lotes), &[3, 8], \"HERMIT_FALHA:fatia\");\n    assert_eq!(lotes.len(), 4, \"HERMIT_FALHA:original\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn primeiros(itens: &[u32]) -> &[u32] {\n    &itens[0..2] // do índice 0 até antes do 2: dois itens\n}\n"
     }
    },
    {
     "id": "borrowing-desafio",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Desafio: calibrar sem levar",
      "en": "Challenge: calibrate without taking"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "Os sensores do setor leem 3 unidades a menos. Preciso corrigir as leituras e depois saber qual foi a maior.",
       "en": "The sector sensors read 3 units too low. I need to fix the readings and then know which was the highest."
      },
      {
       "pt": "O vetor fica com o painel: as funções só podem pegar emprestado.",
       "en": "The vector stays with the panel: the functions may only borrow it."
      }
     ],
     "objetivo": {
      "pt": "calibrar deve somar o ajuste a cada leitura (&mut) e maior deve devolver a maior leitura (&), ou 0 se não houver.",
      "en": "calibrar must add the adjustment to each reading (&mut) and maior must return the highest reading (&), or 0 if there is none."
     },
     "estado": {
      "antes": {
       "pt": "Sensores: 10, 42 e 7, sem calibração.",
       "en": "Sensors: 10, 42 and 7, not calibrated."
      },
      "depois": {
       "pt": "Sensores: 13, 45 e 10. Pico: 45.",
       "en": "Sensors: 13, 45 and 10. Peak: 45."
      }
     },
     "pistas": [
      {
       "pt": "calibrar recebe um empréstimo mutável: dá para mudar cada item sem ser dono.",
       "en": "calibrar receives a mutable borrow: you can change each item without owning it."
      },
      {
       "pt": "for leitura in leituras.iter_mut() { *leitura += ajuste; } O * mexe no valor emprestado.",
       "en": "for leitura in leituras.iter_mut() { *leitura += ajuste; } The * touches the borrowed value."
      },
      {
       "pt": "Em maior, comece com 0 e troque sempre que achar uma leitura maior.",
       "en": "In maior, start with 0 and replace it whenever you find a higher reading."
      }
     ],
     "solucaoComentario": {
      "pt": "Um empréstimo mutável para mudar e um só de leitura para consultar: o painel continua dono do vetor o tempo todo.",
      "en": "One mutable borrow to change and one read-only borrow to look: the panel owns the vector the whole time."
     },
     "falhas": {
      "calibrar": {
       "pt": "As leituras não foram ajustadas como esperado.",
       "en": "The readings were not adjusted as expected."
      },
      "maior": {
       "pt": "A maior leitura não confere.",
       "en": "The highest reading does not match."
      },
      "vazio": {
       "pt": "Sem leituras, maior deve devolver 0.",
       "en": "With no readings, maior must return 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O programa guarda uma referência à primeira leitura, calibra e depois mostra a referência. Compila?",
       "en": "The program keeps a reference to the first reading, calibrates and then shows the reference. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim, e mostra 13.",
        "en": "Yes, and it shows 13."
       },
       {
        "pt": "Sim, e mostra 10: a referência guarda o valor que a leitura tinha antes de ser calibrada.",
        "en": "Yes, and it shows 10: the reference keeps the value the reading had before being calibrated."
       },
       {
        "pt": "Não: não dá para emprestar como mutável enquanto a leitura ainda está emprestada.",
        "en": "No: you cannot borrow as mutable while the reading is still borrowed.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Ou vários leitores, ou um só escritor. Use a referência antes de calibrar, ou pegue-a depois.",
       "en": "Either many readers or a single writer. Use the reference before calibrating, or take it afterwards."
      },
      "codigo": "fn calibrar(leituras: &mut Vec<u32>, ajuste: u32) {\n    for leitura in leituras.iter_mut() {\n        *leitura += ajuste;\n    }\n}\n\nfn main() {\n    let mut leituras = vec![10, 42, 7];\n    let primeira = &leituras[0];\n    calibrar(&mut leituras, 3);\n    println!(\"{primeira}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0502]: cannot borrow `leituras` as mutable because it is also borrowed as immutable\n  --> src/main.rs:10:14\n   |\n 9 |     let primeira = &leituras[0];\n   |                     -------- immutable borrow occurs here\n10 |     calibrar(&mut leituras, 3);\n   |              ^^^^^^^^^^^^^ mutable borrow occurs here\n11 |     println!(\"{primeira}\");\n   |                -------- immutable borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0502`."
      }
     },
     "codigo": {
      "inicial": "fn calibrar(leituras: &mut Vec<u32>, ajuste: u32) {\n    // Some o ajuste a cada leitura, sem tomar posse do vetor.\n}\n\nfn maior(leituras: &[u32]) -> u32 {\n    // Devolva a maior leitura (0 se não houver nenhuma).\n    0\n}\n",
      "oculto": "\nfn main() {\n    let mut leituras = vec![10, 42, 7];\n    calibrar(&mut leituras, 3);\n    assert_eq!(leituras, vec![13, 45, 10], \"HERMIT_FALHA:calibrar\");\n    assert_eq!(maior(&leituras), 45, \"HERMIT_FALHA:maior\");\n    assert_eq!(maior(&[]), 0, \"HERMIT_FALHA:vazio\");\n    assert_eq!(leituras.len(), 3, \"HERMIT_FALHA:calibrar\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn calibrar(leituras: &mut Vec<u32>, ajuste: u32) {\n    for leitura in leituras.iter_mut() { // empréstimo mutável: muda sem tomar posse\n        *leitura += ajuste;\n    }\n}\n\nfn maior(leituras: &[u32]) -> u32 {\n    let mut maior = 0;\n    for &leitura in leituras { // empréstimo só de leitura\n        if leitura > maior {\n            maior = leitura;\n        }\n    }\n    maior\n}\n"
     }
    }
   ]
  },
  {
   "id": "lifetimes",
   "numero": 6,
   "ato": 2,
   "nome": {
    "pt": "Lifetimes",
    "en": "Lifetimes"
   },
   "tema": {
    "pt": "Validade: nenhuma referência sobrevive ao dado",
    "en": "Validity: no reference outlives its data"
   },
   "cena": "lifetimes",
   "missoes": [
    {
     "id": "lifetimes-validade",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Referências que vencem",
      "en": "References that expire"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Uma referência é um empréstimo, e todo empréstimo precisa terminar antes de o dono sumir. Se o dado for descartado, a referência apontaria para lugar nenhum: uma referência pendente. O Rust garante que isso nunca aconteça.",
        "en": "A reference is a borrow, and every borrow must end before its owner goes away. If the data were dropped, the reference would point nowhere: a dangling reference. Rust guarantees this never happens."
       },
       "codigo": "fn main() {\n    let registro = String::from(\"ENG-7\");\n    let leitura = &registro;\n    println!(\"{leitura}\");\n}",
       "saida": "ENG-7"
      },
      {
       "texto": {
        "pt": "Quando uma função recebe referências e devolve outra, às vezes o Rust precisa saber de qual entrada o resultado depende. A anotação 'a (lê-se \"tempo de vida a\") descreve essa relação: o resultado vale enquanto as entradas valerem.",
        "en": "When a function receives references and returns one, Rust sometimes needs to know which input the result depends on. The annotation 'a (read \"lifetime a\") describes that relationship: the result is valid as long as the inputs are."
       },
       "palpite": {
        "erradas": [
         "ROT-2",
         "ENG-7 ROT-2"
        ],
        "porque": {
         "pt": "A função devolve a, a primeira referência. A anotação 'a não muda o que ela faz.",
         "en": "The function returns a, the first reference. The 'a annotation does not change what it does."
        }
       },
       "codigo": "fn primeiro_codigo<'a>(a: &'a str, _b: &'a str) -> &'a str {\n    a\n}\n\nfn main() {\n    let x = String::from(\"ENG-7\");\n    let y = String::from(\"ROT-2\");\n    println!(\"{}\", primeiro_codigo(&x, &y));\n}",
       "saida": "ENG-7"
      },
      {
       "texto": {
        "pt": "Importante: a anotação não faz nada viver mais. Ela só descreve relações para o compilador conferir. Quem decide quanto um dado vive é o seu dono e o escopo dele.",
        "en": "Important: the annotation does not make anything live longer. It only describes relationships for the compiler to check. What decides how long data lives is its owner and its scope."
       }
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Este programa compila?",
       "en": "Does this program compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim, mostra ENG-7: a leitura guarda uma cópia do texto, então o fim do bloco não atrapalha em nada.",
        "en": "Yes, it shows ENG-7: leitura keeps a copy of the text, so the end of the block does not get in the way at all."
       },
       {
        "pt": "Não: registro é descartado no fim do bloco, mas leitura ainda seria usada depois.",
        "en": "No: registro is dropped at the end of the block, but leitura would still be used afterwards.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O diagnóstico diz que registro não vive o bastante (does not live long enough) e mostra onde ele é descartado.",
       "en": "The diagnostic says registro does not live long enough and shows where it is dropped."
      },
      "codigo": "fn main() {\n    let leitura: &String;\n    {\n        let registro = String::from(\"ENG-7\");\n        leitura = &registro;\n    }\n    println!(\"{leitura}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0597]: `registro` does not live long enough\n --> src/main.rs:5:19\n  |\n4 |         let registro = String::from(\"ENG-7\");\n  |             -------- binding `registro` declared here\n5 |         leitura = &registro;\n  |                   ^^^^^^^^^ borrowed value does not live long enough\n6 |     }\n  |     - `registro` dropped here while still borrowed\n7 |     println!(\"{leitura}\");\n  |                ------- borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0597`."
      }
     }
    },
    {
     "id": "lifetimes-elisao",
     "tipo": "licao",
     "personagem": "torque",
     "titulo": {
      "pt": "Quando o 'a não aparece",
      "en": "When 'a does not show up"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Na maioria das funções você não escreve tempo de vida. Se a função recebe uma só referência e devolve uma referência, o Rust entende que a saída vem dessa entrada.",
        "en": "In most functions you do not write lifetimes. If the function takes a single reference and returns a reference, Rust understands the output comes from that input."
       },
       "codigo": "fn prefixo(codigo: &str) -> &str {\n    &codigo[0..3]\n}\n\nfn main() {\n    let c = String::from(\"ENG-7\");\n    let p = prefixo(&c);\n    println!(\"prefixo {p}\");\n}",
       "saida": "prefixo ENG"
      },
      {
       "texto": {
        "pt": "Com duas referências de entrada, o Rust não adivinha de qual delas a saída depende. Aí você escreve: <'a> dá um nome ao tempo de vida, e cada &'a liga entradas e saída.",
        "en": "With two input references, Rust does not guess which one the output depends on. Then you write it: <'a> names the lifetime, and each &'a ties inputs and output together."
       },
       "palpite": {
        "erradas": [
         "mais curto: escotilha",
         "mais curto: 5"
        ],
        "porque": {
         "pt": "porta tem 5 letras e escotilha tem 9. A função devolve o texto, não o tamanho.",
         "en": "porta has 5 letters and escotilha has 9. The function returns the text, not its length."
        }
       },
       "codigo": "fn mais_curto<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() <= b.len() { a } else { b }\n}\n\nfn main() {\n    let x = String::from(\"porta\");\n    let y = String::from(\"escotilha\");\n    let r = mais_curto(&x, &y);\n    println!(\"mais curto: {r}\");\n}",
       "saida": "mais curto: porta"
      },
      {
       "texto": {
        "pt": "Se o resultado é um texto novo, criado dentro da função, devolva uma String, que é dona. Uma referência para algo criado ali dentro venceria no fim da função.",
        "en": "If the result is new text created inside the function, return a String, which is an owner. A reference to something created in there would expire at the end of the function."
       },
       "codigo": "fn etiqueta(setor: &str) -> String {\n    let mut e = String::from(setor);\n    e.push_str(\"-OK\");\n    e\n}\n\nfn main() {\n    let t = etiqueta(\"B2\");\n    println!(\"{t}\");\n}",
       "saida": "B2-OK"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que o compilador diz sobre este código?",
       "en": "What does the compiler say about this code?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Escreve \"válvula\".",
        "en": "It prints \"válvula\"."
       },
       {
        "pt": "Escreve \"cano\".",
        "en": "It prints \"cano\"."
       },
       {
        "pt": "Erro: falta dizer se a saída vem de a ou de b (anotação 'a).",
        "en": "Error: it must say whether the output comes from a or from b ('a annotation).",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Com duas referências de entrada, a regra automática não decide. O diagnóstico E0106 até sugere escrever <'a> e usar &'a nas três posições.",
       "en": "With two input references, the automatic rule cannot decide. Diagnostic E0106 even suggests writing <'a> and using &'a in all three places."
      },
      "codigo": "fn escolher(a: &str, b: &str) -> &str {\n    if a.len() > b.len() { a } else { b }\n}\n\nfn main() {\n    let r = escolher(\"válvula\", \"cano\");\n    println!(\"{r}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0106]: missing lifetime specifier\n --> src/main.rs:1:34\n  |\n1 | fn escolher(a: &str, b: &str) -> &str {\n  |                ----     ----     ^ expected named lifetime parameter\n  |\n  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `a` or `b`\nhelp: consider introducing a named lifetime parameter\n  |\n1 | fn escolher<'a>(a: &'a str, b: &'a str) -> &'a str {\n  |            ++++     ++          ++          ++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0106`."
      }
     }
    },
    {
     "id": "lifetimes-treino",
     "tipo": "guiado",
     "personagem": "hermit",
     "titulo": {
      "pt": "Treino: referências com validade",
      "en": "Practice: references with expiry"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Tempo de vida assusta no começo, mas o compilador só quer saber de onde vem cada referência. Vamos treinar isso.",
       "en": "Lifetimes look scary at first, but the compiler only wants to know where each reference comes from. Let us practice that."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o programa escrever \"maior: escotilha\".",
        "en": "Fill in so the program prints \"maior: escotilha\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "'a",
          "a",
          "T"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "&'a str",
          "&str",
          "String"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "<'a> declara o nome do tempo de vida, com apóstrofo. A saída &'a str diz: o resultado vale enquanto a e b valerem.",
        "en": "<'a> declares the lifetime name, with an apostrophe. The output &'a str says: the result is valid while a and b are valid."
       },
       "codigo": "fn maior<__0__>(a: &'a str, b: &'a str) -> __1__ {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let r = maior(\"porta\", \"escotilha\");\n    println!(\"maior: {r}\");\n}",
       "saida": "maior: escotilha"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para entregar o relatório criado dentro da função.",
        "en": "Fill in to hand over the report created inside the function."
       },
       "lacunas": [
        {
         "opcoes": [
          "String",
          "&str"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "texto",
          "&texto"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "texto nasce dentro da função e seria descartado no fim dela. Devolver a própria String passa a posse para quem chamou, e nada vence.",
        "en": "texto is born inside the function and would be dropped at its end. Returning the String itself hands ownership to the caller, and nothing expires."
       },
       "codigo": "fn relatorio() -> __0__ {\n    let texto = String::from(\"setor ok\");\n    __1__\n}\n\nfn main() {\n    let r = relatorio();\n    println!(\"{r}\");\n}",
       "saida": "setor ok"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para mostrar o prefixo e depois o nome inteiro.",
        "en": "Put in order to show the prefix and then the whole name."
       },
       "explicacao": {
        "pt": "A referência r vem de nome, então nome precisa existir antes. Como a função tem uma só entrada, o Rust liga a saída a ela sem nenhum 'a escrito.",
        "en": "The reference r comes from nome, so nome must exist first. Since the function has a single input, Rust ties the output to it without any written 'a."
       },
       "prefixo": "fn curto(t: &str) -> &str {\n    &t[0..3]\n}\n\nfn main() {",
       "linhas": [
        "    let nome = String::from(\"ENG-7\");",
        "    let r = curto(&nome);",
        "    println!(\"prefixo {r}\");",
        "    println!(\"nome inteiro {nome}\");"
       ],
       "ordem": [
        0,
        2,
        1,
        3
       ],
       "sufixo": "}",
       "saida": "prefixo ENG\nnome inteiro ENG-7"
      }
     ]
    },
    {
     "id": "lifetimes-pendente",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Relatório sem dono",
      "en": "Ownerless report"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "Eu sou o Echo, cuido das comunicações. A rotina monta um relatório e devolve uma referência a ele.",
       "en": "I am Echo, I handle communications. The routine builds a report and returns a reference to it."
      },
      {
       "pt": "Mas o relatório nasce dentro da função. O que acontece com ele quando a função termina?",
       "en": "But the report is born inside the function. What happens to it when the function ends?"
      }
     ],
     "objetivo": {
      "pt": "criar_relatorio deve entregar o texto \"setor ok\" a quem chamou.",
      "en": "criar_relatorio must deliver the text \"setor ok\" to the caller."
     },
     "estado": {
      "antes": {
       "pt": "Transmissor: tentando enviar um relatório que já foi descartado.",
       "en": "Transmitter: trying to send a report that was already dropped."
      },
      "depois": {
       "pt": "Transmissor: relatório \"setor ok\" entregue.",
       "en": "Transmitter: report \"setor ok\" delivered."
      }
     },
     "pistas": [
      {
       "pt": "O relatório nasce e morre dentro da função se você só emprestá-lo.",
       "en": "The report is born and dies inside the function if you only lend it."
      },
      {
       "pt": "Devolver o próprio valor transfere a posse para quem chamou.",
       "en": "Returning the value itself transfers ownership to the caller."
      },
      {
       "pt": "Troque -> &String por -> String e devolva texto, sem &.",
       "en": "Change -> &String to -> String and return texto, without &."
      }
     ],
     "solucaoComentario": {
      "pt": "Devolvendo a String, a posse vai para quem chamou e nada fica pendente. Inventar um 'static aqui não resolveria: o texto continuaria sendo descartado.",
      "en": "By returning the String, ownership goes to the caller and nothing dangles. Inventing a 'static here would not help: the text would still be dropped."
     },
     "falhas": {
      "relatorio": {
       "pt": "O relatório entregue não é \"setor ok\".",
       "en": "The delivered report is not \"setor ok\"."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Aqui a função devolve a mesma referência que recebeu. Compila sem anotação?",
       "en": "Here the function returns the same reference it received. Does it compile without annotation?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim: com uma única referência de entrada, o Rust deduz que a saída vem dela.",
        "en": "Yes: with a single input reference, Rust infers the output comes from it.",
        "certa": true
       },
       {
        "pt": "Não: toda função que devolve uma referência precisa de 'a escrito na assinatura.",
        "en": "No: every function that returns a reference needs 'a written in its signature."
       }
      ],
      "explicacao": {
       "pt": "São as regras de omissão (elision): com uma entrada só, a relação é óbvia e não precisa ser escrita.",
       "en": "These are the elision rules: with a single input, the relationship is obvious and need not be written."
      },
      "codigo": "fn rotulo(texto: &String) -> &String {\n    texto\n}\n\nfn main() {\n    let r = String::from(\"ENG-7\");\n    println!(\"{}\", rotulo(&r));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "ENG-7"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que o compilador recusa -> &String aqui?",
       "en": "Why does the compiler refuse -> &String here?"
      },
      "opcoes": [
       {
        "pt": "Porque String não pode ser devolvida.",
        "en": "Because String cannot be returned."
       },
       {
        "pt": "Porque a referência apontaria para texto, que é descartado no fim da função.",
        "en": "Because the reference would point to texto, which is dropped at the end of the function.",
        "certa": true
       },
       {
        "pt": "Porque falta mut em texto: sem ele, a função não pode devolver uma referência.",
        "en": "Because texto is missing mut: without it, the function cannot return any reference to it."
       }
      ],
      "explicacao": {
       "pt": "O diagnóstico pede um tempo de vida (missing lifetime specifier), mas a ajuda mostra o ponto: não há entrada de onde o empréstimo possa vir. A saída é devolver o próprio valor.",
       "en": "The diagnostic asks for a lifetime (missing lifetime specifier), but its help shows the point: there is no input the borrow could come from. The way out is to return the value itself."
      },
      "codigo": "fn criar_relatorio() -> &String {\n    let texto = String::from(\"setor ok\");\n    &texto\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0106]: missing lifetime specifier\n --> src/main.rs:1:25\n  |\n1 | fn criar_relatorio() -> &String {\n  |                         ^ expected named lifetime parameter\n  |\n  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from\nhelp: consider using the `'static` lifetime, but this is uncommon unless you're returning a borrowed value from a `const` or a `static`\n  |\n1 | fn criar_relatorio() -> &'static String {\n  |                          +++++++\nhelp: instead, you are more likely to want to return an owned value\n  |\n1 - fn criar_relatorio() -> &String {\n1 + fn criar_relatorio() -> String {\n  |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0106`."
      }
     },
     "codigo": {
      "inicial": "fn criar_relatorio() -> &String {\n    let texto = String::from(\"setor ok\");\n    &texto\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(criar_relatorio(), \"setor ok\", \"HERMIT_FALHA:relatorio\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn criar_relatorio() -> String {\n    let texto = String::from(\"setor ok\");\n    texto // devolve a própria String: quem chamou vira o dono\n}\n"
     }
    },
    {
     "id": "lifetimes-maior",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "O maior código",
      "en": "The longer code"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O catálogo compara dois códigos de peça e devolve o mais longo, sem copiar nenhum dos dois.",
       "en": "The catalog compares two part codes and returns the longer one, without copying either."
      }
     ],
     "objetivo": {
      "pt": "mais_longo deve devolver a referência ao texto mais longo (o primeiro, em caso de empate).",
      "en": "mais_longo must return a reference to the longer text (the first one on a tie)."
     },
     "estado": {
      "antes": {
       "pt": "Catálogo: comparador parado, sem saber a validade da resposta.",
       "en": "Catalog: comparator stopped, unsure how long the answer is valid."
      },
      "depois": {
       "pt": "Catálogo: comparador devolvendo o código mais longo.",
       "en": "Catalog: comparator returning the longer code."
      }
     },
     "pistas": [
      {
       "pt": "O resultado pode ser a ou b.",
       "en": "The result can be a or b."
      },
      {
       "pt": "Um mesmo 'a nas duas entradas e na saída diz: o resultado vale enquanto as duas valerem.",
       "en": "The same 'a on both inputs and the output says: the result is valid as long as both are."
      },
      {
       "pt": "fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str",
       "en": "fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str"
      }
     ],
     "solucaoComentario": {
      "pt": "A anotação não muda nada na execução: só deixa o compilador conferir, em cada chamada, que o resultado não será usado depois que a ou b sumirem.",
      "en": "The annotation changes nothing at runtime: it only lets the compiler check, at each call, that the result is not used after a or b go away."
     },
     "falhas": {
      "longo": {
       "pt": "Não devolveu o código mais longo.",
       "en": "It did not return the longer code."
      },
      "primeiro": {
       "pt": "No caso de ABC e XY, devia devolver ABC.",
       "en": "For ABC and XY, it should return ABC."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Com a anotação certa, y é descartado no fim do bloco e resultado é usado depois. Compila?",
       "en": "With the right annotation, y is dropped at the end of the block and resultado is used afterwards. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: a anotação faz y viver tanto quanto resultado, até o fim do main.",
        "en": "Yes: the annotation makes y live as long as resultado, until the end of main."
       },
       {
        "pt": "Não: o resultado pode vir de y, e y não vive o bastante.",
        "en": "No: the result may come from y, and y does not live long enough.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Este é o ponto principal: anotações descrevem validade, não prolongam a vida dos dados.",
       "en": "Exactly the idea to keep: annotations describe validity, they do not extend the life of data."
      },
      "codigo": "fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let x = String::from(\"ENG-7\");\n    let resultado;\n    {\n        let y = String::from(\"ROTOR-12\");\n        resultado = mais_longo(&x, &y);\n    }\n    println!(\"{resultado}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0597]: `y` does not live long enough\n  --> src/main.rs:10:36\n   |\n 9 |         let y = String::from(\"ROTOR-12\");\n   |             - binding `y` declared here\n10 |         resultado = mais_longo(&x, &y);\n   |                                    ^^ borrowed value does not live long enough\n11 |     }\n   |     - `y` dropped here while still borrowed\n12 |     println!(\"{resultado}\");\n   |                --------- borrow later used here\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0597`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador pede nesta função?",
       "en": "What does the compiler ask for in this function?"
      },
      "opcoes": [
       {
        "pt": "Que as duas entradas sejam String, porque só texto com dono pode ser devolvido.",
        "en": "That both inputs be String, because only owned text can be returned from a function."
       },
       {
        "pt": "Que você diga de qual entrada a referência devolvida depende.",
        "en": "That you say which input the returned reference depends on.",
        "certa": true
       },
       {
        "pt": "Nada, compila.",
        "en": "Nothing, it compiles."
       }
      ],
      "explicacao": {
       "pt": "Com duas entradas, o Rust não adivinha. A ajuda do diagnóstico já mostra a forma com 'a.",
       "en": "With two inputs, Rust does not guess. The diagnostic help already shows the form with 'a."
      },
      "codigo": "fn mais_longo(a: &str, b: &str) -> &str {\n    if a.len() >= b.len() {\n        a\n    } else {\n        b\n    }\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0106]: missing lifetime specifier\n --> src/main.rs:1:36\n  |\n1 | fn mais_longo(a: &str, b: &str) -> &str {\n  |                  ----     ----     ^ expected named lifetime parameter\n  |\n  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `a` or `b`\nhelp: consider introducing a named lifetime parameter\n  |\n1 | fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {\n  |              ++++     ++          ++          ++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0106`."
      }
     },
     "codigo": {
      "inicial": "fn mais_longo(a: &str, b: &str) -> &str {\n    if a.len() >= b.len() {\n        a\n    } else {\n        b\n    }\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(mais_longo(\"ENG-7\", \"ROTOR-12\"), \"ROTOR-12\", \"HERMIT_FALHA:longo\");\n    assert_eq!(mais_longo(\"ABC\", \"XY\"), \"ABC\", \"HERMIT_FALHA:primeiro\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// 'a diz: o resultado vale enquanto a e b valerem\nfn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() {\n        a\n    } else {\n        b\n    }\n}\n"
     }
    },
    {
     "id": "lifetimes-escopo",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Consulta fora de hora",
      "en": "Late query"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "Uma consulta guarda uma referência ao registro ENG-7 e só a usa depois.",
       "en": "A query keeps a reference to the ENG-7 record and only uses it later."
      },
      {
       "pt": "O registro, porém, foi criado num bloco que já terminou.",
       "en": "The record, however, was created in a block that already ended."
      }
     ],
     "objetivo": {
      "pt": "consulta deve devolver \"ENG-7\" sem que a referência sobreviva ao registro.",
      "en": "consulta must return \"ENG-7\" without the reference outliving the record."
     },
     "estado": {
      "antes": {
       "pt": "Consulta: apontando para um registro já descartado.",
       "en": "Query: pointing to a record that was already dropped."
      },
      "depois": {
       "pt": "Consulta: registro ENG-7 lido enquanto ainda existe.",
       "en": "Query: ENG-7 record read while it still exists."
      }
     },
     "pistas": [
      {
       "pt": "O dado precisa viver pelo menos tanto quanto a referência.",
       "en": "The data must live at least as long as the reference."
      },
      {
       "pt": "Quem decide a vida do dado é o escopo do dono, não a referência.",
       "en": "What decides the data's life is the owner's scope, not the reference."
      },
      {
       "pt": "Crie registro fora do bloco (ou tire o bloco).",
       "en": "Create registro outside the block (or remove the block)."
      }
     ],
     "solucaoComentario": {
      "pt": "Trazendo o registro para o mesmo escopo da consulta, o empréstimo termina antes do descarte. Também valeria copiar o texto para uma String dentro do bloco.",
      "en": "Bringing the record into the same scope as the query, the borrow ends before the drop. Copying the text into a String inside the block would also work."
     },
     "falhas": {
      "consulta": {
       "pt": "A consulta não devolveu ENG-7.",
       "en": "The query did not return ENG-7."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Agora o registro é criado fora do bloco e só a atribuição fica dentro. Compila?",
       "en": "Now the record is created outside the block and only the assignment stays inside. Does it compile?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim: registro vive até o fim de main, depois do último uso de leitura.",
        "en": "Yes: registro lives until the end of main, past the last use of leitura.",
        "certa": true
       },
       {
        "pt": "Não: a referência foi criada dentro de um bloco, então termina junto com ele.",
        "en": "No: the reference was created inside a block, so it ends together with that block."
       }
      ],
      "explicacao": {
       "pt": "O que importa é quanto o DADO vive, não onde a referência foi criada.",
       "en": "What matters is how long the DATA lives, not where the reference was created."
      },
      "codigo": "fn main() {\n    let leitura: &str;\n    let registro = String::from(\"ENG-7\");\n    {\n        leitura = &registro;\n    }\n    println!(\"{leitura}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "ENG-7"
      }
     },
     "codigo": {
      "inicial": "fn consulta() -> String {\n    let leitura: &str;\n    {\n        let registro = String::from(\"ENG-7\");\n        leitura = &registro;\n    }\n    leitura.to_string()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(consulta(), \"ENG-7\", \"HERMIT_FALHA:consulta\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn consulta() -> String {\n    let registro = String::from(\"ENG-7\"); // o dado agora vive tanto quanto a consulta\n    let leitura: &str = &registro;\n    leitura.to_string()\n}\n"
     }
    }
   ]
  },
  {
   "id": "assembly",
   "numero": 7,
   "ato": 3,
   "nome": {
    "pt": "Assembly",
    "en": "Assembly"
   },
   "tema": {
    "pt": "Structs, enums, métodos, match e coleções",
    "en": "Structs, enums, methods, match and collections"
   },
   "cena": "assembly",
   "missoes": [
    {
     "id": "assembly-structs",
     "tipo": "licao",
     "personagem": "torque",
     "titulo": {
      "pt": "Montar com struct e enum",
      "en": "Building with struct and enum"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "struct agrupa dados com nomes: um Modulo tem nome e carga. impl acrescenta métodos. &self quer dizer que o método só olha o módulo.",
        "en": "struct groups named data: a Modulo has a name and a load. impl adds methods. &self means the method only looks at the module."
       },
       "codigo": "struct Modulo {\n    nome: String,\n    carga: u32,\n}\n\nimpl Modulo {\n    fn descrever(&self) -> String {\n        format!(\"{} com carga {}\", self.nome, self.carga)\n    }\n}\n\nfn main() {\n    let m = Modulo { nome: String::from(\"Gerador\"), carga: 60 };\n    println!(\"{}\", m.descrever());\n}",
       "saida": "Gerador com carga 60"
      },
      {
       "texto": {
        "pt": "enum lista as formas possíveis de algo: um Estado é Desligado OU Ligado. match escolhe o que fazer em cada caso, e o compilador exige que todos os casos sejam tratados.",
        "en": "enum lists the possible forms of something: a Estado is Desligado OR Ligado. match picks what to do in each case, and the compiler requires every case to be handled."
       },
       "palpite": {
        "erradas": [
         "luz apagada",
         "Ligado"
        ],
        "porque": {
         "pt": "main passa Estado::Ligado, e o match devolve o texto desse caso.",
         "en": "main passes Estado::Ligado, and match returns the text for that case."
        }
       },
       "codigo": "enum Estado {\n    Desligado,\n    Ligado,\n}\n\nfn painel(estado: Estado) -> &'static str {\n    match estado {\n        Estado::Desligado => \"luz apagada\",\n        Estado::Ligado => \"luz acesa\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", painel(Estado::Ligado));\n}",
       "saida": "luz acesa"
      },
      {
       "texto": {
        "pt": "Duas coleções do dia a dia: Vec, uma lista que cresce com push, e String, texto que cresce com push_str. As duas são donas da sua memória.",
        "en": "Two everyday collections: Vec, a list that grows with push, and String, text that grows with push_str. Both own their memory."
       },
       "codigo": "fn main() {\n    let mut caixas: Vec<u32> = Vec::new();\n    caixas.push(3);\n    caixas.push(8);\n    let mut etiqueta = String::from(\"Setor\");\n    etiqueta.push_str(\" B\");\n    println!(\"{etiqueta}: {:?}\", caixas);\n}",
       "saida": "Setor B: [3, 8]"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Este programa compila?",
       "en": "Does this program compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: para Amarelo, o match não faz nada e segue.",
        "en": "Yes: for Amarelo, the match does nothing and moves on."
       },
       {
        "pt": "Não: o match não trata Sinal::Amarelo.",
        "en": "No: the match does not handle Sinal::Amarelo.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "match precisa ser exaustivo. Esquecer um estado é um erro de compilação, não uma surpresa em produção.",
       "en": "match must be exhaustive. Forgetting a state is a compile error, not a surprise in production."
      },
      "codigo": "enum Sinal {\n    Verde,\n    Amarelo,\n    Vermelho,\n}\n\nfn acao(s: Sinal) -> &'static str {\n    match s {\n        Sinal::Verde => \"seguir\",\n        Sinal::Vermelho => \"parar\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", acao(Sinal::Amarelo));\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0004]: non-exhaustive patterns: `Sinal::Amarelo` not covered\n  --> src/main.rs:8:11\n   |\n 8 |     match s {\n   |           ^ pattern `Sinal::Amarelo` not covered\n   |\nnote: `Sinal` defined here\n  --> src/main.rs:1:6\n   |\n 1 | enum Sinal {\n   |      ^^^^^\n 2 |     Verde,\n 3 |     Amarelo,\n   |     ------- not covered\n   = note: the matched value is of type `Sinal`\nhelp: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown\n   |\n10 ~         Sinal::Vermelho => \"parar\",\n11 ~         Sinal::Amarelo => todo!(),\n   |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0004`."
      }
     }
    },
    {
     "id": "assembly-match",
     "tipo": "licao",
     "personagem": "rivet",
     "titulo": {
      "pt": "match passo a passo",
      "en": "match step by step"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "match compara um valor com vários padrões, de cima para baixo, e usa o primeiro que combinar. O _ combina com qualquer coisa: é o \"senão\".",
        "en": "match compares a value against several patterns, top to bottom, and uses the first one that fits. The _ fits anything: it is the \"otherwise\"."
       },
       "codigo": "fn main() {\n    let codigo = 2;\n    let nome = match codigo {\n        1 => \"bomba\",\n        2 => \"válvula\",\n        _ => \"desconhecido\",\n    };\n    println!(\"peça: {nome}\");\n}",
       "saida": "peça: válvula"
      },
      {
       "texto": {
        "pt": "Uma variante de enum pode carregar dados, como Temperatura(31). No match, você dá um nome a esse dado, g por exemplo, e usa do lado direito da seta.",
        "en": "An enum variant can carry data, like Temperatura(31). In the match, you give that data a name, g for example, and use it on the right of the arrow."
       },
       "palpite": {
        "erradas": [
         "temperatura: 31 graus",
         "temperatura: g graus\npressão: p bar\nsensor desligado"
        ],
        "porque": {
         "pt": "São três chamadas, uma para cada variante, e o número guardado entra no lugar de g e de p.",
         "en": "There are three calls, one for each variant, and the stored number takes the place of g and p."
        }
       },
       "codigo": "enum Leitura {\n    Temperatura(i32),\n    Pressao(i32),\n    Desligado,\n}\n\nfn mostrar(l: Leitura) {\n    match l {\n        Leitura::Temperatura(g) => println!(\"temperatura: {g} graus\"),\n        Leitura::Pressao(p) => println!(\"pressão: {p} bar\"),\n        Leitura::Desligado => println!(\"sensor desligado\"),\n    }\n}\n\nfn main() {\n    mostrar(Leitura::Temperatura(31));\n    mostrar(Leitura::Pressao(2));\n    mostrar(Leitura::Desligado);\n}",
       "saida": "temperatura: 31 graus\npressão: 2 bar\nsensor desligado"
      },
      {
       "texto": {
        "pt": "Padrões aceitam intervalos, como 0..=20 (de 0 até 20), e condições extras com if depois do padrão, chamadas de guarda.",
        "en": "Patterns accept ranges, like 0..=20 (from 0 up to 20), and extra conditions with if after the pattern, called guards."
       },
       "codigo": "fn main() {\n    for carga in [5, 50, 95] {\n        match carga {\n            0..=20 => println!(\"{carga}: baixa\"),\n            c if c > 90 => println!(\"{c}: perigo!\"),\n            _ => println!(\"{carga}: normal\"),\n        }\n    }\n}",
       "saida": "5: baixa\n50: normal\n95: perigo!"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que acontece com este programa?",
       "en": "What happens with this program?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Não escreve nada, porque nenhum caso combina.",
        "en": "It prints nothing, because no case fits."
       },
       {
        "pt": "Escreve \"abra primeiro\".",
        "en": "It prints \"abra primeiro\"."
       },
       {
        "pt": "Erro de compilação: o match não trata Porta::Travada.",
        "en": "Compile error: the match does not handle Porta::Travada.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O match do Rust precisa cobrir todos os casos. Esquecer uma variante é erro de compilação (E0004), não um caso silencioso em produção.",
       "en": "A Rust match must cover every case. Forgetting a variant is a compile error (E0004), not a silent case in production."
      },
      "codigo": "enum Porta {\n    Aberta,\n    Fechada,\n    Travada,\n}\n\nfn main() {\n    let p = Porta::Travada;\n    match p {\n        Porta::Aberta => println!(\"pode passar\"),\n        Porta::Fechada => println!(\"abra primeiro\"),\n    }\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0004]: non-exhaustive patterns: `Porta::Travada` not covered\n  --> src/main.rs:9:11\n   |\n 9 |     match p {\n   |           ^ pattern `Porta::Travada` not covered\n   |\nnote: `Porta` defined here\n  --> src/main.rs:1:6\n   |\n 1 | enum Porta {\n   |      ^^^^^\n...\n 4 |     Travada,\n   |     ------- not covered\n   = note: the matched value is of type `Porta`\nhelp: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown\n   |\n11 ~         Porta::Fechada => println!(\"abra primeiro\"),\n12 ~         Porta::Travada => todo!(),\n   |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0004`."
      }
     }
    },
    {
     "id": "assembly-treino",
     "tipo": "guiado",
     "personagem": "torque",
     "titulo": {
      "pt": "Treino: montar tipos",
      "en": "Practice: assembling types"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Torque aqui. Structs, métodos e enums são as peças de montagem da estação. Vamos encaixar algumas.",
       "en": "Torque here. Structs, methods and enums are the station's assembly parts. Let us fit a few."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o módulo se apresentar: \"Bomba: carga 70\".",
        "en": "Fill in so the module introduces itself: \"Bomba: carga 70\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "&self",
          "",
          "self: i32"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "resumo()",
          "resumo",
          "nome()"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "&self deixa o método olhar o próprio módulo sem tomar a posse. Para chamar um método, use ponto, nome e parênteses: m.resumo().",
        "en": "&self lets the method look at its own module without taking ownership. To call a method, use dot, name and parentheses: m.resumo()."
       },
       "codigo": "struct Modulo {\n    nome: String,\n    carga: i32,\n}\n\nimpl Modulo {\n    fn resumo(__0__) {\n        println!(\"{}: carga {}\", self.nome, self.carga);\n    }\n}\n\nfn main() {\n    let m = Modulo { nome: String::from(\"Bomba\"), carga: 70 };\n    m.__1__;\n}",
       "saida": "Bomba: carga 70"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o painel escrever \"luz vermelha, código 7\".",
        "en": "Fill in so the panel prints \"luz vermelha, código 7\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "Estado::Falha(c)",
          "Falha(c)",
          "Estado::Falha"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "Estado::Falha(7)",
          "Estado::Ligado"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Variantes vêm com o nome do enum na frente (Estado::). O padrão Estado::Falha(c) tira o número de dentro e dá a ele o nome c.",
        "en": "Variants come with the enum name in front (Estado::). The pattern Estado::Falha(c) takes the number out and names it c."
       },
       "codigo": "enum Estado {\n    Ligado,\n    Falha(i32),\n}\n\nfn main() {\n    let e = __1__;\n    match e {\n        Estado::Ligado => println!(\"luz verde\"),\n        __0__ => println!(\"luz vermelha, código {c}\"),\n    }\n}",
       "saida": "luz vermelha, código 7"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para a fila ter caixa A primeiro e mostrar \"2 caixas, primeira: caixa A\".",
        "en": "Put in order so the queue has caixa A first and shows \"2 caixas, primeira: caixa A\"."
       },
       "explicacao": {
        "pt": "O Vec precisa existir antes de receber itens, push coloca no fim da fila, e a posição 0 é a primeira caixa que entrou.",
        "en": "The Vec must exist before it gets items, push adds to the end of the queue, and position 0 is the first box that went in."
       },
       "prefixo": "fn main() {",
       "linhas": [
        "    let mut fila = Vec::new();",
        "    fila.push(String::from(\"caixa A\"));",
        "    fila.push(String::from(\"caixa B\"));",
        "    println!(\"{} caixas, primeira: {}\", fila.len(), fila[0]);"
       ],
       "ordem": [
        0,
        3,
        2,
        1
       ],
       "sufixo": "}",
       "saida": "2 caixas, primeira: caixa A"
      }
     ]
    },
    {
     "id": "assembly-enum",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "O estado esquecido",
      "en": "The forgotten state"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O painel de luzes acende 0, 1 ou 2 luzes conforme o estado do módulo.",
       "en": "The light panel turns on 0, 1 or 2 lights depending on the module's state."
      },
      {
       "pt": "Alguém acrescentou o estado Falha, mas o painel ainda não sabe o que fazer com ele.",
       "en": "Someone added the Falha state, but the panel does not know what to do with it yet."
      }
     ],
     "objetivo": {
      "pt": "luzes deve devolver 0 (Desligado), 1 (Ligado) e 2 (Falha).",
      "en": "luzes must return 0 (Desligado), 1 (Ligado) and 2 (Falha)."
     },
     "estado": {
      "antes": {
       "pt": "Painel de luzes: não sabe sinalizar falha.",
       "en": "Light panel: cannot signal failure."
      },
      "depois": {
       "pt": "Painel de luzes: duas luzes acendem em caso de falha.",
       "en": "Light panel: two lights turn on on failure."
      }
     },
     "pistas": [
      {
       "pt": "Cada estado do enum precisa de um braço no match.",
       "en": "Each enum state needs an arm in the match."
      },
      {
       "pt": "O braço segue a forma Estado::Nome => valor,",
       "en": "The arm follows the form Estado::Name => value,"
      },
      {
       "pt": "Acrescente Estado::Falha => 2, dentro do match.",
       "en": "Add Estado::Falha => 2, inside the match."
      }
     ],
     "solucaoComentario": {
      "pt": "Com os três braços, o painel sabe lidar com todos os estados. Se alguém criar um quarto estado, o compilador vai avisar aqui de novo.",
      "en": "With three arms, the panel handles every state. If someone adds a fourth state, the compiler will warn here again."
     },
     "falhas": {
      "desligado": {
       "pt": "Desligado não devolve 0.",
       "en": "Desligado does not return 0."
      },
      "ligado": {
       "pt": "Ligado não devolve 1.",
       "en": "Ligado does not return 1."
      },
      "falha": {
       "pt": "Falha não devolve 2.",
       "en": "Falha does not return 2."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Com um braço _ => 0, o que luzes(Estado::Falha) devolve?",
       "en": "With a _ => 0 arm, what does luzes(Estado::Falha) return?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "0",
        "en": "0",
        "certa": true
       },
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "Não compila.",
        "en": "It does not compile."
       }
      ],
      "explicacao": {
       "pt": "_ pega todo o resto. Compila, mas esconde estados novos: use com cuidado.",
       "en": "_ catches everything else. It compiles, but hides new states: use it carefully."
      },
      "codigo": "enum Estado {\n    Desligado,\n    Ligado,\n    Falha,\n}\n\nfn luzes(estado: Estado) -> u32 {\n    match estado {\n        Estado::Ligado => 1,\n        _ => 0,\n    }\n}\n\nfn main() {\n    println!(\"{}\", luzes(Estado::Falha));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "0"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que acontece ao compilar?",
       "en": "What happens when compiling?"
      },
      "opcoes": [
       {
        "pt": "Compila: quando não há braço para um caso, o match devolve 0.",
        "en": "It compiles: when a case has no arm, the match returns 0."
       },
       {
        "pt": "Erro: o match não cobre Estado::Falha.",
        "en": "Error: the match does not cover Estado::Falha.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O diagnóstico (non-exhaustive patterns) aponta exatamente o caso que falta.",
       "en": "The diagnostic (non-exhaustive patterns) points to exactly the missing case."
      },
      "codigo": "enum Estado {\n    Desligado,\n    Ligado,\n    Falha,\n}\n\nfn luzes(estado: Estado) -> u32 {\n    match estado {\n        Estado::Desligado => 0,\n        Estado::Ligado => 1,\n    }\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0004]: non-exhaustive patterns: `Estado::Falha` not covered\n  --> src/main.rs:8:11\n   |\n 8 |     match estado {\n   |           ^^^^^^ pattern `Estado::Falha` not covered\n   |\nnote: `Estado` defined here\n  --> src/main.rs:1:6\n   |\n 1 | enum Estado {\n   |      ^^^^^^\n...\n 4 |     Falha,\n   |     ----- not covered\n   = note: the matched value is of type `Estado`\nhelp: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown\n   |\n10 ~         Estado::Ligado => 1,\n11 ~         Estado::Falha => todo!(),\n   |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0004`."
      }
     },
     "codigo": {
      "inicial": "enum Estado {\n    Desligado,\n    Ligado,\n    Falha,\n}\n\nfn luzes(estado: Estado) -> u32 {\n    match estado {\n        Estado::Desligado => 0,\n        Estado::Ligado => 1,\n    }\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(luzes(Estado::Desligado), 0, \"HERMIT_FALHA:desligado\");\n    assert_eq!(luzes(Estado::Ligado), 1, \"HERMIT_FALHA:ligado\");\n    assert_eq!(luzes(Estado::Falha), 2, \"HERMIT_FALHA:falha\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "enum Estado {\n    Desligado,\n    Ligado,\n    Falha,\n}\n\nfn luzes(estado: Estado) -> u32 {\n    match estado {\n        Estado::Desligado => 0,\n        Estado::Ligado => 1,\n        Estado::Falha => 2, // o match precisa cobrir todos os estados\n    }\n}\n"
     }
    },
    {
     "id": "assembly-metodo",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Método que altera",
      "en": "A method that changes"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O inventário tem um método para acrescentar caixas e outro para somar.",
       "en": "The inventory has a method to add boxes and another to add them up."
      },
      {
       "pt": "Mas o método de acrescentar recebeu só permissão de leitura.",
       "en": "But the add method got read-only permission."
      }
     ],
     "objetivo": {
      "pt": "adicionar deve conseguir alterar o inventário; total continua só lendo.",
      "en": "adicionar must be able to change the inventory; total keeps only reading."
     },
     "estado": {
      "antes": {
       "pt": "Inventário: o braço não consegue guardar caixas.",
       "en": "Inventory: the arm cannot store boxes."
      },
      "depois": {
       "pt": "Inventário: caixas guardadas, total 10.",
       "en": "Inventory: boxes stored, total 10."
      }
     },
     "pistas": [
      {
       "pt": "Só o método que muda o inventário precisa de mais permissão.",
       "en": "Only the method that changes the inventory needs more permission."
      },
      {
       "pt": "&mut self é o empréstimo de alteração do próprio objeto.",
       "en": "&mut self is the write borrow of the object itself."
      },
      {
       "pt": "Na linha 6, troque &self por &mut self.",
       "en": "On line 6, change &self to &mut self."
      }
     ],
     "solucaoComentario": {
      "pt": "Cada método pede só a permissão de que precisa: total segue com &self. Quem chama precisa ter o inventário com mut.",
      "en": "Each method asks only for the permission it needs: total stays with &self. The caller needs the inventory with mut."
     },
     "falhas": {
      "total": {
       "pt": "O total não é 10.",
       "en": "The total is not 10."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O método pede &mut self, mas a variável c não tem mut. Compila?",
       "en": "The method asks for &mut self, but the variable c has no mut. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: quem precisa de mut é o método, e ele já pede &mut self na assinatura.",
        "en": "Yes: the method is what needs mut, and it already asks for &mut self in its signature."
       },
       {
        "pt": "Não: para emprestar com &mut, a variável precisa ser mutável.",
        "en": "No: to borrow with &mut, the variable must be mutable.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "As duas pontas precisam concordar: o método pede &mut e o dono precisa permitir com mut.",
       "en": "Both ends must agree: the method asks for &mut and the owner must allow it with mut."
      },
      "codigo": "struct Contador {\n    valor: u32,\n}\n\nimpl Contador {\n    fn incrementar(&mut self) {\n        self.valor += 1;\n    }\n}\n\nfn main() {\n    let c = Contador { valor: 0 };\n    c.incrementar();\n    println!(\"{}\", c.valor);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0596]: cannot borrow `c` as mutable, as it is not declared as mutable\n  --> src/main.rs:13:5\n   |\n13 |     c.incrementar();\n   |     ^ cannot borrow as mutable\n   |\nhelp: consider changing this to be mutable\n   |\n12 |     let mut c = Contador { valor: 0 };\n   |         +++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0596`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que self.itens.push falha?",
       "en": "Why does self.itens.push fail?"
      },
      "opcoes": [
       {
        "pt": "Porque Vec não tem push: para acrescentar um item, é preciso criar outro vetor com tudo dentro.",
        "en": "Because Vec has no push: to add an item, you need to create another vector with everything in it."
       },
       {
        "pt": "Porque &self é um empréstimo de leitura: o método não pode alterar o inventário.",
        "en": "Because &self is a read borrow: the method cannot change the inventory.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O diagnóstico sugere trocar &self por &mut self. Métodos seguem as mesmas regras de empréstimo.",
       "en": "The diagnostic suggests changing &self to &mut self. Methods follow the same borrowing rules."
      },
      "codigo": "struct Inventario {\n    itens: Vec<u32>,\n}\n\nimpl Inventario {\n    fn adicionar(&self, quantidade: u32) {\n        self.itens.push(quantidade);\n    }\n\n    fn total(&self) -> u32 {\n        self.itens.iter().sum()\n    }\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0596]: cannot borrow `self.itens` as mutable, as it is behind a `&` reference\n --> src/main.rs:7:9\n  |\n7 |         self.itens.push(quantidade);\n  |         ^^^^^^^^^^ `self` is a `&` reference, so it cannot be borrowed as mutable\n  |\nhelp: consider changing this to be a mutable reference\n  |\n6 |     fn adicionar(&mut self, quantidade: u32) {\n  |                   +++\n\nwarning: variable does not need to be mutable\n  --> src/main.rs:16:9\n   |\n16 |     let mut inv = Inventario { itens: Vec::new() };\n   |         ----^^^\n   |         |\n   |         help: remove this `mut`\n   |\n   = note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default\n\nerror: aborting due to 1 previous error; 1 warning emitted\n\nFor more information about this error, try `rustc --explain E0596`."
      }
     },
     "codigo": {
      "inicial": "struct Inventario {\n    itens: Vec<u32>,\n}\n\nimpl Inventario {\n    fn adicionar(&self, quantidade: u32) {\n        self.itens.push(quantidade);\n    }\n\n    fn total(&self) -> u32 {\n        self.itens.iter().sum()\n    }\n}\n",
      "oculto": "\nfn main() {\n    let mut inv = Inventario { itens: Vec::new() };\n    inv.adicionar(4);\n    inv.adicionar(6);\n    assert_eq!(inv.total(), 10, \"HERMIT_FALHA:total\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "struct Inventario {\n    itens: Vec<u32>,\n}\n\nimpl Inventario {\n    fn adicionar(&mut self, quantidade: u32) { // &mut self: o método altera o inventário\n        self.itens.push(quantidade);\n    }\n\n    fn total(&self) -> u32 { // &self basta: só lê\n        self.itens.iter().sum()\n    }\n}\n"
     }
    },
    {
     "id": "assembly-texto",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Etiqueta de setor",
      "en": "Sector label"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "Cada setor precisa de uma etiqueta como B-12: nome, hífen e número.",
       "en": "Each sector needs a label like B-12: name, hyphen and number."
      },
      {
       "pt": "A rotina tenta juntar tudo com +, como se fossem números.",
       "en": "The routine tries to join everything with +, as if they were numbers."
      }
     ],
     "objetivo": {
      "pt": "etiqueta(\"B\", 12) deve devolver a String \"B-12\".",
      "en": "etiqueta(\"B\", 12) must return the String \"B-12\"."
     },
     "estado": {
      "antes": {
       "pt": "Etiquetadora: sem saber montar o texto.",
       "en": "Labeler: unable to build the text."
      },
      "depois": {
       "pt": "Etiquetadora: imprimindo B-12.",
       "en": "Labeler: printing B-12."
      }
     },
     "pistas": [
      {
       "pt": "O resultado é uma String nova, montada com partes.",
       "en": "The result is a new String, built from parts."
      },
      {
       "pt": "format! funciona como println!, mas devolve a String em vez de imprimir.",
       "en": "format! works like println!, but returns the String instead of printing."
      },
      {
       "pt": "Troque a linha 2 por format!(\"{setor}-{numero}\")",
       "en": "Replace line 2 with format!(\"{setor}-{numero}\")"
      }
     ],
     "solucaoComentario": {
      "pt": "format! cria uma String nova, dona da sua memória, e aceita textos e números juntos.",
      "en": "format! creates a new String that owns its memory, and accepts text and numbers together."
     },
     "falhas": {
      "etiqueta": {
       "pt": "etiqueta(\"B\", 12) não deu \"B-12\".",
       "en": "etiqueta(\"B\", 12) did not give \"B-12\"."
      },
      "outra": {
       "pt": "etiqueta(\"Gerador\", 3) não deu \"Gerador-3\".",
       "en": "etiqueta(\"Gerador\", 3) did not give \"Gerador-3\"."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O que aparece?",
       "en": "What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Setor B, módulo 7",
        "en": "Setor B, módulo 7",
        "certa": true
       },
       {
        "pt": "Setor, módulo 7",
        "en": "Setor, módulo 7"
       }
      ],
      "explicacao": {
       "pt": "push_str acrescenta à String que tem mut; format! monta uma nova a partir dela.",
       "en": "push_str appends to the String that has mut; format! builds a new one from it."
      },
      "codigo": "fn main() {\n    let mut nome = String::from(\"Setor\");\n    nome.push_str(\" B\");\n    let completo = format!(\"{nome}, módulo {}\", 7);\n    println!(\"{completo}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "Setor B, módulo 7"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre setor + \"-\" + numero?",
       "en": "What does the compiler say about setor + \"-\" + numero?"
      },
      "opcoes": [
       {
        "pt": "Que não dá para somar dois &str com +.",
        "en": "That two &str cannot be added with +.",
        "certa": true
       },
       {
        "pt": "Nada; devolve B-12.",
        "en": "Nothing; it returns B-12."
       }
      ],
      "explicacao": {
       "pt": "&str é um empréstimo de texto, não é dono de memória para crescer. Para montar texto novo, use format!.",
       "en": "&str borrows text, it does not own memory to grow. To build new text, use format!."
      },
      "codigo": "fn etiqueta(setor: &str, numero: u32) -> String {\n    setor + \"-\" + numero\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0369]: cannot add `&str` to `&str`\n --> src/main.rs:2:11\n  |\n2 |     setor + \"-\" + numero\n  |     ----- ^ --- &str\n  |     |     |\n  |     |     `+` cannot be used to concatenate two `&str` strings\n  |     &str\n  |\n  = note: string concatenation requires an owned `String` on the left\nhelp: create an owned `String` from a string reference\n  |\n2 |     setor.to_owned() + \"-\" + numero\n  |          +++++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0369`."
      }
     },
     "codigo": {
      "inicial": "fn etiqueta(setor: &str, numero: u32) -> String {\n    setor + \"-\" + numero\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(etiqueta(\"B\", 12), \"B-12\", \"HERMIT_FALHA:etiqueta\");\n    assert_eq!(etiqueta(\"Gerador\", 3), \"Gerador-3\", \"HERMIT_FALHA:outra\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn etiqueta(setor: &str, numero: u32) -> String {\n    format!(\"{setor}-{numero}\") // format! monta uma String nova\n}\n"
     }
    },
    {
     "id": "assembly-desafio",
     "tipo": "desafio",
     "personagem": "torque",
     "titulo": {
      "pt": "Desafio: o resumo da máquina",
      "en": "Challenge: the machine summary"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "Cada máquina da montagem tem nome e estado: ligada, desligada ou em falha com um código.",
       "en": "Each assembly machine has a name and a state: on, off or failed with a code."
      },
      {
       "pt": "O painel precisa de uma frase curta por máquina. Struct, enum, match e método, tudo junto.",
       "en": "The panel needs one short sentence per machine. Struct, enum, match and method, all together."
      }
     ],
     "objetivo": {
      "pt": "resumo deve devolver \"Nome: ligada\", \"Nome: desligada\" ou \"Nome: falha N\".",
      "en": "resumo must return \"Name: ligada\", \"Name: desligada\" or \"Name: falha N\"."
     },
     "estado": {
      "antes": {
       "pt": "Painel da montagem: sem resumo.",
       "en": "Assembly panel: no summary."
      },
      "depois": {
       "pt": "Painel: Prensa ligada, Esteira desligada, Forno em falha 7.",
       "en": "Panel: Press on, Belt off, Oven failed with 7."
      }
     },
     "pistas": [
      {
       "pt": "Use match self.estado com um braço para cada variante.",
       "en": "Use match self.estado with one arm per variant."
      },
      {
       "pt": "No braço Estado::Falha(codigo), o codigo vem de dentro da variante.",
       "en": "In the Estado::Falha(codigo) arm, codigo comes out of the variant."
      },
      {
       "pt": "Monte o texto com format!(\"{}: {}\", self.nome, situacao).",
       "en": "Build the text with format!(\"{}: {}\", self.nome, situacao)."
      }
     ],
     "solucaoComentario": {
      "pt": "O match obriga a tratar todas as variantes. Se amanhã surgir Estado::Manutencao, o compilador aponta cada lugar que precisa mudar.",
      "en": "match forces you to handle every variant. If Estado::Manutencao appears tomorrow, the compiler points to every place that must change."
     },
     "falhas": {
      "ligada": {
       "pt": "O resumo da máquina ligada não confere.",
       "en": "The summary of the running machine does not match."
      },
      "desligada": {
       "pt": "O resumo da máquina desligada não confere.",
       "en": "The summary of the stopped machine does not match."
      },
      "falha": {
       "pt": "O resumo da máquina em falha precisa trazer o código.",
       "en": "The summary of the failed machine must include the code."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Este match esqueceu a variante Falha. O que acontece?",
       "en": "This match forgot the Falha variant. What happens?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Não compila: o match precisa cobrir todas as variantes.",
        "en": "It does not compile: match must cover every variant.",
        "certa": true
       },
       {
        "pt": "Compila e mostra uma linha vazia.",
        "en": "It compiles and shows an empty line."
       },
       {
        "pt": "Compila e para com pânico ao chegar em Falha.",
        "en": "It compiles and panics when it reaches Falha."
       }
      ],
      "explicacao": {
       "pt": "É o erro E0004: o compilador lista a variante que ficou de fora antes de o programa rodar.",
       "en": "It is error E0004: the compiler lists the missing variant before the program runs."
      },
      "codigo": "enum Estado {\n    Ligada,\n    Desligada,\n    Falha(u32),\n}\n\nfn texto(estado: Estado) -> &'static str {\n    match estado {\n        Estado::Ligada => \"ligada\",\n        Estado::Desligada => \"desligada\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", texto(Estado::Falha(7)));\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0004]: non-exhaustive patterns: `Estado::Falha(_)` not covered\n  --> src/main.rs:8:11\n   |\n 8 |     match estado {\n   |           ^^^^^^ pattern `Estado::Falha(_)` not covered\n   |\nnote: `Estado` defined here\n  --> src/main.rs:1:6\n   |\n 1 | enum Estado {\n   |      ^^^^^^\n...\n 4 |     Falha(u32),\n   |     ----- not covered\n   = note: the matched value is of type `Estado`\nhelp: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown\n   |\n10 ~         Estado::Desligada => \"desligada\",\n11 ~         Estado::Falha(_) => todo!(),\n   |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0004`."
      }
     },
     "codigo": {
      "inicial": "enum Estado {\n    Ligada,\n    Desligada,\n    Falha(u32),\n}\n\nstruct Maquina {\n    nome: String,\n    estado: Estado,\n}\n\nimpl Maquina {\n    fn resumo(&self) -> String {\n        // \"Prensa: ligada\", \"Prensa: desligada\" ou \"Prensa: falha 7\"\n        String::new()\n    }\n}\n",
      "oculto": "\nfn main() {\n    let a = Maquina { nome: String::from(\"Prensa\"), estado: Estado::Ligada };\n    let b = Maquina { nome: String::from(\"Esteira\"), estado: Estado::Desligada };\n    let c = Maquina { nome: String::from(\"Forno\"), estado: Estado::Falha(7) };\n    assert_eq!(a.resumo(), \"Prensa: ligada\", \"HERMIT_FALHA:ligada\");\n    assert_eq!(b.resumo(), \"Esteira: desligada\", \"HERMIT_FALHA:desligada\");\n    assert_eq!(c.resumo(), \"Forno: falha 7\", \"HERMIT_FALHA:falha\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "enum Estado {\n    Ligada,\n    Desligada,\n    Falha(u32),\n}\n\nstruct Maquina {\n    nome: String,\n    estado: Estado,\n}\n\nimpl Maquina {\n    fn resumo(&self) -> String {\n        let situacao = match self.estado { // o match cobre todas as variantes\n            Estado::Ligada => String::from(\"ligada\"),\n            Estado::Desligada => String::from(\"desligada\"),\n            Estado::Falha(codigo) => format!(\"falha {codigo}\"),\n        };\n        format!(\"{}: {}\", self.nome, situacao)\n    }\n}\n"
     }
    }
   ]
  },
  {
   "id": "protocols",
   "numero": 8,
   "ato": 3,
   "nome": {
    "pt": "Protocols",
    "en": "Protocols"
   },
   "tema": {
    "pt": "Traits, generics e iteradores",
    "en": "Traits, generics and iterators"
   },
   "cena": "protocols",
   "missoes": [
    {
     "id": "protocols-traits",
     "tipo": "licao",
     "personagem": "echo",
     "titulo": {
      "pt": "Protocolos com trait",
      "en": "Protocols with trait"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Uma trait é um protocolo: uma lista de métodos que um tipo promete ter. Todo Sensor sabe ler(). Cada tipo implementa do seu jeito com impl Sensor for Tipo.",
        "en": "A trait is a protocol: a list of methods a type promises to have. Every Sensor knows how to ler(). Each type implements it its own way with impl Sensor for Type."
       },
       "codigo": "trait Sensor {\n    fn ler(&self) -> f64;\n}\n\nstruct Termometro {\n    celsius: f64,\n}\n\nimpl Sensor for Termometro {\n    fn ler(&self) -> f64 {\n        self.celsius\n    }\n}\n\nfn main() {\n    let t = Termometro { celsius: 21.5 };\n    println!(\"Leitura: {}\", t.ler());\n}",
       "saida": "Leitura: 21.5"
      },
      {
       "texto": {
        "pt": "Generics deixam uma função servir para vários tipos. <T: PartialOrd> diz: qualquer T, desde que saiba se comparar. Isso é um limite de trait (trait bound).",
        "en": "Generics let one function work for many types. <T: PartialOrd> says: any T, as long as it can be compared. That is a trait bound."
       },
       "palpite": {
        "erradas": [
         "3 2.5",
         "9 1.0"
        ],
        "porque": {
         "pt": "A mesma função compara inteiros e números com casas decimais: 9 é maior que 3, e 2.5 é maior que 1.0.",
         "en": "The same function compares integers and decimals: 9 is greater than 3, and 2.5 is greater than 1.0."
        }
       },
       "codigo": "fn maior<T: PartialOrd>(a: T, b: T) -> T {\n    if a > b { a } else { b }\n}\n\nfn main() {\n    println!(\"{} {}\", maior(3, 9), maior(2.5, 1.0));\n}",
       "saida": "9 2.5"
      },
      {
       "texto": {
        "pt": "Iteradores percorrem coleções em etapas: filter deixa passar só o que atende à condição, map transforma cada item, sum e count fecham a conta. O |x| ... é uma closure, uma pequena função sem nome.",
        "en": "Iterators walk collections in steps: filter keeps only what meets a condition, map transforms each item, sum and count finish the job. The |x| ... is a closure, a small unnamed function."
       },
       "codigo": "fn main() {\n    let leituras = [12, 55, 70, 30];\n    let altas: Vec<u32> = leituras.iter().filter(|&&x| x > 50).copied().collect();\n    let dobradas: Vec<u32> = leituras.iter().map(|x| x * 2).collect();\n    println!(\"{:?} {:?}\", altas, dobradas);\n}",
       "saida": "[55, 70] [24, 110, 140, 60]"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que aparece?",
       "en": "What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "21",
        "en": "21"
       },
       {
        "pt": "24",
        "en": "24",
        "certa": true
       },
       {
        "pt": "[5, 8, 11]",
        "en": "[5, 8, 11]"
       }
      ],
      "explicacao": {
       "pt": "map soma 1 a cada leitura (5, 8, 11) e sum junta tudo: 24.",
       "en": "map adds 1 to each reading (5, 8, 11) and sum adds them up: 24."
      },
      "codigo": "fn main() {\n    let leituras = [4, 7, 10];\n    let total: u32 = leituras.iter().map(|x| x + 1).sum();\n    println!(\"{total}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "24"
      }
     }
    },
    {
     "id": "protocols-closures",
     "tipo": "licao",
     "personagem": "echo",
     "titulo": {
      "pt": "Closures e iteradores com calma",
      "en": "Closures and iterators, slowly"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Uma closure é uma função pequena, sem nome, escrita na hora. |x: i32| x * 2 recebe x e devolve o dobro. Dá para guardar numa variável e chamar como uma função.",
        "en": "A closure is a small function without a name, written on the spot. |x: i32| x * 2 takes x and returns double. You can store it in a variable and call it like a function."
       },
       "codigo": "fn main() {\n    let dobro = |x: i32| x * 2;\n    let calibrar = |leitura: i32| leitura + 5;\n    println!(\"{} e {}\", dobro(21), calibrar(40));\n}",
       "saida": "42 e 45"
      },
      {
       "texto": {
        "pt": ".iter() começa a percorrer uma lista. Nada é calculado até uma etapa final, como sum (soma) ou count (conta quantos).",
        "en": ".iter() starts walking through a list. Nothing is computed until a final step, such as sum or count."
       },
       "palpite": {
        "erradas": [
         "168 leituras, total 4",
         "4 leituras, total 12557031"
        ],
        "porque": {
         "pt": "count conta os itens da lista (4) e sum soma os valores (12 + 55 + 70 + 31 = 168).",
         "en": "count counts the items in the list (4) and sum adds the values (12 + 55 + 70 + 31 = 168)."
        }
       },
       "codigo": "fn main() {\n    let leituras = vec![12, 55, 70, 31];\n    let total: i32 = leituras.iter().sum();\n    let quantas = leituras.iter().count();\n    println!(\"{quantas} leituras, total {total}\");\n}",
       "saida": "4 leituras, total 168"
      },
      {
       "texto": {
        "pt": "filter deixa passar só os itens que atendem à condição, e map transforma cada item. collect junta o resultado numa lista nova. Dentro do filter, *x lê o valor do item que está passando.",
        "en": "filter lets through only the items that meet the condition, and map transforms each item. collect gathers the result into a new list. Inside filter, *x reads the value of the item passing by."
       },
       "codigo": "fn main() {\n    let leituras = vec![12, 55, 70, 31];\n    let altas: Vec<i32> = leituras.into_iter().filter(|x| *x > 50).map(|x| x * 10).collect();\n    println!(\"{altas:?}\");\n}",
       "saida": "[550, 700]"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que este programa escreve?",
       "en": "What does this program print?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "3",
        "en": "3",
        "certa": true
       },
       {
        "pt": "4",
        "en": "4"
       }
      ],
      "explicacao": {
       "pt": "map dobra tudo: 6, 16, 4 e 10. filter deixa passar os maiores que 5: 6, 16 e 10. count conta 3.",
       "en": "map doubles everything: 6, 16, 4 and 10. filter lets through those greater than 5: 6, 16 and 10. count counts 3."
      },
      "codigo": "fn main() {\n    let pecas = vec![3, 8, 2, 5];\n    let n = pecas.iter().map(|x| x * 2).filter(|x| *x > 5).count();\n    println!(\"{n}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "3"
      }
     }
    },
    {
     "id": "protocols-treino",
     "tipo": "guiado",
     "personagem": "rivet",
     "titulo": {
      "pt": "Treino: protocolos e filtros",
      "en": "Practice: protocols and filters"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Vamos ligar um sensor ao protocolo e filtrar leituras, em passos curtos.",
       "en": "Let us connect a sensor to the protocol and filter readings, in short steps."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o termômetro seguir o protocolo Sensor e escrever \"termômetro: 21\".",
        "en": "Fill in so the thermometer follows the Sensor protocol and prints \"termômetro: 21\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "Sensor",
          "Termometro",
          "trait"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "self.graus",
          "graus",
          "self.graus + 1"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "impl Sensor for Termometro quer dizer: o termômetro cumpre o protocolo Sensor. Dentro do método, os campos são lidos com self.",
        "en": "impl Sensor for Termometro means: the thermometer fulfills the Sensor protocol. Inside the method, fields are read with self."
       },
       "codigo": "trait Sensor {\n    fn ler(&self) -> i32;\n}\n\nstruct Termometro {\n    graus: i32,\n}\n\nimpl __0__ for Termometro {\n    fn ler(&self) -> i32 {\n        __1__\n    }\n}\n\nfn main() {\n    let t = Termometro { graus: 21 };\n    println!(\"termômetro: {}\", t.ler());\n}",
       "saida": "termômetro: 21"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para somar só as leituras acima de 50: \"soma das altas: 125\".",
        "en": "Fill in to add only the readings above 50: \"soma das altas: 125\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "filter",
          "map"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "sum",
          "count"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "filter escolhe quais itens passam (55 e 70) e sum soma o que passou. count só diria quantos passaram.",
        "en": "filter picks which items pass (55 and 70) and sum adds what passed. count would only say how many passed."
       },
       "codigo": "fn main() {\n    let leituras = vec![12, 55, 70, 31];\n    let soma: i32 = leituras.into_iter().__0__(|x| *x > 50).__1__();\n    println!(\"soma das altas: {soma}\");\n}",
       "saida": "soma das altas: 125"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para dobrar as leituras e depois somar: \"[8, 18, 30] somam 56\".",
        "en": "Put in order to double the readings and then add them: \"[8, 18, 30] somam 56\"."
       },
       "explicacao": {
        "pt": "Cada linha usa o resultado da anterior: a lista, a lista dobrada, a soma e por fim a mensagem.",
        "en": "Each line uses the result of the previous one: the list, the doubled list, the sum and finally the message."
       },
       "prefixo": "fn main() {",
       "linhas": [
        "    let leituras = vec![4, 9, 15];",
        "    let dobradas: Vec<i32> = leituras.iter().map(|x| x * 2).collect();",
        "    let total: i32 = dobradas.iter().sum();",
        "    println!(\"{dobradas:?} somam {total}\");"
       ],
       "ordem": [
        2,
        3,
        1,
        0
       ],
       "sufixo": "}",
       "saida": "[8, 18, 30] somam 56"
      }
     ]
    },
    {
     "id": "protocols-sensor",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Sensor fora do protocolo",
      "en": "Sensor outside the protocol"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O painel tira a média de qualquer coisa que cumpra o protocolo Sensor.",
       "en": "The panel averages anything that follows the Sensor protocol."
      },
      {
       "pt": "O termômetro já cumpre. O barômetro novo ainda não.",
       "en": "The thermometer already does. The new barometer does not yet."
      }
     ],
     "objetivo": {
      "pt": "painel deve devolver 25.0, a média do termômetro (20.0) e do barômetro (30.0). O barômetro lê o campo pressao.",
      "en": "painel must return 25.0, the average of the thermometer (20.0) and the barometer (30.0). The barometer reads its pressao field."
     },
     "estado": {
      "antes": {
       "pt": "Rede de sensores: barômetro desconectado.",
       "en": "Sensor network: barometer disconnected."
      },
      "depois": {
       "pt": "Rede de sensores: termômetro e barômetro no mesmo protocolo. Média 25.",
       "en": "Sensor network: thermometer and barometer on the same protocol. Average 25."
      }
     },
     "pistas": [
      {
       "pt": "Não mexa em ler_valor: o barômetro é que precisa entrar no protocolo.",
       "en": "Do not touch ler_valor: the barometer is what must join the protocol."
      },
      {
       "pt": "Copie o bloco impl Sensor for Termometro e adapte.",
       "en": "Copy the impl Sensor for Termometro block and adapt it."
      },
      {
       "pt": "impl Sensor for Barometro { fn ler(&self) -> f64 { self.pressao } }",
       "en": "impl Sensor for Barometro { fn ler(&self) -> f64 { self.pressao } }"
      }
     ],
     "solucaoComentario": {
      "pt": "Com a implementação, o barômetro cumpre o protocolo e funciona em qualquer função que aceite um Sensor, sem mudar o painel.",
      "en": "With the implementation, the barometer follows the protocol and works in any function that accepts a Sensor, without changing the panel."
     },
     "falhas": {
      "media": {
       "pt": "A média do painel não é 25.0.",
       "en": "The panel average is not 25.0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "A trait tem um método descrever com corpo pronto. Higrometro só implementa ler. Compila?",
       "en": "The trait has a descrever method with a ready body. Higrometro only implements ler. Does it compile?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim: descrever tem implementação padrão e usa ler.",
        "en": "Yes: descrever has a default implementation that uses ler.",
        "certa": true
       },
       {
        "pt": "Não: quem implementa uma trait precisa escrever todos os métodos dela.",
        "en": "No: whoever implements a trait must write every single one of its methods."
       }
      ],
      "explicacao": {
       "pt": "Traits podem trazer métodos padrão. Quem implementa só precisa fornecer o que falta.",
       "en": "Traits can carry default methods. Implementers only provide what is missing."
      },
      "codigo": "trait Sensor {\n    fn ler(&self) -> f64;\n    fn descrever(&self) -> String {\n        format!(\"leitura: {}\", self.ler())\n    }\n}\n\nstruct Higrometro {\n    umidade: f64,\n}\n\nimpl Sensor for Higrometro {\n    fn ler(&self) -> f64 {\n        self.umidade\n    }\n}\n\nfn main() {\n    let h = Higrometro { umidade: 0.4 };\n    println!(\"{}\", h.descrever());\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "leitura: 0.4"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que ler_valor(&b) não compila?",
       "en": "Why does ler_valor(&b) not compile?"
      },
      "opcoes": [
       {
        "pt": "Porque Barometro não implementa a trait Sensor.",
        "en": "Because Barometro does not implement the Sensor trait.",
        "certa": true
       },
       {
        "pt": "Porque pressao é f64 e a função só aceita números inteiros.",
        "en": "Because pressao is f64 and the function only accepts whole numbers."
       }
      ],
      "explicacao": {
       "pt": "ler_valor exige S: Sensor. O diagnóstico (trait bound not satisfied) diz qual tipo não cumpre o protocolo.",
       "en": "ler_valor requires S: Sensor. The diagnostic (trait bound not satisfied) says which type does not follow the protocol."
      },
      "codigo": "trait Sensor {\n    fn ler(&self) -> f64;\n}\n\nstruct Termometro {\n    celsius: f64,\n}\n\nstruct Barometro {\n    pressao: f64,\n}\n\nimpl Sensor for Termometro {\n    fn ler(&self) -> f64 {\n        self.celsius\n    }\n}\n\nfn ler_valor<S: Sensor>(sensor: &S) -> f64 {\n    sensor.ler()\n}\n\nfn painel() -> f64 {\n    let t = Termometro { celsius: 20.0 };\n    let b = Barometro { pressao: 30.0 };\n    (ler_valor(&t) + ler_valor(&b)) / 2.0\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0277]: the trait bound `Barometro: Sensor` is not satisfied\n  --> src/main.rs:26:32\n   |\n26 |     (ler_valor(&t) + ler_valor(&b)) / 2.0\n   |                      --------- ^^ unsatisfied trait bound\n   |                      |\n   |                      required by a bound introduced by this call\n   |\nhelp: the trait `Sensor` is not implemented for `Barometro`\n  --> src/main.rs:9:1\n   |\n 9 | struct Barometro {\n   | ^^^^^^^^^^^^^^^^\nhelp: the trait `Sensor` is implemented for `Termometro`\n  --> src/main.rs:13:1\n   |\n13 | impl Sensor for Termometro {\n   | ^^^^^^^^^^^^^^^^^^^^^^^^^^\nnote: required by a bound in `ler_valor`\n  --> src/main.rs:19:17\n   |\n19 | fn ler_valor<S: Sensor>(sensor: &S) -> f64 {\n   |                 ^^^^^^ required by this bound in `ler_valor`\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0277`."
      }
     },
     "codigo": {
      "inicial": "trait Sensor {\n    fn ler(&self) -> f64;\n}\n\nstruct Termometro {\n    celsius: f64,\n}\n\nstruct Barometro {\n    pressao: f64,\n}\n\nimpl Sensor for Termometro {\n    fn ler(&self) -> f64 {\n        self.celsius\n    }\n}\n\nfn ler_valor<S: Sensor>(sensor: &S) -> f64 {\n    sensor.ler()\n}\n\nfn painel() -> f64 {\n    let t = Termometro { celsius: 20.0 };\n    let b = Barometro { pressao: 30.0 };\n    (ler_valor(&t) + ler_valor(&b)) / 2.0\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(painel(), 25.0, \"HERMIT_FALHA:media\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "trait Sensor {\n    fn ler(&self) -> f64;\n}\n\nstruct Termometro {\n    celsius: f64,\n}\n\nstruct Barometro {\n    pressao: f64,\n}\n\nimpl Sensor for Termometro {\n    fn ler(&self) -> f64 {\n        self.celsius\n    }\n}\n\n// o barômetro passa a cumprir o mesmo protocolo\nimpl Sensor for Barometro {\n    fn ler(&self) -> f64 {\n        self.pressao\n    }\n}\n\nfn ler_valor<S: Sensor>(sensor: &S) -> f64 {\n    sensor.ler()\n}\n\nfn painel() -> f64 {\n    let t = Termometro { celsius: 20.0 };\n    let b = Barometro { pressao: 30.0 };\n    (ler_valor(&t) + ler_valor(&b)) / 2.0\n}\n"
     }
    },
    {
     "id": "protocols-generico",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Comparador genérico",
      "en": "Generic comparator"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "Uma única função maior deve servir para inteiros, decimais e textos.",
       "en": "A single maior function must work for integers, decimals and text."
      },
      {
       "pt": "Mas nem todo tipo sabe se comparar.",
       "en": "But not every type knows how to be compared."
      }
     ],
     "objetivo": {
      "pt": "maior deve funcionar para qualquer tipo que possa ser comparado com >.",
      "en": "maior must work for any type that can be compared with >."
     },
     "estado": {
      "antes": {
       "pt": "Comparador: não sabe se pode comparar T.",
       "en": "Comparator: unsure whether it can compare T."
      },
      "depois": {
       "pt": "Comparador: funcionando com números e textos.",
       "en": "Comparator: working with numbers and text."
      }
     },
     "pistas": [
      {
       "pt": "A função precisa prometer só tipos que sabem se comparar.",
       "en": "The function must promise only types that can be compared."
      },
      {
       "pt": "PartialOrd é a trait da comparação com < e >.",
       "en": "PartialOrd is the trait for comparing with < and >."
      },
      {
       "pt": "fn maior<T: PartialOrd>(a: T, b: T) -> T",
       "en": "fn maior<T: PartialOrd>(a: T, b: T) -> T"
      }
     ],
     "solucaoComentario": {
      "pt": "O limite T: PartialOrd é o contrato: quem chamar com um tipo que não se compara recebe o erro na chamada, não dentro da função.",
      "en": "The T: PartialOrd bound is the contract: a caller with a non-comparable type gets the error at the call, not inside the function."
     },
     "falhas": {
      "inteiros": {
       "pt": "maior(3, 9) não deu 9.",
       "en": "maior(3, 9) did not give 9."
      },
      "decimais": {
       "pt": "maior(2.5, 1.0) não deu 2.5.",
       "en": "maior(2.5, 1.0) did not give 2.5."
      },
      "texto": {
       "pt": "maior(\"ENG\", \"ROT\") não deu \"ROT\".",
       "en": "maior(\"ENG\", \"ROT\") did not give \"ROT\"."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "mostrar<T> imprime valor com {}. Compila sem limite?",
       "en": "mostrar<T> prints valor with {}. Does it compile without a bound?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: todo tipo em Rust já sabe se mostrar com {}, então T não precisa de nenhum limite.",
        "en": "Yes: every type in Rust already knows how to print itself with {}, so T needs no bound."
       },
       {
        "pt": "Não: T precisaria de std::fmt::Display para ser impresso com {}.",
        "en": "No: T would need std::fmt::Display to be printed with {}.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Tudo o que a função faz com T precisa estar prometido no limite.",
       "en": "Everything the function does with T must be promised in the bound."
      },
      "codigo": "fn mostrar<T>(valor: T) {\n    println!(\"{}\", valor);\n}\n\nfn main() {\n    mostrar(5);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0277]: `T` doesn't implement `std::fmt::Display`\n --> src/main.rs:2:20\n  |\n2 |     println!(\"{}\", valor);\n  |               --   ^^^^^ `T` cannot be formatted with the default formatter\n  |               |\n  |               required by this formatting parameter\n  |\n  = note: in format strings you may be able to use `{:?}` (or {:#?} for pretty-print) instead\nhelp: consider restricting type parameter `T` with trait `Display`\n  |\n1 | fn mostrar<T: std::fmt::Display>(valor: T) {\n  |             +++++++++++++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0277`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre a > b?",
       "en": "What does the compiler say about a > b?"
      },
      "opcoes": [
       {
        "pt": "Nada: compila, porque todo tipo em Rust já pode ser comparado com > e com <.",
        "en": "Nothing: it compiles, because every type in Rust can already be compared with > and <."
       },
       {
        "pt": "Que T pode ser um tipo que não sabe se comparar; é preciso um limite.",
        "en": "That T might be a type that cannot be compared; a bound is needed.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O compilador confere a função genérica uma vez, para todo T. A ajuda sugere restringir T com PartialOrd.",
       "en": "The compiler checks the generic function once, for every T. The help suggests restricting T with PartialOrd."
      },
      "codigo": "fn maior<T>(a: T, b: T) -> T {\n    if a > b {\n        a\n    } else {\n        b\n    }\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0369]: binary operation `>` cannot be applied to type `T`\n --> src/main.rs:2:10\n  |\n2 |     if a > b {\n  |        - ^ - T\n  |        |\n  |        T\n  |\nhelp: consider restricting type parameter `T` with trait `PartialOrd`\n  |\n1 | fn maior<T: std::cmp::PartialOrd>(a: T, b: T) -> T {\n  |           ++++++++++++++++++++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0369`."
      }
     },
     "codigo": {
      "inicial": "fn maior<T>(a: T, b: T) -> T {\n    if a > b {\n        a\n    } else {\n        b\n    }\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(maior(3, 9), 9, \"HERMIT_FALHA:inteiros\");\n    assert_eq!(maior(2.5, 1.0), 2.5, \"HERMIT_FALHA:decimais\");\n    assert_eq!(maior(\"ENG\", \"ROT\"), \"ROT\", \"HERMIT_FALHA:texto\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// T: PartialOrd diz que T precisa saber se comparar com >\nfn maior<T: PartialOrd>(a: T, b: T) -> T {\n    if a > b {\n        a\n    } else {\n        b\n    }\n}\n"
     }
    },
    {
     "id": "protocols-iteradores",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "Filtro invertido",
      "en": "Reversed filter"
     },
     "falhaInicial": "resultado",
     "xp": 40,
     "briefing": [
      {
       "pt": "O alarme soma só as leituras acima de 50.",
       "en": "The alarm adds up only the readings above 50."
      },
      {
       "pt": "O total está saindo baixo demais.",
       "en": "The total is coming out too low."
      }
     ],
     "objetivo": {
      "pt": "soma_alta deve somar só as leituras maiores que 50.",
      "en": "soma_alta must add only the readings greater than 50."
     },
     "estado": {
      "antes": {
       "pt": "Alarme: somando as leituras erradas.",
       "en": "Alarm: adding the wrong readings."
      },
      "depois": {
       "pt": "Alarme: somando as leituras altas (125).",
       "en": "Alarm: adding the high readings (125)."
      }
     },
     "pistas": [
      {
       "pt": "Compila e roda: o problema é a condição.",
       "en": "It compiles and runs: the problem is the condition."
      },
      {
       "pt": "filter mantém os itens para os quais a closure devolve true.",
       "en": "filter keeps the items for which the closure returns true."
      },
      {
       "pt": "Troque x < 50 por x > 50.",
       "en": "Change x < 50 to x > 50."
      }
     ],
     "solucaoComentario": {
      "pt": "filter recebe uma closure que decide quem passa. O |&&x| desembrulha a referência que o iterador entrega.",
      "en": "filter takes a closure that decides who passes. The |&&x| unwraps the reference the iterator hands over."
     },
     "falhas": {
      "soma": {
       "pt": "A soma de [12, 55, 70, 30] não deu 125.",
       "en": "The sum of [12, 55, 70, 30] was not 125."
      },
      "nenhuma": {
       "pt": "Sem leituras altas, a soma devia ser 0.",
       "en": "With no high readings, the sum should be 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Trocando sum por count, o que aparece?",
       "en": "Swapping sum for count, what appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "2",
        "en": "2",
        "certa": true
       },
       {
        "pt": "125",
        "en": "125"
       }
      ],
      "explicacao": {
       "pt": "count conta quantos itens passaram pelo filtro: 55 e 70.",
       "en": "count counts how many items passed the filter: 55 and 70."
      },
      "codigo": "fn main() {\n    let leituras = [12, 55, 70, 30];\n    let quantas = leituras.iter().filter(|&&x| x > 50).count();\n    println!(\"{quantas}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "2"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que aparece para [12, 55, 70, 30]?",
       "en": "What appears for [12, 55, 70, 30]?"
      },
      "opcoes": [
       {
        "pt": "125",
        "en": "125"
       },
       {
        "pt": "42",
        "en": "42",
        "certa": true
       },
       {
        "pt": "167",
        "en": "167"
       }
      ],
      "explicacao": {
       "pt": "O filtro deixa passar x < 50: 12 + 30 = 42. É o oposto do pedido.",
       "en": "The filter keeps x < 50: 12 + 30 = 42. The opposite of what was asked."
      },
      "codigo": "fn soma_alta(leituras: &[u32]) -> u32 {\n    leituras.iter().filter(|&&x| x < 50).sum()\n}\n\nfn main() {\n    println!(\"{}\", soma_alta(&[12, 55, 70, 30]));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "42"
      }
     },
     "codigo": {
      "inicial": "fn soma_alta(leituras: &[u32]) -> u32 {\n    leituras.iter().filter(|&&x| x < 50).sum()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(soma_alta(&[12, 55, 70, 30]), 125, \"HERMIT_FALHA:soma\");\n    assert_eq!(soma_alta(&[10, 20]), 0, \"HERMIT_FALHA:nenhuma\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn soma_alta(leituras: &[u32]) -> u32 {\n    leituras.iter().filter(|&&x| x > 50).sum() // só as leituras acima de 50 passam\n}\n"
     }
    },
    {
     "id": "protocols-desafio",
     "tipo": "desafio",
     "personagem": "echo",
     "titulo": {
      "pt": "Desafio: qualquer medidor",
      "en": "Challenge: any gauge"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "Termômetros e manômetros falam a mesma língua: o trait Medidor. Quero somar qualquer grupo de medidores com uma função só.",
       "en": "Thermometers and pressure gauges speak the same language: the Medidor trait. I want to add up any group of gauges with a single function."
      },
      {
       "pt": "Depois, quero filtrar as leituras acima de um limite.",
       "en": "Then I want to filter the readings above a limit."
      }
     ],
     "objetivo": {
      "pt": "total deve somar medir() de todos os medidores, de qualquer tipo que implemente Medidor; acima deve devolver só os valores maiores que o limite.",
      "en": "total must add medir() of all gauges, of any type that implements Medidor; acima must return only the values above the limit."
     },
     "estado": {
      "antes": {
       "pt": "Central de medidas: soma zerada, filtro vazio.",
       "en": "Measurement hub: sum at zero, empty filter."
      },
      "depois": {
       "pt": "Central: 55 nos termômetros, 80 nos manômetros, alertas 60 e 70.",
       "en": "Hub: 55 on thermometers, 80 on gauges, alerts 60 and 70."
      }
     },
     "pistas": [
      {
       "pt": "total já recebe uma fatia de T: Medidor, então pode chamar m.medir() em cada item.",
       "en": "total already receives a slice of T: Medidor, so it can call m.medir() on each item."
      },
      {
       "pt": "medidores.iter().map(|m| m.medir()).sum() faz a soma em uma linha.",
       "en": "medidores.iter().map(|m| m.medir()).sum() adds them in one line."
      },
      {
       "pt": "Em acima: valores.iter().copied().filter(|v| *v > limite).collect().",
       "en": "In acima: valores.iter().copied().filter(|v| *v > limite).collect()."
      }
     ],
     "solucaoComentario": {
      "pt": "O genérico com trait escreve a regra uma vez para todos os tipos, e o iterador com closure lê o limite de fora sem precisar de laço.",
      "en": "The generic with a trait writes the rule once for every type, and the iterator with a closure reads the limit from outside without a loop."
     },
     "falhas": {
      "total": {
       "pt": "A soma dos termômetros não confere.",
       "en": "The thermometer sum does not match."
      },
      "generico": {
       "pt": "A soma dos manômetros não confere: use o medir() de cada tipo.",
       "en": "The pressure gauge sum does not match: use each type's medir()."
      },
      "filtro": {
       "pt": "O filtro precisa devolver só os valores acima do limite, na mesma ordem.",
       "en": "The filter must return only the values above the limit, in the same order."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "A closure usa limite, que foi criado fora dela. O que o programa mostra?",
       "en": "The closure uses limite, which was created outside it. What does the program show?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "[60, 70] 50",
        "en": "[60, 70] 50",
        "certa": true
       },
       {
        "pt": "[40] 50",
        "en": "[40] 50"
       },
       {
        "pt": "Não compila: a closure não enxerga limite.",
        "en": "It does not compile: the closure cannot see limite."
       }
      ],
      "explicacao": {
       "pt": "Closures capturam as variáveis de onde foram criadas. Aqui ela só lê limite, que continua disponível depois.",
       "en": "Closures capture the variables from where they were created. Here it only reads limite, which is still available afterwards."
      },
      "codigo": "fn main() {\n    let limite = 50;\n    let altos: Vec<u32> = [40, 60, 70].iter().copied().filter(|v| *v > limite).collect();\n    println!(\"{altos:?} {limite}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "[60, 70] 50"
      }
     },
     "codigo": {
      "inicial": "trait Medidor {\n    fn medir(&self) -> u32;\n}\n\nstruct Termometro { graus: u32 }\nstruct Manometro { bar: u32 }\n\nimpl Medidor for Termometro {\n    fn medir(&self) -> u32 { self.graus }\n}\nimpl Medidor for Manometro {\n    fn medir(&self) -> u32 { self.bar * 10 }\n}\n\nfn total<T: Medidor>(medidores: &[T]) -> u32 {\n    // Some o que cada medidor mede.\n    0\n}\n\nfn acima(valores: &[u32], limite: u32) -> Vec<u32> {\n    // Devolva só os valores maiores que o limite, na mesma ordem.\n    Vec::new()\n}\n",
      "oculto": "\nfn main() {\n    let termos = [Termometro { graus: 20 }, Termometro { graus: 35 }];\n    let manos = [Manometro { bar: 2 }, Manometro { bar: 5 }, Manometro { bar: 1 }];\n    assert_eq!(total(&termos), 55, \"HERMIT_FALHA:total\");\n    assert_eq!(total(&manos), 80, \"HERMIT_FALHA:generico\");\n    assert_eq!(acima(&[40, 60, 50, 70], 50), vec![60, 70], \"HERMIT_FALHA:filtro\");\n    assert!(acima(&[1, 2], 9).is_empty(), \"HERMIT_FALHA:filtro\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "trait Medidor {\n    fn medir(&self) -> u32;\n}\n\nstruct Termometro { graus: u32 }\nstruct Manometro { bar: u32 }\n\nimpl Medidor for Termometro {\n    fn medir(&self) -> u32 { self.graus }\n}\nimpl Medidor for Manometro {\n    fn medir(&self) -> u32 { self.bar * 10 }\n}\n\nfn total<T: Medidor>(medidores: &[T]) -> u32 {\n    medidores.iter().map(|m| m.medir()).sum() // vale para qualquer tipo que saiba medir\n}\n\nfn acima(valores: &[u32], limite: u32) -> Vec<u32> {\n    valores.iter().copied().filter(|v| *v > limite).collect() // a closure lê o limite de fora\n}\n"
     }
    }
   ]
  },
  {
   "id": "recovery",
   "numero": 9,
   "ato": 3,
   "nome": {
    "pt": "Recovery",
    "en": "Recovery"
   },
   "tema": {
    "pt": "Option, Result e propagação de erros",
    "en": "Option, Result and error propagation"
   },
   "cena": "recovery",
   "missoes": [
    {
     "id": "recovery-option",
     "tipo": "licao",
     "personagem": "rivet",
     "titulo": {
      "pt": "Ausência e falha",
      "en": "Absence and failure"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Rust não tem valor nulo escondido. Quando algo pode faltar, o tipo diz: Option<T> é Some(valor) ou None. match obriga a tratar os dois casos.",
        "en": "Rust has no hidden null. When something may be missing, the type says so: Option<T> is Some(value) or None. match forces you to handle both."
       },
       "codigo": "fn buscar(codigo: &str) -> Option<u32> {\n    if codigo == \"ENG-7\" { Some(3) } else { None }\n}\n\nfn main() {\n    match buscar(\"ENG-7\") {\n        Some(qtd) => println!(\"Encontrado: {qtd}\"),\n        None => println!(\"Peça não existe\"),\n    }\n    println!(\"{:?}\", buscar(\"XYZ\"));\n}",
       "saida": "Encontrado: 3\nNone"
      },
      {
       "texto": {
        "pt": "Quando algo pode falhar, use Result<T, E>: Ok(valor) ou Err(motivo). A falha vira um valor que você trata, não um travamento.",
        "en": "When something can fail, use Result<T, E>: Ok(value) or Err(reason). Failure becomes a value you handle, not a crash."
       },
       "palpite": {
        "erradas": [
         "42\n'abc' não é número",
         "Ok(42)\nOk(\"abc\")"
        ],
        "porque": {
         "pt": "{:?} mostra o Result inteiro: o que deu certo vem dentro de Ok, e o que falhou, dentro de Err.",
         "en": "{:?} shows the whole Result: what worked comes inside Ok, and what failed comes inside Err."
        }
       },
       "codigo": "fn ler_numero(texto: &str) -> Result<u32, String> {\n    match texto.parse::<u32>() {\n        Ok(n) => Ok(n),\n        Err(_) => Err(format!(\"'{texto}' não é número\")),\n    }\n}\n\nfn main() {\n    println!(\"{:?}\", ler_numero(\"42\"));\n    println!(\"{:?}\", ler_numero(\"abc\"));\n}",
       "saida": "Ok(42)\nErr(\"'abc' não é número\")"
      },
      {
       "texto": {
        "pt": "O operador ? encurta o caminho: se for Err, devolve o erro na hora para quem chamou; se for Ok, tira o valor de dentro. unwrap() também tira o valor, mas trava o programa se não houver: use só quando tiver certeza.",
        "en": "The ? operator takes a shortcut: if Err, it returns the error to the caller right away; if Ok, it takes the value out. unwrap() also takes the value out, but crashes if there is none: use it only when you are sure."
       },
       "codigo": "fn dobro(texto: &str) -> Result<u32, std::num::ParseIntError> {\n    let n = texto.parse::<u32>()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    println!(\"{:?}\", dobro(\"21\"));\n    println!(\"{}\", dobro(\"x\").is_err());\n}",
       "saida": "Ok(42)\ntrue"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que aparece?",
       "en": "What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "0",
        "en": "0",
        "certa": true
       },
       {
        "pt": "O programa trava.",
        "en": "The program crashes."
       },
       {
        "pt": "None",
        "en": "None"
       }
      ],
      "explicacao": {
       "pt": "unwrap_or(0) usa 0 quando não há valor. Um padrão explícito, sem travar.",
       "en": "unwrap_or(0) uses 0 when there is no value. An explicit default, without crashing."
      },
      "codigo": "fn main() {\n    let leitura: Option<u32> = None;\n    let valor = leitura.unwrap_or(0);\n    println!(\"{valor}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "0"
      }
     }
    },
    {
     "id": "recovery-pratica",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Tratar falhas sem drama",
      "en": "Handling failures calmly"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "unwrap_or(padrão) tira o valor de um Option ou usa o padrão quando vem None. Nada trava.",
        "en": "unwrap_or(default) takes the value out of an Option or uses the default when it is None. Nothing crashes."
       },
       "codigo": "fn buscar(codigo: i32) -> Option<i32> {\n    if codigo == 7 { Some(120) } else { None }\n}\n\nfn main() {\n    let a = buscar(7).unwrap_or(0);\n    let b = buscar(3).unwrap_or(0);\n    println!(\"carga a {a}, carga b {b}\");\n}",
       "saida": "carga a 120, carga b 0"
      },
      {
       "texto": {
        "pt": "if let trata só o caso que interessa: se combinar com Some(v), roda o bloco com v; senão, vai para o else.",
        "en": "if let handles only the case you care about: if it matches Some(v), it runs the block with v; otherwise it goes to else."
       },
       "palpite": {
        "erradas": [
         "sem sinal",
         "sinal recebido: Some(88)"
        ],
        "porque": {
         "pt": "sinal combina com Some(v), então v vale 88, já sem o Some em volta.",
         "en": "sinal matches Some(v), so v is 88, without the Some around it."
        }
       },
       "codigo": "fn main() {\n    let sinal: Option<i32> = Some(88);\n    if let Some(v) = sinal {\n        println!(\"sinal recebido: {v}\");\n    } else {\n        println!(\"sem sinal\");\n    }\n}",
       "saida": "sinal recebido: 88"
      },
      {
       "texto": {
        "pt": "Texto que vem de fora pode estar errado. parse tenta transformar texto em número e devolve um Result: Ok com o número ou Err com o motivo.",
        "en": "Text from outside may be wrong. parse tries to turn text into a number and returns a Result: Ok with the number or Err with the reason."
       },
       "codigo": "fn main() {\n    for entrada in [\"42\", \"4x2\"] {\n        match entrada.parse::<i32>() {\n            Ok(n) => println!(\"{entrada}: número {n}\"),\n            Err(e) => println!(\"{entrada}: inválido ({e})\"),\n        }\n    }\n}",
       "saida": "42: número 42\n4x2: inválido (invalid digit found in string)"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que acontece com este programa?",
       "en": "What happens with this program?"
      },
      "esperado": "panico",
      "opcoes": [
       {
        "pt": "Escreve \"carga 0\".",
        "en": "It prints \"carga 0\"."
       },
       {
        "pt": "Erro de compilação.",
        "en": "Compile error."
       },
       {
        "pt": "O programa trava (pânico): unwrap encontrou None.",
        "en": "The program crashes (panic): unwrap found None.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "buscar(3) devolve None, e unwrap em None trava o programa. Com unwrap_or(0) ou um match, a falha seria tratada.",
       "en": "buscar(3) returns None, and unwrap on None crashes the program. With unwrap_or(0) or a match, the failure would be handled."
      },
      "codigo": "fn buscar(codigo: i32) -> Option<i32> {\n    if codigo == 7 { Some(120) } else { None }\n}\n\nfn main() {\n    let carga = buscar(3).unwrap();\n    println!(\"carga {carga}\");\n}",
      "resultado": {
       "tipo": "panico",
       "texto": "thread 'main' panicked at src/main.rs:6:27:\ncalled `Option::unwrap()` on a `None` value"
      }
     }
    },
    {
     "id": "recovery-treino",
     "tipo": "guiado",
     "personagem": "echo",
     "titulo": {
      "pt": "Treino: ausência e falha",
      "en": "Practice: absence and failure"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Echo aqui. Sinais somem e textos chegam errados. Vamos treinar como tratar isso sem travar.",
       "en": "Echo here. Signals vanish and text arrives wrong. Let us practice handling that without crashing."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o painel escrever \"valor: 30\" e depois \"sem leitura\".",
        "en": "Fill in so the panel prints \"valor: 30\" and then \"sem leitura\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "Some(v)",
          "Ok(v)",
          "v"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "None",
          "Err(_)"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Option tem dois casos: Some(valor) e None. Ok e Err são do Result, outro tipo.",
        "en": "Option has two cases: Some(value) and None. Ok and Err belong to Result, a different type."
       },
       "codigo": "fn mostrar(l: Option<i32>) {\n    match l {\n        __0__ => println!(\"valor: {v}\"),\n        __1__ => println!(\"sem leitura\"),\n    }\n}\n\nfn main() {\n    mostrar(Some(30));\n    mostrar(None);\n}",
       "saida": "valor: 30\nsem leitura"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para dobrar um número vindo de texto, devolvendo o erro sem travar quando o texto for inválido.",
        "en": "Fill in to double a number that comes as text, returning the error without crashing when the text is invalid."
       },
       "lacunas": [
        {
         "opcoes": [
          "?",
          ".unwrap()",
          ""
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "Ok(n * 2)",
          "n * 2"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "O ? tira o número do Ok ou devolve o Err na hora para quem chamou. Como a função devolve Result, o sucesso precisa vir embrulhado em Ok.",
        "en": "The ? takes the number out of Ok or returns the Err right away to the caller. Since the function returns Result, success must come wrapped in Ok."
       },
       "codigo": "fn dobrar(texto: &str) -> Result<i32, std::num::ParseIntError> {\n    let n = texto.parse::<i32>()__0__;\n    __1__\n}\n\nfn main() {\n    println!(\"{:?}\", dobrar(\"21\"));\n    println!(\"{:?}\", dobrar(\"x\"));\n}",
       "saida": "Ok(42)\nErr(ParseIntError { kind: InvalidDigit })"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para ler, calibrar, avisar e devolver o valor.",
        "en": "Put in order to read, calibrate, report and return the value."
       },
       "explicacao": {
        "pt": "trim tira os espaços, parse com ? lê o número, e Ok(calibrado), sem ponto e vírgula, precisa ser a última linha: é o valor que a função devolve.",
        "en": "trim removes spaces, parse with ? reads the number, and Ok(calibrado), without a semicolon, must be the last line: it is the value the function returns."
       },
       "prefixo": "fn ler(texto: &str) -> Result<i32, std::num::ParseIntError> {",
       "linhas": [
        "    let n = texto.trim().parse::<i32>()?;",
        "    let calibrado = n + 5;",
        "    println!(\"lido {n}, calibrado {calibrado}\");",
        "    Ok(calibrado)"
       ],
       "ordem": [
        3,
        0,
        1,
        2
       ],
       "sufixo": "}\n\nfn main() {\n    let r = ler(\" 10 \");\n    println!(\"{r:?}\");\n}",
       "saida": "lido 10, calibrado 15\nOk(15)"
      }
     ]
    },
    {
     "id": "recovery-sinal",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Sinal perdido",
      "en": "Lost signal"
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Um sensor pode mandar uma leitura, mandar nada ou falhar com um motivo.",
       "en": "A sensor may send a reading, send nothing, or fail with a reason."
      },
      {
       "pt": "A rotina atual supõe que sempre há leitura, e a estação desliga quando não há.",
       "en": "The current routine assumes there is always a reading, and the station shuts down when there is not."
      }
     ],
     "objetivo": {
      "pt": "status deve devolver \"valor: N\", \"sem leitura\" ou \"falha: motivo\", sem travar.",
      "en": "status must return \"valor: N\", \"sem leitura\" or \"falha: reason\", without crashing."
     },
     "estado": {
      "antes": {
       "pt": "Antena: desliga a rotina quando o sensor fica mudo.",
       "en": "Antenna: shuts the routine down when the sensor goes silent."
      },
      "depois": {
       "pt": "Antena: trata leitura, ausência e falha.",
       "en": "Antenna: handles reading, absence and failure."
      }
     },
     "pistas": [
      {
       "pt": "Separe o que pode faltar (Option) do que pode falhar (Result).",
       "en": "Separate what may be missing (Option) from what may fail (Result)."
      },
      {
       "pt": "Um match pode olhar as duas camadas de uma vez: Ok(Some(v)), Ok(None), Err(e).",
       "en": "One match can look at both layers at once: Ok(Some(v)), Ok(None), Err(e)."
      },
      {
       "pt": "match leitura { Ok(Some(valor)) => format!(\"valor: {valor}\"), Ok(None) => String::from(\"sem leitura\"), Err(motivo) => format!(\"falha: {motivo}\") }",
       "en": "match leitura { Ok(Some(valor)) => format!(\"valor: {valor}\"), Ok(None) => String::from(\"sem leitura\"), Err(motivo) => format!(\"falha: {motivo}\") }"
      }
     ],
     "solucaoComentario": {
      "pt": "Os três cenários viram três braços explícitos. O compilador garante que nenhum foi esquecido.",
      "en": "The three scenarios become three explicit arms. The compiler guarantees none was forgotten."
     },
     "falhas": {
      "valor": {
       "pt": "Com Ok(Some(7)), devia dar \"valor: 7\".",
       "en": "With Ok(Some(7)), it should give \"valor: 7\"."
      },
      "ausente": {
       "pt": "Com Ok(None), devia dar \"sem leitura\".",
       "en": "With Ok(None), it should give \"sem leitura\"."
      },
      "erro": {
       "pt": "Com Err, devia dar \"falha: cabo solto\".",
       "en": "With Err, it should give \"falha: cabo solto\"."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O que este match mostra?",
       "en": "What does this match show?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "ok 0",
        "en": "ok 0"
       },
       {
        "pt": "erro: sensor mudo",
        "en": "erro: sensor mudo",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O braço Err recebe o motivo e o usa na mensagem.",
       "en": "The Err arm receives the reason and uses it in the message."
      },
      "codigo": "fn main() {\n    let leitura: Result<u32, String> = Err(String::from(\"sensor mudo\"));\n    let texto = match leitura {\n        Ok(v) => format!(\"ok {v}\"),\n        Err(e) => format!(\"erro: {e}\"),\n    };\n    println!(\"{texto}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "erro: sensor mudo"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que acontece neste programa?",
       "en": "What happens in this program?"
      },
      "opcoes": [
       {
        "pt": "Mostra as duas linhas.",
        "en": "It shows both lines."
       },
       {
        "pt": "Mostra valor: 7 e depois trava no None.",
        "en": "It shows valor: 7 and then crashes on the None.",
        "certa": true
       },
       {
        "pt": "Não compila.",
        "en": "It does not compile."
       }
      ],
      "explicacao": {
       "pt": "Compila sem reclamar, mas unwrap em None derruba o programa durante a execução (panic). É uma falha de execução, não de compilação.",
       "en": "It compiles fine, but unwrap on None brings the program down at runtime (panic). A runtime failure, not a compile error."
      },
      "codigo": "fn status(leitura: Result<Option<u32>, String>) -> String {\n    let valor = leitura.unwrap().unwrap();\n    format!(\"valor: {valor}\")\n}\n\nfn main() {\n    println!(\"{}\", status(Ok(Some(7))));\n    println!(\"{}\", status(Ok(None)));\n}",
      "resultado": {
       "tipo": "panico",
       "texto": "valor: 7\nthread 'main' panicked at src/main.rs:2:34:\ncalled `Option::unwrap()` on a `None` value"
      }
     },
     "codigo": {
      "inicial": "fn status(leitura: Result<Option<u32>, String>) -> String {\n    let valor = leitura.unwrap().unwrap();\n    format!(\"valor: {valor}\")\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(status(Ok(Some(7))), \"valor: 7\", \"HERMIT_FALHA:valor\");\n    assert_eq!(status(Ok(None)), \"sem leitura\", \"HERMIT_FALHA:ausente\");\n    assert_eq!(status(Err(String::from(\"cabo solto\"))), \"falha: cabo solto\", \"HERMIT_FALHA:erro\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn status(leitura: Result<Option<u32>, String>) -> String {\n    // separar o que pode faltar (Option) do que pode falhar (Result)\n    match leitura {\n        Ok(Some(valor)) => format!(\"valor: {valor}\"),\n        Ok(None) => String::from(\"sem leitura\"),\n        Err(motivo) => format!(\"falha: {motivo}\"),\n    }\n}\n"
     }
    },
    {
     "id": "recovery-propagar",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "Propagar com ?",
      "en": "Propagating with ?"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "A configuração chega como texto e precisa virar número, depois ser dobrada.",
       "en": "The configuration arrives as text and must become a number, then be doubled."
      },
      {
       "pt": "A conversão pode falhar. A rotina tenta multiplicar o resultado sem abrir a caixa.",
       "en": "The conversion can fail. The routine tries to multiply the result without opening the box."
      }
     ],
     "objetivo": {
      "pt": "ler_config(\"21\") deve dar Ok(42), e um texto inválido deve devolver o erro.",
      "en": "ler_config(\"21\") must give Ok(42), and invalid text must return the error."
     },
     "estado": {
      "antes": {
       "pt": "Leitor de configuração: tentando multiplicar um Result.",
       "en": "Config reader: trying to multiply a Result."
      },
      "depois": {
       "pt": "Leitor de configuração: valores válidos dobrados, erros devolvidos.",
       "en": "Config reader: valid values doubled, errors returned."
      }
     },
     "pistas": [
      {
       "pt": "A função já devolve Result, então pode repassar o erro.",
       "en": "The function already returns Result, so it can pass the error along."
      },
      {
       "pt": "? tira o valor de Ok ou devolve o Err na hora.",
       "en": "? takes the value out of Ok or returns the Err right away."
      },
      {
       "pt": "Na linha 2, coloque ? depois de parse::<u32>().",
       "en": "On line 2, put ? after parse::<u32>()."
      }
     ],
     "solucaoComentario": {
      "pt": "Com ?, o caminho feliz fica limpo e o erro sobe para quem chamou decidir. Funciona porque a função devolve um Result com o mesmo tipo de erro.",
      "en": "With ?, the happy path stays clean and the error goes up for the caller to decide. It works because the function returns a Result with the same error type."
     },
     "falhas": {
      "dobro": {
       "pt": "ler_config(\"21\") não deu Ok(42).",
       "en": "ler_config(\"21\") did not give Ok(42)."
      },
      "erro": {
       "pt": "Um texto inválido devia devolver erro.",
       "en": "Invalid text should return an error."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Usar ? dentro de main, que não devolve Result. Compila?",
       "en": "Using ? inside main, which does not return Result. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: em main, o ? só encerra o programa mais cedo, sem mostrar nada.",
        "en": "Yes: in main, ? just ends the program earlier, without showing anything."
       },
       {
        "pt": "Não: ? só funciona em funções que devolvem Result (ou Option).",
        "en": "No: ? only works in functions that return Result (or Option).",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "? precisa de um lugar para devolver o erro. main pode devolver Result<(), E> se você quiser usar ? nela.",
       "en": "? needs somewhere to return the error. main can return Result<(), E> if you want to use ? in it."
      },
      "codigo": "fn main() {\n    let valor = \"abc\".parse::<u32>()?;\n    println!(\"{valor}\");\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0277]: the `?` operator can only be used in a function that returns `Result` or `Option` (or another type that implements `FromResidual`)\n --> src/main.rs:2:37\n  |\n1 | fn main() {\n  | --------- this function should return `Result` or `Option` to accept `?`\n2 |     let valor = \"abc\".parse::<u32>()?;\n  |                                     ^ cannot use the `?` operator in a function that returns `()`\n  |\nhelp: consider adding return type\n  |\n1 ~ fn main() -> Result<(), Box<dyn std::error::Error>> {\n2 |     let valor = \"abc\".parse::<u32>()?;\n3 |     println!(\"{valor}\");\n4 +     Ok(())\n  |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0277`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre valor * 2?",
       "en": "What does the compiler say about valor * 2?"
      },
      "opcoes": [
       {
        "pt": "Que não dá para multiplicar um Result por número.",
        "en": "That a Result cannot be multiplied by a number.",
        "certa": true
       },
       {
        "pt": "Nada: compila, e o número é multiplicado dentro do Result.",
        "en": "Nothing: it compiles, and the number is multiplied inside the Result."
       }
      ],
      "explicacao": {
       "pt": "parse devolve Result<u32, ...>, não u32. É preciso tratar o erro antes de usar o número.",
       "en": "parse returns Result<u32, ...>, not u32. The error must be handled before using the number."
      },
      "codigo": "fn ler_config(texto: &str) -> Result<u32, std::num::ParseIntError> {\n    let valor = texto.parse::<u32>();\n    Ok(valor * 2)\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0369]: cannot multiply `Result<u32, ParseIntError>` by `{integer}`\n --> src/main.rs:3:14\n  |\n3 |     Ok(valor * 2)\n  |        ----- ^ - {integer}\n  |        |\n  |        Result<u32, ParseIntError>\n  |\nnote: `Result<u32, ParseIntError>` does not implement `Mul<{integer}>`\n --> /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/core/src/result.rs:557:0\n  |\n  = note: `Result<u32, ParseIntError>` is defined in another crate\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0369`."
      }
     },
     "codigo": {
      "inicial": "fn ler_config(texto: &str) -> Result<u32, std::num::ParseIntError> {\n    let valor = texto.parse::<u32>();\n    Ok(valor * 2)\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(ler_config(\"21\"), Ok(42), \"HERMIT_FALHA:dobro\");\n    assert!(ler_config(\"x\").is_err(), \"HERMIT_FALHA:erro\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn ler_config(texto: &str) -> Result<u32, std::num::ParseIntError> {\n    let valor = texto.parse::<u32>()?; // ? devolve o erro para quem chamou\n    Ok(valor * 2)\n}\n"
     }
    },
    {
     "id": "recovery-desafio",
     "tipo": "desafio",
     "personagem": "hermit",
     "titulo": {
      "pt": "Desafio: dividir a carga",
      "en": "Challenge: split the load"
     },
     "falhaInicial": "execucao",
     "xp": 50,
     "briefing": [
      {
       "pt": "A carga precisa ser dividida igualmente entre os setores. Com zero setores, não existe resposta.",
       "en": "The load must be split evenly between sectors. With zero sectors, there is no answer."
      }
     ],
     "objetivo": {
      "pt": "dividir deve devolver Some(carga / setores), ou None quando setores for 0.",
      "en": "dividir must return Some(carga / setores), or None when setores is 0."
     },
     "estado": {
      "antes": {
       "pt": "Distribuidor de carga: rotina vazia (todo!).",
       "en": "Load distributor: empty routine (todo!)."
      },
      "depois": {
       "pt": "Distribuidor de carga: divide e recusa divisão por zero.",
       "en": "Load distributor: splits and refuses division by zero."
      }
     },
     "pistas": [
      {
       "pt": "Teste primeiro o caso perigoso.",
       "en": "Test the dangerous case first."
      },
      {
       "pt": "if setores == 0 { None } else { ... }",
       "en": "if setores == 0 { None } else { ... }"
      },
      {
       "pt": "No else, devolva Some(carga / setores).",
       "en": "In the else, return Some(carga / setores)."
      }
     ],
     "solucaoComentario": {
      "pt": "A ausência vira parte do tipo: quem chamar dividir é obrigado a pensar no caso None.",
      "en": "Absence becomes part of the type: whoever calls dividir must think about the None case."
     },
     "falhas": {
      "divisao": {
       "pt": "dividir(90, 3) não deu Some(30).",
       "en": "dividir(90, 3) did not give Some(30)."
      },
      "zero": {
       "pt": "dividir(10, 0) devia dar None.",
       "en": "dividir(10, 0) should give None."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Também existe carga.checked_div(setores). O que ela devolve para setores = 0?",
       "en": "There is also carga.checked_div(setores). What does it return for setores = 0?"
      },
      "opcoes": [
       {
        "pt": "0",
        "en": "0"
       },
       {
        "pt": "None",
        "en": "None",
        "certa": true
       },
       {
        "pt": "Trava.",
        "en": "It crashes."
       }
      ],
      "explicacao": {
       "pt": "A biblioteca padrão já usa Option para operações que podem não ter resposta.",
       "en": "The standard library already uses Option for operations that may have no answer."
      }
     },
     "codigo": {
      "inicial": "fn dividir(carga: u32, setores: u32) -> Option<u32> {\n    todo!()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(dividir(90, 3), Some(30), \"HERMIT_FALHA:divisao\");\n    assert_eq!(dividir(10, 0), None, \"HERMIT_FALHA:zero\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "fn dividir(carga: u32, setores: u32) -> Option<u32> {\n    if setores == 0 {\n        None // dividir por zero não tem resposta: ausência explícita\n    } else {\n        Some(carga / setores)\n    }\n}\n"
     }
    },
    {
     "id": "recovery-inventario-1",
     "tipo": "desafio",
     "personagem": "torque",
     "titulo": {
      "pt": "Catálogo de peças",
      "en": "Parts catalog"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto I: inventário",
       "en": "Project I: inventory"
      },
      "parte": 1,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Hora de juntar tudo num programa só. Nos próximos três reparos você monta o inventário da estação, parte por parte.",
       "en": "Time to put everything into one program. Over the next three repairs you build the station inventory, part by part."
      },
      {
       "pt": "Comece pelo básico: cada Peca tem nome e quantidade. Falta a função que soma o estoque.",
       "en": "Start with the basics: each Peca has a name and a quantity. The function that adds up the stock is missing."
      }
     ],
     "objetivo": {
      "pt": "total deve somar as quantidades de todas as peças (e dar 0 para uma lista vazia), sem tomar posse da lista.",
      "en": "total must add the quantities of all parts (and give 0 for an empty list), without taking ownership of the list."
     },
     "estado": {
      "antes": {
       "pt": "Inventário: contagem desligada (todo!).",
       "en": "Inventory: counting off (todo!)."
      },
      "depois": {
       "pt": "Inventário: soma o estoque inteiro.",
       "en": "Inventory: adds up the whole stock."
      }
     },
     "pistas": [
      {
       "pt": "Comece com let mut soma = 0; e termine devolvendo soma.",
       "en": "Start with let mut soma = 0; and end by returning soma."
      },
      {
       "pt": "for p in pecas passa por cada peça emprestada.",
       "en": "for p in pecas goes through each borrowed part."
      },
      {
       "pt": "Dentro do for: soma += p.qtd;",
       "en": "Inside the for: soma += p.qtd;"
      }
     ],
     "solucaoComentario": {
      "pt": "A função recebe &[Peca]: uma fatia emprestada. Quem chamou continua dono da lista e pode usá-la depois.",
      "en": "The function takes &[Peca]: a borrowed slice. The caller stays the owner of the list and can use it afterwards."
     },
     "falhas": {
      "soma": {
       "pt": "total das três peças devia dar 203.",
       "en": "total of the three parts should be 203."
      },
      "vazio": {
       "pt": "Uma lista vazia devia dar 0.",
       "en": "An empty list should give 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "E se total recebesse pecas: Vec<Peca> em vez de &[Peca]?",
       "en": "What if total took pecas: Vec<Peca> instead of &[Peca]?"
      },
      "opcoes": [
       {
        "pt": "Nada muda: as duas formas só leem a lista, e quem chamou continua podendo usá-la normalmente.",
        "en": "Nothing changes: both forms only read the list, and the caller can keep using it as usual."
       },
       {
        "pt": "A lista seria movida para dentro de total e não daria para usá-la depois da chamada.",
        "en": "The list would be moved into total and could not be used after the call.",
        "certa": true
       },
       {
        "pt": "O programa ficaria mais rápido.",
        "en": "The program would get faster."
       }
      ],
      "explicacao": {
       "pt": "Receber por valor transfere a posse. Para só ler, empreste.",
       "en": "Taking by value transfers ownership. To only read, borrow."
      }
     },
     "codigo": {
      "inicial": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: devolva a soma das quantidades de todas as peças.\nfn total(pecas: &[Peca]) -> u32 {\n    todo!()\n}\n",
      "oculto": "fn main() {\n    let mut pecas = vec![\n        Peca { nome: String::from(\"parafuso\"), qtd: 120 },\n        Peca { nome: String::from(\"porca\"), qtd: 80 },\n        Peca { nome: String::from(\"válvula\"), qtd: 3 },\n    ];\n    assert_eq!(total(&pecas), 203, \"HERMIT_FALHA:soma\");\n    assert_eq!(total(&[]), 0, \"HERMIT_FALHA:vazio\");\n    pecas.push(Peca { nome: String::from(\"arruela\"), qtd: 7 });\n    assert_eq!(total(&pecas), 210, \"HERMIT_FALHA:soma\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: soma das quantidades.\nfn total(pecas: &[Peca]) -> u32 {\n    let mut soma = 0;\n    for p in pecas {\n        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta\n    }\n    soma\n}\n"
     }
    },
    {
     "id": "recovery-inventario-2",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Procurar no estoque",
      "en": "Search the stock"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto I: inventário",
       "en": "Project I: inventory"
      },
      "parte": 2,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "O inventário já soma. Agora o console precisa responder: quantas porcas temos? E se a peça nem existir?",
       "en": "The inventory already adds up. Now the console must answer: how many nuts do we have? And what if the part does not even exist?"
      }
     ],
     "objetivo": {
      "pt": "quantidade deve devolver Some(qtd) para uma peça cadastrada e None para uma que não existe.",
      "en": "quantidade must return Some(qtd) for a registered part and None for one that does not exist."
     },
     "estado": {
      "antes": {
       "pt": "Console de busca: rotina vazia (todo!).",
       "en": "Search console: empty routine (todo!)."
      },
      "depois": {
       "pt": "Console de busca: responde com Some ou None.",
       "en": "Search console: answers with Some or None."
      }
     },
     "pistas": [
      {
       "pt": "Percorra as peças com for p in pecas.",
       "en": "Walk the parts with for p in pecas."
      },
      {
       "pt": "Compare p.nome == nome. Achou? return Some(p.qtd);",
       "en": "Compare p.nome == nome. Found it? return Some(p.qtd);"
      },
      {
       "pt": "Depois do for, se nada foi achado, a última linha é None.",
       "en": "After the for, if nothing was found, the last line is None."
      }
     ],
     "solucaoComentario": {
      "pt": "Option deixa claro, no tipo, que a peça pode faltar. Quem chama precisa decidir o que fazer com None.",
      "en": "Option makes it clear, in the type, that the part may be missing. The caller has to decide what to do with None."
     },
     "falhas": {
      "achar": {
       "pt": "quantidade(&pecas, \"porca\") devia dar Some(80).",
       "en": "quantidade(&pecas, \"porca\") should give Some(80)."
      },
      "ausente": {
       "pt": "Uma peça que não existe devia dar None.",
       "en": "A part that does not exist should give None."
      },
      "soma": {
       "pt": "A parte 1 (total) parou de funcionar.",
       "en": "Part 1 (total) stopped working."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Como mostrar 0 quando a peça não existe, sem travar?",
       "en": "How do you show 0 when the part does not exist, without crashing?"
      },
      "opcoes": [
       {
        "pt": "quantidade(&pecas, \"x\").unwrap()",
        "en": "quantidade(&pecas, \"x\").unwrap()"
       },
       {
        "pt": "quantidade(&pecas, \"x\").unwrap_or(0)",
        "en": "quantidade(&pecas, \"x\").unwrap_or(0)",
        "certa": true
       },
       {
        "pt": "quantidade(&pecas, \"x\") + 0",
        "en": "quantidade(&pecas, \"x\") + 0"
       }
      ],
      "explicacao": {
       "pt": "unwrap_or usa o valor padrão quando vem None. unwrap travaria, e somar um Option com um número nem compila.",
       "en": "unwrap_or uses the default when it is None. unwrap would crash, and adding an Option to a number does not even compile."
      }
     },
     "codigo": {
      "inicial": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: soma das quantidades.\nfn total(pecas: &[Peca]) -> u32 {\n    let mut soma = 0;\n    for p in pecas {\n        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta\n    }\n    soma\n}\n\n// Parte 2: procure a peça pelo nome.\n// Devolva Some(quantidade) se ela existir, ou None.\nfn quantidade(pecas: &[Peca], nome: &str) -> Option<u32> {\n    todo!()\n}\n",
      "oculto": "fn main() {\n    let mut pecas = vec![\n        Peca { nome: String::from(\"parafuso\"), qtd: 120 },\n        Peca { nome: String::from(\"porca\"), qtd: 80 },\n        Peca { nome: String::from(\"válvula\"), qtd: 3 },\n    ];\n    assert_eq!(quantidade(&pecas, \"porca\"), Some(80), \"HERMIT_FALHA:achar\");\n    assert_eq!(quantidade(&pecas, \"válvula\"), Some(3), \"HERMIT_FALHA:achar\");\n    assert_eq!(quantidade(&pecas, \"arruela\"), None, \"HERMIT_FALHA:ausente\");\n    assert_eq!(total(&pecas), 203, \"HERMIT_FALHA:soma\");\n    pecas.clear();\n    assert_eq!(quantidade(&pecas, \"porca\"), None, \"HERMIT_FALHA:ausente\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: soma das quantidades.\nfn total(pecas: &[Peca]) -> u32 {\n    let mut soma = 0;\n    for p in pecas {\n        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta\n    }\n    soma\n}\n\n// Parte 2: procurar pelo nome.\nfn quantidade(pecas: &[Peca], nome: &str) -> Option<u32> {\n    for p in pecas {\n        if p.nome == nome {\n            return Some(p.qtd);\n        }\n    }\n    None // procurou tudo e não achou: ausência explícita\n}\n"
     }
    },
    {
     "id": "recovery-inventario-3",
     "tipo": "desafio",
     "personagem": "hermit",
     "titulo": {
      "pt": "Retirar do estoque",
      "en": "Take from stock"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto I: inventário",
       "en": "Project I: inventory"
      },
      "parte": 3,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Última parte do inventário: retirar peças. Pode dar errado de dois jeitos, e nenhum deles pode travar a estação.",
       "en": "Last part of the inventory: taking parts out. It can go wrong in two ways, and neither may crash the station."
      }
     ],
     "objetivo": {
      "pt": "retirar deve descontar e devolver Ok(restante), ou Err(\"não encontrada\") / Err(\"estoque insuficiente\") sem alterar o estoque.",
      "en": "retirar must subtract and return Ok(remaining), or Err(\"não encontrada\") / Err(\"estoque insuficiente\") without changing the stock."
     },
     "estado": {
      "antes": {
       "pt": "Almoxarifado: retirada bloqueada (todo!).",
       "en": "Storeroom: withdrawal blocked (todo!)."
      },
      "depois": {
       "pt": "Almoxarifado: retira, recusa e explica o motivo.",
       "en": "Storeroom: withdraws, refuses and explains why."
      }
     },
     "pistas": [
      {
       "pt": "A função altera as peças, por isso recebe &mut Vec<Peca>. for p in pecas dá cada peça para alterar.",
       "en": "The function changes the parts, so it takes &mut Vec<Peca>. for p in pecas gives each part to change."
      },
      {
       "pt": "Achou a peça? Primeiro confira se p.qtd < n. Se sim, devolva o Err de estoque insuficiente.",
       "en": "Found the part? First check whether p.qtd < n. If so, return the insufficient stock Err."
      },
      {
       "pt": "Senão: p.qtd -= n; return Ok(p.qtd);. Depois do for: Err(String::from(\"não encontrada\")).",
       "en": "Otherwise: p.qtd -= n; return Ok(p.qtd);. After the for: Err(String::from(\"não encontrada\"))."
      }
     ],
     "solucaoComentario": {
      "pt": "Result carrega o motivo da falha. E conferir antes de alterar garante que um pedido recusado não deixa o estoque pela metade.",
      "en": "Result carries the reason for the failure. And checking before changing ensures a refused request does not leave the stock half done."
     },
     "falhas": {
      "retirar": {
       "pt": "Retirar 30 porcas de 80 devia dar Ok(50).",
       "en": "Taking 30 nuts out of 80 should give Ok(50)."
      },
      "descontar": {
       "pt": "Depois de retirar, a quantidade guardada não mudou.",
       "en": "After taking, the stored quantity did not change."
      },
      "insuficiente": {
       "pt": "Pedir 5 válvulas com só 3 devia dar Err(\"estoque insuficiente\").",
       "en": "Asking for 5 valves with only 3 should give Err(\"estoque insuficiente\")."
      },
      "intacta": {
       "pt": "Um pedido recusado não pode mexer no estoque.",
       "en": "A refused request must not touch the stock."
      },
      "ausente": {
       "pt": "Uma peça que não existe devia dar Err(\"não encontrada\").",
       "en": "A part that does not exist should give Err(\"não encontrada\")."
      },
      "soma": {
       "pt": "O total do estoque não bate depois das retiradas.",
       "en": "The stock total does not match after the withdrawals."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Por que retirar recebe &mut Vec<Peca> e não &Vec<Peca>?",
       "en": "Why does retirar take &mut Vec<Peca> and not &Vec<Peca>?"
      },
      "opcoes": [
       {
        "pt": "Porque ela altera as quantidades das peças.",
        "en": "Because it changes the parts' quantities.",
        "certa": true
       },
       {
        "pt": "Porque um Vec não pode ser emprestado com &.",
        "en": "Because a Vec cannot be borrowed with &."
       },
       {
        "pt": "Para mover o inventário para dentro da função.",
        "en": "To move the inventory into the function."
       }
      ],
      "explicacao": {
       "pt": "& empresta só para leitura. Para alterar, o empréstimo precisa ser &mut, e o dono continua sendo quem chamou.",
       "en": "& lends for reading only. To change, the loan must be &mut, and the owner is still the caller."
      }
     },
     "codigo": {
      "inicial": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: soma das quantidades.\nfn total(pecas: &[Peca]) -> u32 {\n    let mut soma = 0;\n    for p in pecas {\n        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta\n    }\n    soma\n}\n\n// Parte 2: procurar pelo nome.\nfn quantidade(pecas: &[Peca], nome: &str) -> Option<u32> {\n    for p in pecas {\n        if p.nome == nome {\n            return Some(p.qtd);\n        }\n    }\n    None // procurou tudo e não achou: ausência explícita\n}\n\n// Parte 3: retire n unidades da peça.\n// Peça inexistente: Err(String::from(\"não encontrada\")).\n// Quantidade insuficiente: Err(String::from(\"estoque insuficiente\")), sem mexer no estoque.\n// Senão: desconte e devolva Ok(com quanto ficou).\nfn retirar(pecas: &mut Vec<Peca>, nome: &str, n: u32) -> Result<u32, String> {\n    todo!()\n}\n",
      "oculto": "fn main() {\n    let mut pecas = vec![\n        Peca { nome: String::from(\"parafuso\"), qtd: 120 },\n        Peca { nome: String::from(\"porca\"), qtd: 80 },\n        Peca { nome: String::from(\"válvula\"), qtd: 3 },\n    ];\n    assert_eq!(retirar(&mut pecas, \"porca\", 30), Ok(50), \"HERMIT_FALHA:retirar\");\n    assert_eq!(quantidade(&pecas, \"porca\"), Some(50), \"HERMIT_FALHA:descontar\");\n    assert_eq!(retirar(&mut pecas, \"válvula\", 5), Err(String::from(\"estoque insuficiente\")), \"HERMIT_FALHA:insuficiente\");\n    assert_eq!(quantidade(&pecas, \"válvula\"), Some(3), \"HERMIT_FALHA:intacta\");\n    assert_eq!(retirar(&mut pecas, \"arruela\", 1), Err(String::from(\"não encontrada\")), \"HERMIT_FALHA:ausente\");\n    assert_eq!(retirar(&mut pecas, \"válvula\", 3), Ok(0), \"HERMIT_FALHA:retirar\");\n    assert_eq!(total(&pecas), 170, \"HERMIT_FALHA:soma\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto I: o inventário da estação Nacre.\n\nstruct Peca {\n    nome: String,\n    qtd: u32,\n}\n\n// Parte 1: soma das quantidades.\nfn total(pecas: &[Peca]) -> u32 {\n    let mut soma = 0;\n    for p in pecas {\n        soma += p.qtd; // só lê cada peça: o empréstimo &[Peca] basta\n    }\n    soma\n}\n\n// Parte 2: procurar pelo nome.\nfn quantidade(pecas: &[Peca], nome: &str) -> Option<u32> {\n    for p in pecas {\n        if p.nome == nome {\n            return Some(p.qtd);\n        }\n    }\n    None // procurou tudo e não achou: ausência explícita\n}\n\n// Parte 3: retirar do estoque.\nfn retirar(pecas: &mut Vec<Peca>, nome: &str, n: u32) -> Result<u32, String> {\n    for p in pecas {\n        if p.nome == nome {\n            if p.qtd < n {\n                return Err(String::from(\"estoque insuficiente\")); // confere antes de mexer\n            }\n            p.qtd -= n;\n            return Ok(p.qtd);\n        }\n    }\n    Err(String::from(\"não encontrada\"))\n}\n"
     }
    }
   ]
  },
  {
   "id": "parallel",
   "numero": 10,
   "ato": 4,
   "nome": {
    "pt": "Parallel",
    "en": "Parallel"
   },
   "tema": {
    "pt": "Threads, mensagens e dados compartilhados",
    "en": "Threads, messages and shared data"
   },
   "cena": "parallel",
   "missoes": [
    {
     "id": "parallel-threads",
     "tipo": "licao",
     "personagem": "echo",
     "titulo": {
      "pt": "Trabalho em paralelo",
      "en": "Working in parallel"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Uma thread é um trabalhador que roda ao mesmo tempo que o resto do programa. thread::spawn cria o trabalhador; join espera ele terminar e recebe o resultado.",
        "en": "A thread is a worker that runs at the same time as the rest of the program. thread::spawn creates the worker; join waits for it to finish and gets the result."
       },
       "codigo": "use std::thread;\n\nfn main() {\n    let trabalhador = thread::spawn(|| {\n        println!(\"Setor B trabalhando em paralelo\");\n        7\n    });\n    let resultado = trabalhador.join().unwrap();\n    println!(\"Setor B entregou {resultado}\");\n}",
       "saida": "Setor B trabalhando em paralelo\nSetor B entregou 7"
      },
      {
       "texto": {
        "pt": "Um canal (mpsc) liga trabalhadores ao console: o transmissor tx envia, o receptor rx recebe. move faz a closure levar o tx consigo: a posse do transmissor vai para a thread.",
        "en": "A channel (mpsc) connects workers to the console: the transmitter tx sends, the receiver rx receives. move makes the closure take tx along: ownership of the transmitter goes to the thread."
       },
       "palpite": {
        "erradas": [
         "Console recebeu: mensagem",
         "relatório do setor A"
        ],
        "porque": {
         "pt": "A thread envia o texto pelo canal, recv espera por ele, e o console escreve a frase com ele dentro.",
         "en": "The thread sends the text through the channel, recv waits for it, and the console prints the sentence with it."
        }
       },
       "codigo": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(move || {\n        tx.send(String::from(\"relatório do setor A\")).unwrap();\n    });\n    let mensagem = rx.recv().unwrap();\n    println!(\"Console recebeu: {mensagem}\");\n}",
       "saida": "Console recebeu: relatório do setor A"
      },
      {
       "texto": {
        "pt": "Para várias threads mexerem no mesmo dado: Arc divide a posse entre threads com segurança e Mutex garante que só uma altera por vez. A ordem em que as threads rodam não é garantida, e o Rust não elimina todo problema de concorrência, como impasses (deadlocks). Ele impede, em compilação, as corridas de dados (data races). Uma condição de corrida na lógica, em que o resultado depende de quem chega primeiro, ainda pode acontecer.",
        "en": "For several threads to touch the same data: Arc shares ownership between threads safely and Mutex ensures only one changes it at a time. The order threads run in is not guaranteed, and Rust does not remove every concurrency problem, such as deadlocks. It prevents data races at compile time. A race condition in the logic, where the result depends on who gets there first, can still happen."
       },
       "codigo": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let contador = Arc::new(Mutex::new(0));\n    let mut tarefas = Vec::new();\n    for _ in 0..3 {\n        let contador = Arc::clone(&contador);\n        tarefas.push(thread::spawn(move || {\n            *contador.lock().unwrap() += 1;\n        }));\n    }\n    for t in tarefas {\n        t.join().unwrap();\n    }\n    println!(\"Total: {}\", *contador.lock().unwrap());\n}",
       "saida": "Total: 3"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Duas threads imprimem uma linha cada. A ordem das linhas na tela é sempre a mesma?",
       "en": "Two threads print one line each. Is the order of the lines on screen always the same?"
      },
      "opcoes": [
       {
        "pt": "Sim, a primeira criada sempre imprime primeiro.",
        "en": "Yes, the first one created always prints first of all."
       },
       {
        "pt": "Não: o sistema decide quando cada thread roda.",
        "en": "No: the system decides when each thread runs.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Por isso a missão desta seção ordena as entregas antes de conferir: código concorrente não deve depender de uma ordem que ninguém garante.",
       "en": "That is why this section's mission sorts the deliveries before checking: concurrent code must not depend on an order nobody guarantees."
      }
     }
    },
    {
     "id": "parallel-canais",
     "tipo": "licao",
     "personagem": "rivet",
     "titulo": {
      "pt": "Mensagens entre trabalhadores",
      "en": "Messages between workers"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "thread::spawn devolve uma alça (handle). join() espera o trabalhador terminar e entrega o valor que a closure devolveu.",
        "en": "thread::spawn returns a handle. join() waits for the worker to finish and hands over the value the closure returned."
       },
       "codigo": "use std::thread;\n\nfn main() {\n    let h = thread::spawn(|| {\n        let mut soma = 0;\n        for i in 1..=4 {\n            soma += i;\n        }\n        soma\n    });\n    let resultado = h.join().unwrap();\n    println!(\"o trabalhador somou {resultado}\");\n}",
       "saida": "o trabalhador somou 10"
      },
      {
       "texto": {
        "pt": "move faz a closure levar consigo o que ela usa. Sem move, a thread tentaria só emprestar algo que pode sumir antes de ela terminar, e o compilador recusa.",
        "en": "move makes the closure take along what it uses. Without move, the thread would only borrow something that might vanish before it finishes, and the compiler refuses."
       },
       "palpite": {
        "erradas": [
         "total do lote: 3",
         "total do lote: 3, 8, 2"
        ],
        "porque": {
         "pt": "A thread soma 3 + 8 + 2, e join traz o resultado de volta para main.",
         "en": "The thread adds 3 + 8 + 2, and join brings the result back to main."
        }
       },
       "codigo": "use std::thread;\n\nfn main() {\n    let lote = vec![3, 8, 2];\n    let h = thread::spawn(move || {\n        let total: i32 = lote.iter().sum();\n        total\n    });\n    println!(\"total do lote: {}\", h.join().unwrap());\n}",
       "saida": "total do lote: 13"
      },
      {
       "texto": {
        "pt": "Num canal, vários transmissores podem mandar para um receptor: tx.clone() cria mais um. drop(tx) descarta o original, para o receptor saber quando todos acabaram. A ordem de chegada muda a cada execução, então ordene se precisar.",
        "en": "In a channel, several transmitters can send to one receiver: tx.clone() makes another one. drop(tx) discards the original, so the receiver knows when everyone is done. Arrival order changes on every run, so sort if you need to."
       },
       "codigo": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for setor in [\"A\", \"B\", \"C\"] {\n        let tx = tx.clone();\n        thread::spawn(move || {\n            tx.send(format!(\"setor {setor} ok\")).unwrap();\n        });\n    }\n    drop(tx);\n    let mut relatorios: Vec<String> = rx.iter().collect();\n    relatorios.sort();\n    println!(\"{relatorios:?}\");\n}",
       "saida": "[\"setor A ok\", \"setor B ok\", \"setor C ok\"]"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que o compilador diz sobre este código?",
       "en": "What does the compiler say about this code?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Escreve \"trabalhando no setor B\".",
        "en": "It prints \"trabalhando no setor B\"."
       },
       {
        "pt": "Erro: a closure pode viver mais que nome; falta move.",
        "en": "Error: the closure may outlive nome; move is missing.",
        "certa": true
       },
       {
        "pt": "Compila, mas trava ao rodar.",
        "en": "It compiles, but crashes when run."
       }
      ],
      "explicacao": {
       "pt": "O compilador não tem como saber se a thread termina antes da função que a criou, então ela não pode só emprestar nome. O diagnóstico E0373 sugere exatamente: use move.",
       "en": "The compiler cannot know whether the thread ends before the function that created it, so it cannot just borrow nome. Diagnostic E0373 suggests exactly that: use move."
      },
      "codigo": "use std::thread;\n\nfn main() {\n    let nome = String::from(\"setor B\");\n    let h = thread::spawn(|| {\n        println!(\"trabalhando no {nome}\");\n    });\n    h.join().unwrap();\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0373]: closure may outlive the current function, but it borrows `nome`, which is owned by the current function\n --> src/main.rs:5:27\n  |\n5 |     let h = thread::spawn(|| {\n  |                           ^^ may outlive borrowed value `nome`\n6 |         println!(\"trabalhando no {nome}\");\n  |                                   ---- `nome` is borrowed here\n  |\nnote: function requires argument type to outlive `'static`\n --> src/main.rs:5:13\n  |\n5 |       let h = thread::spawn(|| {\n  |  _____________^\n6 | |         println!(\"trabalhando no {nome}\");\n7 | |     });\n  | |______^\nhelp: to force the closure to take ownership of `nome` (and any other referenced variables), use the `move` keyword\n  |\n5 |     let h = thread::spawn(move || {\n  |                           ++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0373`."
      }
     }
    },
    {
     "id": "parallel-treino",
     "tipo": "guiado",
     "personagem": "echo",
     "titulo": {
      "pt": "Treino: trabalho em paralelo",
      "en": "Practice: parallel work"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Threads parecem difíceis, mas seguem as mesmas regras de posse. Vamos treinar com mensagens e um contador.",
       "en": "Threads look hard, but they follow the same ownership rules. Let us practice with messages and a counter."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para a thread mandar uma leitura e o console escrever \"recebido: leitura 42\".",
        "en": "Fill in so the thread sends a reading and the console prints \"recebido: leitura 42\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "move",
          ""
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "recv",
          "send"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "move entrega o transmissor tx para a thread. Do outro lado, recv espera a mensagem chegar.",
        "en": "move hands the transmitter tx over to the thread. On the other side, recv waits for the message to arrive."
       },
       "codigo": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    thread::spawn(__0__ || {\n        tx.send(42).unwrap();\n    });\n    let v = rx.__1__().unwrap();\n    println!(\"recebido: leitura {v}\");\n}",
       "saida": "recebido: leitura 42"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para três threads somarem no mesmo contador: \"contador: 3\".",
        "en": "Fill in so three threads add to the same counter: \"contador: 3\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "Arc::clone(&contador)",
          "contador"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "lock",
          "get_mut"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Arc::clone dá a cada thread uma parte da posse do mesmo contador. lock() espera a vez e libera a alteração para uma thread por vez.",
        "en": "Arc::clone gives each thread a share of ownership of the same counter. lock() waits its turn and allows changes for one thread at a time."
       },
       "codigo": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let contador = Arc::new(Mutex::new(0));\n    let mut alcas = Vec::new();\n    for _ in 0..3 {\n        let c = __0__;\n        alcas.push(thread::spawn(move || {\n            *c.__1__().unwrap() += 1;\n        }));\n    }\n    for a in alcas {\n        a.join().unwrap();\n    }\n    println!(\"contador: {}\", *contador.lock().unwrap());\n}",
       "saida": "contador: 3"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para uma thread contar os itens e devolver o resultado.",
        "en": "Put in order so a thread counts the items and returns the result."
       },
       "explicacao": {
        "pt": "Os dados existem, a thread leva os dados com move, join espera o resultado e só então dá para mostrar.",
        "en": "The data exists, the thread takes it with move, join waits for the result and only then can you show it."
       },
       "prefixo": "use std::thread;\n\nfn main() {",
       "linhas": [
        "    let dados = vec![1, 2, 3];",
        "    let h = thread::spawn(move || dados.len());",
        "    let n = h.join().unwrap();",
        "    println!(\"a thread contou {n} itens\");"
       ],
       "ordem": [
        1,
        2,
        3,
        0
       ],
       "sufixo": "}",
       "saida": "a thread contou 3 itens"
      }
     ]
    },
    {
     "id": "parallel-entrega",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Dois setores, uma entrega",
      "en": "Two sectors, one delivery"
     },
     "falhaInicial": "compilacao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Os setores A e B mandam seus relatórios ao mesmo console, cada um pela sua thread.",
       "en": "Sectors A and B send their reports to the same console, each from its own thread."
      },
      {
       "pt": "Só que existe um transmissor só, e as duas threads querem levá-lo.",
       "en": "But there is only one transmitter, and both threads want to take it."
      }
     ],
     "objetivo": {
      "pt": "entregas deve receber os dois relatórios, \"setor A\" e \"setor B\", sem supor qual chega primeiro.",
      "en": "entregas must receive both reports, \"setor A\" and \"setor B\", without assuming which arrives first."
     },
     "estado": {
      "antes": {
       "pt": "Console de comunicações: um setor ficou sem transmissor.",
       "en": "Comms console: one sector was left without a transmitter."
      },
      "depois": {
       "pt": "Console de comunicações: os dois relatórios chegaram.",
       "en": "Comms console: both reports arrived."
      }
     },
     "pistas": [
      {
       "pt": "Cada thread precisa do seu próprio transmissor.",
       "en": "Each thread needs its own transmitter."
      },
      {
       "pt": "tx.clone() cria outro transmissor para o mesmo canal.",
       "en": "tx.clone() creates another transmitter for the same channel."
      },
      {
       "pt": "Antes das threads: let tx_b = tx.clone(); e use tx_b na segunda thread.",
       "en": "Before the threads: let tx_b = tx.clone(); and use tx_b in the second thread."
      }
     ],
     "solucaoComentario": {
      "pt": "Com um transmissor por thread, as duas mensagens chegam. O sort garante a verificação sem depender da ordem de chegada.",
      "en": "With one transmitter per thread, both messages arrive. The sort makes the check independent of arrival order."
     },
     "falhas": {
      "entregas": {
       "pt": "Os dois relatórios não chegaram certos.",
       "en": "The two reports did not arrive correctly."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "A thread usa lote sem move. Compila?",
       "en": "The thread uses lote without move. Does it compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: a thread está escrita dentro de main, então enxerga todas as variáveis dele.",
        "en": "Yes: the thread is written inside main, so it can see every one of its variables."
       },
       {
        "pt": "Não: nada garante que a thread termine antes de main, então leve lote com move.",
        "en": "No: nothing guarantees the thread ends before main, so take lote with move.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O diagnóstico sugere acrescentar move. Posse e tempo de vida continuam valendo entre threads.",
       "en": "The diagnostic suggests adding move. Ownership and lifetimes still apply across threads."
      },
      "codigo": "use std::thread;\n\nfn main() {\n    let lote = vec![1, 2, 3];\n    let t = thread::spawn(|| {\n        println!(\"{:?}\", lote);\n    });\n    t.join().unwrap();\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0373]: closure may outlive the current function, but it borrows `lote`, which is owned by the current function\n --> src/main.rs:5:27\n  |\n5 |     let t = thread::spawn(|| {\n  |                           ^^ may outlive borrowed value `lote`\n6 |         println!(\"{:?}\", lote);\n  |                          ---- `lote` is borrowed here\n  |\nnote: function requires argument type to outlive `'static`\n --> src/main.rs:5:13\n  |\n5 |       let t = thread::spawn(|| {\n  |  _____________^\n6 | |         println!(\"{:?}\", lote);\n7 | |     });\n  | |______^\nhelp: to force the closure to take ownership of `lote` (and any other referenced variables), use the `move` keyword\n  |\n5 |     let t = thread::spawn(move || {\n  |                           ++++\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0373`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre a segunda thread?",
       "en": "What does the compiler say about the second thread?"
      },
      "opcoes": [
       {
        "pt": "Nada, as duas threads podem usar o mesmo tx.",
        "en": "Nothing, both of the threads can use the same tx."
       },
       {
        "pt": "Que tx já foi movido para a primeira thread.",
        "en": "That tx was already moved into the first thread.",
        "certa": true
       },
       {
        "pt": "Que falta mut em tx.",
        "en": "That tx needs mut."
       }
      ],
      "explicacao": {
       "pt": "move leva o tx para dentro da primeira closure. Para a segunda, ele não existe mais: é o mesmo erro de uso após move do mundo 04.",
       "en": "move takes tx into the first closure. For the second one it no longer exists: the same use-after-move error as in world 04."
      },
      "codigo": "use std::sync::mpsc;\nuse std::thread;\n\nfn entregas() -> Vec<String> {\n    let (tx, rx) = mpsc::channel();\n    let a = thread::spawn(move || {\n        tx.send(String::from(\"setor A\")).unwrap();\n    });\n    let b = thread::spawn(move || {\n        tx.send(String::from(\"setor B\")).unwrap();\n    });\n    a.join().unwrap();\n    b.join().unwrap();\n    let mut recebidas: Vec<String> = rx.iter().collect();\n    recebidas.sort();\n    recebidas\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0382]: use of moved value: `tx`\n  --> src/main.rs:9:27\n   |\n 5 |     let (tx, rx) = mpsc::channel();\n   |          -- move occurs because `tx` has type `std::sync::mpsc::Sender<String>`, which does not implement the `Copy` trait\n 6 |     let a = thread::spawn(move || {\n   |                           ------- value moved into closure here\n 7 |         tx.send(String::from(\"setor A\")).unwrap();\n   |         -- variable moved due to use in closure\n 8 |     });\n 9 |     let b = thread::spawn(move || {\n   |                           ^^^^^^^ value used here after move\n10 |         tx.send(String::from(\"setor B\")).unwrap();\n   |         -- use occurs due to use in closure\n   |\nhelp: consider cloning the value before moving it into the closure\n   |\n 6 ~     let value = tx.clone();\n 7 ~     let a = thread::spawn(move || {\n 8 ~         value.send(String::from(\"setor A\")).unwrap();\n   |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0382`."
      }
     },
     "codigo": {
      "inicial": "use std::sync::mpsc;\nuse std::thread;\n\nfn entregas() -> Vec<String> {\n    let (tx, rx) = mpsc::channel();\n    let a = thread::spawn(move || {\n        tx.send(String::from(\"setor A\")).unwrap();\n    });\n    let b = thread::spawn(move || {\n        tx.send(String::from(\"setor B\")).unwrap();\n    });\n    a.join().unwrap();\n    b.join().unwrap();\n    let mut recebidas: Vec<String> = rx.iter().collect();\n    recebidas.sort();\n    recebidas\n}\n",
      "oculto": "\nfn main() {\n    let recebidas = entregas();\n    assert_eq!(recebidas, vec![String::from(\"setor A\"), String::from(\"setor B\")], \"HERMIT_FALHA:entregas\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "use std::sync::mpsc;\nuse std::thread;\n\nfn entregas() -> Vec<String> {\n    let (tx, rx) = mpsc::channel();\n    let tx_b = tx.clone(); // cada trabalhador leva o seu transmissor\n    let a = thread::spawn(move || {\n        tx.send(String::from(\"setor A\")).unwrap();\n    });\n    let b = thread::spawn(move || {\n        tx_b.send(String::from(\"setor B\")).unwrap();\n    });\n    a.join().unwrap();\n    b.join().unwrap();\n    // ordena: não dá para supor quem chega primeiro\n    let mut recebidas: Vec<String> = rx.iter().collect();\n    recebidas.sort();\n    recebidas\n}\n"
     }
    },
    {
     "id": "parallel-contador",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "Contador compartilhado",
      "en": "Shared counter"
     },
     "falhaInicial": "compilacao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Quatro robôs registram cada um uma peça no mesmo contador.",
       "en": "Four robots each register one part on the same counter."
      },
      {
       "pt": "Alguém usou Rc para dividir o contador, mas Rc não foi feito para threads.",
       "en": "Someone used Rc to share the counter, but Rc was not made for threads."
      }
     ],
     "objetivo": {
      "pt": "contar deve devolver 4, com as quatro threads somando no mesmo contador.",
      "en": "contar must return 4, with all four threads adding to the same counter."
     },
     "estado": {
      "antes": {
       "pt": "Contador de peças: travado, posse dividida de forma insegura.",
       "en": "Parts counter: stuck, ownership shared unsafely."
      },
      "depois": {
       "pt": "Contador de peças: 4 registros, um por robô.",
       "en": "Parts counter: 4 records, one per robot."
      }
     },
     "pistas": [
      {
       "pt": "O problema é o tipo que divide a posse, não o Mutex.",
       "en": "The problem is the type that shares ownership, not the Mutex."
      },
      {
       "pt": "Arc é o Rc seguro para threads (A de atômico).",
       "en": "Arc is the thread-safe Rc (A for atomic)."
      },
      {
       "pt": "Troque Rc por Arc (e use std::sync::Arc).",
       "en": "Replace Rc with Arc (and use std::sync::Arc)."
      }
     ],
     "solucaoComentario": {
      "pt": "Arc divide a posse entre threads com contagem atômica; Mutex organiza quem altera. Juntos, nenhuma soma se perde.",
      "en": "Arc shares ownership between threads with atomic counting; Mutex organizes who changes it. Together, no increment is lost."
     },
     "falhas": {
      "total": {
       "pt": "O contador não chegou a 4.",
       "en": "The counter did not reach 4."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Rc usado numa thread só, sem spawn. Compila?",
       "en": "Rc used on a single thread, without spawn. Does it compile?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "Sim: Rc serve para dividir posse dentro de uma mesma thread.",
        "en": "Yes: Rc is for sharing ownership within a single thread.",
        "certa": true
       },
       {
        "pt": "Não: Rc só compila quando o programa tem mais de uma thread rodando.",
        "en": "No: Rc only compiles when the program has more than one thread running."
       }
      ],
      "explicacao": {
       "pt": "Rc é mais leve que Arc e ótimo numa thread só. A restrição aparece só quando ele tenta cruzar threads.",
       "en": "Rc is lighter than Arc and great on a single thread. The restriction only appears when it tries to cross threads."
      },
      "codigo": "use std::rc::Rc;\n\nfn main() {\n    let peca = Rc::new(String::from(\"ENG-7\"));\n    let outra = Rc::clone(&peca);\n    println!(\"{} {} donos: {}\", peca, outra, Rc::strong_count(&peca));\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "ENG-7 ENG-7 donos: 2"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "Por que o compilador recusa este código?",
       "en": "Why does the compiler refuse this code?"
      },
      "opcoes": [
       {
        "pt": "Porque Mutex não funciona com números, só com texto e listas.",
        "en": "Because Mutex does not work with numbers, only with text and lists."
       },
       {
        "pt": "Porque Rc não pode ser enviado entre threads com segurança.",
        "en": "Because Rc cannot be sent between threads safely.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Rc conta donos sem proteção contra acessos simultâneos. O compilador sabe disso pela trait Send e recusa antes de rodar.",
       "en": "Rc counts owners without protection against simultaneous access. The compiler knows this through the Send trait and refuses before running."
      },
      "codigo": "use std::rc::Rc;\nuse std::sync::Mutex;\nuse std::thread;\n\nfn contar() -> u32 {\n    let total = Rc::new(Mutex::new(0));\n    let mut tarefas = Vec::new();\n    for _ in 0..4 {\n        let total = Rc::clone(&total);\n        tarefas.push(thread::spawn(move || {\n            *total.lock().unwrap() += 1;\n        }));\n    }\n    for t in tarefas {\n        t.join().unwrap();\n    }\n    let valor = *total.lock().unwrap();\n    valor\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0277]: `Rc<std::sync::Mutex<u32>>` cannot be sent between threads safely\n  --> src/main.rs:10:36\n   |\n10 |           tarefas.push(thread::spawn(move || {\n   |                        ------------- ^------\n   |                        |             |\n   |  ______________________|_____________within this `{closure@src/main.rs:10:36: 10:43}`\n   | |                      |\n   | |                      required by a bound introduced by this call\n11 | |             *total.lock().unwrap() += 1;\n12 | |         }));\n   | |_________^ `Rc<std::sync::Mutex<u32>>` cannot be sent between threads safely\n   |\n   = help: within `{closure@src/main.rs:10:36: 10:43}`, the trait `Send` is not implemented for `Rc<std::sync::Mutex<u32>>`\nnote: required because it's used within this closure\n  --> src/main.rs:10:36\n   |\n10 |         tarefas.push(thread::spawn(move || {\n   |                                    ^^^^^^^\nnote: required by a bound in `spawn`\n  --> /rustc/2d8144b7880597b6e6d3dfd63a9a9efae3f533d3/library/std/src/thread/functions.rs:125:0\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0277`."
      }
     },
     "codigo": {
      "inicial": "use std::rc::Rc;\nuse std::sync::Mutex;\nuse std::thread;\n\nfn contar() -> u32 {\n    let total = Rc::new(Mutex::new(0));\n    let mut tarefas = Vec::new();\n    for _ in 0..4 {\n        let total = Rc::clone(&total);\n        tarefas.push(thread::spawn(move || {\n            *total.lock().unwrap() += 1;\n        }));\n    }\n    for t in tarefas {\n        t.join().unwrap();\n    }\n    let valor = *total.lock().unwrap();\n    valor\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(contar(), 4, \"HERMIT_FALHA:total\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn contar() -> u32 {\n    // Arc é o contador de donos que pode ser compartilhado entre threads\n    let total = Arc::new(Mutex::new(0));\n    let mut tarefas = Vec::new();\n    for _ in 0..4 {\n        let total = Arc::clone(&total);\n        tarefas.push(thread::spawn(move || {\n            *total.lock().unwrap() += 1;\n        }));\n    }\n    for t in tarefas {\n        t.join().unwrap();\n    }\n    let valor = *total.lock().unwrap();\n    valor\n}\n"
     }
    },
    {
     "id": "parallel-desafio",
     "tipo": "desafio",
     "personagem": "echo",
     "titulo": {
      "pt": "Desafio: somar em paralelo",
      "en": "Challenge: add in parallel"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "A carga do dia chegou em lotes. Cada lote pode ser somado por uma thread, ao mesmo tempo que os outros.",
       "en": "Today's load arrived in batches. Each batch can be added by a thread, at the same time as the others."
      },
      {
       "pt": "As threads mandam o resultado por um canal, e a central soma tudo no fim.",
       "en": "The threads send their result through a channel, and the hub adds everything at the end."
      }
     ],
     "objetivo": {
      "pt": "somar_em_paralelo deve criar uma thread por lote, receber as somas pelo canal e devolver o total.",
      "en": "somar_em_paralelo must create one thread per batch, receive the sums through the channel and return the total."
     },
     "estado": {
      "antes": {
       "pt": "Central de carga: nenhuma soma recebida.",
       "en": "Load hub: no sum received."
      },
      "depois": {
       "pt": "Central de carga: 3 lotes somados, total 136.",
       "en": "Load hub: 3 batches added, total 136."
      }
     },
     "pistas": [
      {
       "pt": "Crie o canal com mpsc::channel() e dê a cada thread o seu tx.clone().",
       "en": "Create the channel with mpsc::channel() and give each thread its own tx.clone()."
      },
      {
       "pt": "Dentro de thread::spawn(move || ...), some a parte e chame tx.send(soma).unwrap().",
       "en": "Inside thread::spawn(move || ...), add the batch and call tx.send(soma).unwrap()."
      },
      {
       "pt": "Antes de somar o que chegou com rx.iter().sum(), chame drop(tx). Sem isso, o canal nunca fecha.",
       "en": "Before adding what arrived with rx.iter().sum(), call drop(tx). Without it, the channel never closes."
      }
     ],
     "solucaoComentario": {
      "pt": "Cada thread é dona da sua parte (move) e só conversa pelo canal: nada é compartilhado, então não há disputa. O drop(tx) avisa que ninguém mais vai enviar.",
      "en": "Each thread owns its batch (move) and only talks through the channel: nothing is shared, so there is no race. drop(tx) says nobody else will send."
     },
     "falhas": {
      "soma": {
       "pt": "O total dos lotes não confere.",
       "en": "The batch total does not match."
      },
      "muitas": {
       "pt": "Com seis lotes, o total não confere.",
       "en": "With six batches, the total does not match."
      },
      "vazio": {
       "pt": "Sem lotes, o total deve ser 0.",
       "en": "With no batches, the total must be 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Três threads mandam 1, 2 e 3 pelo canal, em ordem imprevisível. O que aparece?",
       "en": "Three threads send 1, 2 and 3 through the channel, in an unpredictable order. What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "6, sempre.",
        "en": "6, always.",
        "certa": true
       },
       {
        "pt": "Um número diferente a cada execução.",
        "en": "A different number on each run."
       },
       {
        "pt": "Nada: o programa fica esperando para sempre.",
        "en": "Nothing: the program waits forever."
       }
      ],
      "explicacao": {
       "pt": "A ordem de chegada muda, mas a soma não. E como o tx original foi descartado com drop, o laço termina quando a última thread acaba.",
       "en": "The arrival order changes, but the sum does not. And since the original tx was dropped, the loop ends when the last thread finishes."
      },
      "codigo": "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for i in 1..=3 {\n        let tx = tx.clone();\n        thread::spawn(move || tx.send(i).unwrap());\n    }\n    drop(tx);\n    let total: u32 = rx.iter().sum();\n    println!(\"{total}\");\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "6"
      }
     },
     "codigo": {
      "inicial": "use std::sync::mpsc;\nuse std::thread;\n\nfn somar_em_paralelo(partes: Vec<Vec<u32>>) -> u32 {\n    // Uma thread para cada parte: cada uma soma a sua parte\n    // e manda o resultado pelo canal. No fim, some tudo o que chegou.\n    0\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(somar_em_paralelo(vec![vec![1, 2, 3], vec![10, 20], vec![100]]), 136, \"HERMIT_FALHA:soma\");\n    assert_eq!(somar_em_paralelo(vec![vec![5; 4]; 6]), 120, \"HERMIT_FALHA:muitas\");\n    assert_eq!(somar_em_paralelo(Vec::new()), 0, \"HERMIT_FALHA:vazio\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "use std::sync::mpsc;\nuse std::thread;\n\nfn somar_em_paralelo(partes: Vec<Vec<u32>>) -> u32 {\n    let (tx, rx) = mpsc::channel();\n    for parte in partes {\n        let tx = tx.clone(); // cada thread leva o seu transmissor\n        thread::spawn(move || {\n            let soma: u32 = parte.iter().sum();\n            tx.send(soma).unwrap();\n        });\n    }\n    drop(tx); // sem este, o recebimento esperaria para sempre\n    rx.iter().sum()\n}\n"
     }
    }
   ]
  },
  {
   "id": "cargo",
   "numero": 11,
   "ato": 4,
   "nome": {
    "pt": "Cargo",
    "en": "Cargo"
   },
   "tema": {
    "pt": "Módulos, visibilidade, crates e organização",
    "en": "Modules, visibility, crates and organization"
   },
   "cena": "cargo",
   "missoes": [
    {
     "id": "cargo-modulos",
     "tipo": "licao",
     "personagem": "echo",
     "titulo": {
      "pt": "Organizar a oficina",
      "en": "Organizing the workshop"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "mod agrupa código relacionado num módulo, como gavetas da oficina. Tudo é privado por padrão: só o que tem pub pode ser usado de fora. Assim cada módulo mostra só o que deve.",
        "en": "mod groups related code into a module, like workshop drawers. Everything is private by default: only what has pub can be used from outside. That way each module shows only what it should."
       },
       "codigo": "mod oficina {\n    pub fn saudacao() -> &'static str {\n        \"Oficina pronta\"\n    }\n\n    fn segredo() -> u32 {\n        42\n    }\n\n    pub fn resposta() -> u32 {\n        segredo()\n    }\n}\n\nfn main() {\n    println!(\"{} ({})\", oficina::saudacao(), oficina::resposta());\n}",
       "saida": "Oficina pronta (42)"
      },
      {
       "texto": {
        "pt": "use traz um nome para perto, para não escrever o caminho inteiro toda vez. HashMap, da biblioteca padrão, guarda pares chave e valor. Comentários com /// viram documentação.",
        "en": "use brings a name close, so you do not write the full path every time. HashMap, from the standard library, stores key and value pairs. Comments with /// become documentation."
       },
       "palpite": {
        "erradas": [
         "ENG-7: 5",
         "ROT-2: 5"
        ],
        "porque": {
         "pt": "c[\"ENG-7\"] busca o valor guardado com essa chave, que é 3. O 5 pertence a ROT-2.",
         "en": "c[\"ENG-7\"] looks up the value stored under that key, which is 3. The 5 belongs to ROT-2."
        }
       },
       "codigo": "use std::collections::HashMap;\n\n/// Conta quantas peças existem de cada código.\nfn catalogo() -> HashMap<&'static str, u32> {\n    let mut pecas = HashMap::new();\n    pecas.insert(\"ENG-7\", 3);\n    pecas.insert(\"ROT-2\", 5);\n    pecas\n}\n\nfn main() {\n    let c = catalogo();\n    println!(\"ENG-7: {}\", c[\"ENG-7\"]);\n}",
       "saida": "ENG-7: 3"
      },
      {
       "texto": {
        "pt": "Num projeto de verdade, o Cargo organiza tudo: cargo new cria o projeto, o Cargo.toml lista o nome, a versão e as dependências (crates de crates.io), cargo build compila, cargo test roda os testes e cargo doc gera a documentação. Aqui na estação tudo cabe num arquivo, mas as regras de módulos e visibilidade são as mesmas.",
        "en": "In a real project, Cargo organizes everything: cargo new creates the project, Cargo.toml lists the name, version and dependencies (crates from crates.io), cargo build compiles, cargo test runs the tests and cargo doc generates documentation. Here on the station everything fits in one file, but the module and visibility rules are the same."
       }
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "Este programa compila?",
       "en": "Does this program compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim, mostra 80: quem importa um módulo vê tudo.",
        "en": "Yes, it shows 80: importing a module reveals everything."
       },
       {
        "pt": "Não: nivel é privado do módulo energia.",
        "en": "No: nivel is private to the energia module.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Sem pub, a função só existe para quem está dentro do módulo. O diagnóstico aponta onde ela foi definida.",
       "en": "Without pub, the function only exists for code inside the module. The diagnostic points to where it was defined."
      },
      "codigo": "mod energia {\n    fn nivel() -> u32 {\n        80\n    }\n}\n\nfn main() {\n    println!(\"{}\", energia::nivel());\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0603]: function `nivel` is private\n --> src/main.rs:8:29\n  |\n8 |     println!(\"{}\", energia::nivel());\n  |                             ^^^^^ private function\n  |\nnote: the function `nivel` is defined here\n --> src/main.rs:2:5\n  |\n2 |     fn nivel() -> u32 {\n  |     ^^^^^^^^^^^^^^^^^\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0603`."
      }
     }
    },
    {
     "id": "cargo-hashmap",
     "tipo": "licao",
     "personagem": "torque",
     "titulo": {
      "pt": "Catálogo com HashMap",
      "en": "A catalog with HashMap"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "HashMap guarda pares chave e valor, como um catálogo. insert coloca um par, ou troca o valor se a chave já existe. len diz quantos pares há.",
        "en": "HashMap stores key and value pairs, like a catalog. insert adds a pair, or replaces the value if the key already exists. len says how many pairs there are."
       },
       "codigo": "use std::collections::HashMap;\n\nfn main() {\n    let mut estoque = HashMap::new();\n    estoque.insert(\"parafuso\", 120);\n    estoque.insert(\"porca\", 80);\n    estoque.insert(\"parafuso\", 150);\n    println!(\"{} itens, parafusos: {}\", estoque.len(), estoque[\"parafuso\"]);\n}",
       "saida": "2 itens, parafusos: 150"
      },
      {
       "texto": {
        "pt": "get devolve um Option: Some(valor) se a chave existe, None se não existe. Assim procurar algo fora do catálogo não trava.",
        "en": "get returns an Option: Some(value) if the key exists, None if it does not. That way looking for something outside the catalog does not crash."
       },
       "palpite": {
        "erradas": [
         "arruelas: 80",
         "arruelas: 0"
        ],
        "porque": {
         "pt": "Só porca foi cadastrada. Para arruela, get devolve None, e o match segue por esse caminho.",
         "en": "Only porca was registered. For arruela, get returns None, and match takes that path."
        }
       },
       "codigo": "use std::collections::HashMap;\n\nfn main() {\n    let mut estoque = HashMap::new();\n    estoque.insert(\"porca\", 80);\n    match estoque.get(\"arruela\") {\n        Some(q) => println!(\"arruelas: {q}\"),\n        None => println!(\"arruela não cadastrada\"),\n    }\n}",
       "saida": "arruela não cadastrada"
      },
      {
       "texto": {
        "pt": "entry(chave).or_insert(0) pega o valor da chave, criando com 0 se ela ainda não existe. É o jeito clássico de contar coisas.",
        "en": "entry(key).or_insert(0) gets the value for the key, creating it with 0 if it does not exist yet. It is the classic way to count things."
       },
       "codigo": "use std::collections::HashMap;\n\nfn main() {\n    let pedidos = [\"porca\", \"parafuso\", \"porca\", \"porca\"];\n    let mut contagem = HashMap::new();\n    for p in pedidos {\n        *contagem.entry(p).or_insert(0) += 1;\n    }\n    println!(\"porcas: {}, parafusos: {}\", contagem[\"porca\"], contagem[\"parafuso\"]);\n}",
       "saida": "porcas: 3, parafusos: 1"
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que este programa escreve?",
       "en": "What does this program print?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "3 1",
        "en": "3 1"
       },
       {
        "pt": "3 5",
        "en": "3 5"
       },
       {
        "pt": "2 5",
        "en": "2 5",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "A segunda vez que \"A\" entra, ele troca o valor em vez de criar outro par. Ficam 2 pares, e \"A\" vale 5.",
       "en": "The second time \"A\" goes in, it replaces the value instead of creating another pair. There are 2 pairs, and \"A\" is 5."
      },
      "codigo": "use std::collections::HashMap;\n\nfn main() {\n    let mut m = HashMap::new();\n    m.insert(\"A\", 1);\n    m.insert(\"B\", 2);\n    m.insert(\"A\", 5);\n    println!(\"{} {}\", m.len(), m[\"A\"]);\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "2 5"
      }
     }
    },
    {
     "id": "cargo-treino",
     "tipo": "guiado",
     "personagem": "hermit",
     "titulo": {
      "pt": "Treino: organizar a oficina",
      "en": "Practice: organizing the workshop"
     },
     "xp": 30,
     "briefing": [
      {
       "pt": "Último treino antes da engenharia: módulos, pub, use e catálogos.",
       "en": "Last practice before engineering: modules, pub, use and catalogs."
      }
     ],
     "exercicios": [
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para o painel ler o nível guardado no módulo: \"nível 80\".",
        "en": "Fill in so the panel reads the level kept in the module: \"nível 80\"."
       },
       "lacunas": [
        {
         "opcoes": [
          "pub",
          ""
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "oficina::nivel",
          "nivel",
          "oficina.nivel"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "Tudo num módulo é privado por padrão: pub abre a gaveta. De fora, o caminho usa :: entre o módulo e o nome.",
        "en": "Everything in a module is private by default: pub opens the drawer. From outside, the path uses :: between module and name."
       },
       "codigo": "mod oficina {\n    __0__ fn nivel() -> i32 {\n        80\n    }\n}\n\nfn main() {\n    println!(\"nível {}\", __1__());\n}",
       "saida": "nível 80"
      },
      {
       "tipo": "lacunas",
       "texto": {
        "pt": "Complete para montar um catálogo com 2 códigos.",
        "en": "Fill in to build a catalog with 2 codes."
       },
       "lacunas": [
        {
         "opcoes": [
          "use",
          "mod",
          "pub"
         ],
         "certa": 0
        },
        {
         "opcoes": [
          "insert",
          "push",
          "get"
         ],
         "certa": 0
        }
       ],
       "explicacao": {
        "pt": "use traz HashMap da biblioteca padrão para perto. Em HashMap, quem coloca pares é insert; push é de Vec.",
        "en": "use brings HashMap from the standard library close by. In a HashMap, insert adds pairs; push belongs to Vec."
       },
       "codigo": "__0__ std::collections::HashMap;\n\nfn main() {\n    let mut catalogo = HashMap::new();\n    catalogo.__1__(\"ENG-7\", \"motor\");\n    catalogo.insert(\"VAL-2\", \"válvula\");\n    println!(\"{} códigos\", catalogo.len());\n}",
       "saida": "2 códigos"
      },
      {
       "tipo": "montar",
       "texto": {
        "pt": "Ponha em ordem para contar as porcas pedidas: \"porcas: 2\".",
        "en": "Put in order to count the nuts ordered: \"porcas: 2\"."
       },
       "explicacao": {
        "pt": "O catálogo nasce vazio, o for passa por cada pedido somando 1, a chave } fecha o laço, e só no fim a contagem é mostrada uma vez.",
        "en": "The catalog starts empty, the for goes through each order adding 1, the } closes the loop, and only at the end the count is shown once."
       },
       "prefixo": "use std::collections::HashMap;\n\nfn main() {\n    let pedidos = [\"porca\", \"porca\", \"parafuso\"];",
       "linhas": [
        "    let mut contagem = HashMap::new();",
        "    for p in pedidos {",
        "        *contagem.entry(p).or_insert(0) += 1;",
        "    }",
        "    println!(\"porcas: {}\", contagem[\"porca\"]);"
       ],
       "ordem": [
        1,
        3,
        4,
        2,
        0
       ],
       "sufixo": "}",
       "saida": "porcas: 2"
      }
     ]
    },
    {
     "id": "cargo-pub",
     "tipo": "reparo",
     "personagem": "torque",
     "titulo": {
      "pt": "Gaveta trancada",
      "en": "Locked drawer"
     },
     "falhaInicial": "compilacao",
     "xp": 50,
     "briefing": [
      {
       "pt": "O painel precisa ler o nível de energia, guardado em oficina::energia.",
       "en": "The panel needs to read the energy level, kept in oficina::energia."
      },
      {
       "pt": "O módulo energia é público, mas a função de dentro ficou trancada.",
       "en": "The energia module is public, but the function inside stayed locked."
      }
     ],
     "objetivo": {
      "pt": "painel deve devolver 80, lendo oficina::energia::nivel().",
      "en": "painel must return 80, reading oficina::energia::nivel()."
     },
     "estado": {
      "antes": {
       "pt": "Painel: sem acesso ao nível de energia.",
       "en": "Panel: no access to the energy level."
      },
      "depois": {
       "pt": "Painel: nível de energia 80.",
       "en": "Panel: energy level 80."
      }
     },
     "pistas": [
      {
       "pt": "O módulo já é pub; falta um item dentro dele.",
       "en": "The module is already pub; one item inside it is missing."
      },
      {
       "pt": "pub também vale para funções.",
       "en": "pub also applies to functions."
      },
      {
       "pt": "Na linha 3, troque fn nivel por pub fn nivel.",
       "en": "On line 3, change fn nivel to pub fn nivel."
      }
     ],
     "solucaoComentario": {
      "pt": "Com pub fn, o nível fica visível fora do módulo. Abrir só o necessário mantém a oficina organizada.",
      "en": "With pub fn, the level becomes visible outside the module. Opening only what is needed keeps the workshop tidy."
     },
     "falhas": {
      "nivel": {
       "pt": "O painel não leu 80.",
       "en": "The panel did not read 80."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "A struct é pub, mas o campo carga não. Ler g.carga de fora compila?",
       "en": "The struct is pub, but the carga field is not. Does reading g.carga from outside compile?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Sim: se a struct é pública, os campos dela também são.",
        "en": "Yes: if the struct is public, its fields are public too."
       },
       {
        "pt": "Não: cada campo tem sua própria visibilidade.",
        "en": "No: each field has its own visibility.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Campos privados protegem regras internas: quem está fora usa métodos públicos em vez de mexer direto.",
       "en": "Private fields protect internal rules: outsiders use public methods instead of touching them directly."
      },
      "codigo": "mod oficina {\n    pub struct Gerador {\n        pub nome: String,\n        carga: u32,\n    }\n\n    impl Gerador {\n        pub fn novo(nome: &str) -> Gerador {\n            Gerador { nome: nome.to_string(), carga: 0 }\n        }\n    }\n}\n\nfn main() {\n    let g = oficina::Gerador::novo(\"G1\");\n    println!(\"{} {}\", g.nome, g.carga);\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0616]: field `carga` of struct `Gerador` is private\n  --> src/main.rs:16:33\n   |\n16 |     println!(\"{} {}\", g.nome, g.carga);\n   |                                 ^^^^^ private field\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0616`."
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz?",
       "en": "What does the compiler say?"
      },
      "opcoes": [
       {
        "pt": "Que o caminho está errado.",
        "en": "That the path is wrong."
       },
       {
        "pt": "Que nivel é privada.",
        "en": "That nivel is private.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "O caminho existe, mas a função não foi aberta para fora. Cada nível do caminho precisa ser público.",
       "en": "The path exists, but the function was not opened to the outside. Every level of the path must be public."
      },
      "codigo": "mod oficina {\n    pub mod energia {\n        fn nivel() -> u32 {\n            80\n        }\n    }\n}\n\nfn painel() -> u32 {\n    oficina::energia::nivel()\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0603]: function `nivel` is private\n  --> src/main.rs:10:23\n   |\n10 |     oficina::energia::nivel()\n   |                       ^^^^^ private function\n   |\nnote: the function `nivel` is defined here\n  --> src/main.rs:3:9\n   |\n 3 |         fn nivel() -> u32 {\n   |         ^^^^^^^^^^^^^^^^^\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0603`."
      }
     },
     "codigo": {
      "inicial": "mod oficina {\n    pub mod energia {\n        fn nivel() -> u32 {\n            80\n        }\n    }\n}\n\nfn painel() -> u32 {\n    oficina::energia::nivel()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(painel(), 80, \"HERMIT_FALHA:nivel\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "mod oficina {\n    pub mod energia {\n        pub fn nivel() -> u32 { // pub: visível fora do módulo\n            80\n        }\n    }\n}\n\nfn painel() -> u32 {\n    oficina::energia::nivel()\n}\n"
     }
    },
    {
     "id": "cargo-use",
     "tipo": "reparo",
     "personagem": "echo",
     "titulo": {
      "pt": "Catálogo sem endereço",
      "en": "Catalog without an address"
     },
     "falhaInicial": "compilacao",
     "xp": 40,
     "briefing": [
      {
       "pt": "O catálogo usa um HashMap para contar códigos de peças.",
       "en": "The catalog uses a HashMap to count part codes."
      },
      {
       "pt": "Mas ninguém disse ao programa onde o HashMap mora.",
       "en": "But nobody told the program where HashMap lives."
      }
     ],
     "objetivo": {
      "pt": "catalogo deve devolver 2, o número de códigos cadastrados.",
      "en": "catalogo must return 2, the number of registered codes."
     },
     "estado": {
      "antes": {
       "pt": "Catálogo: tipo HashMap não encontrado.",
       "en": "Catalog: HashMap type not found."
      },
      "depois": {
       "pt": "Catálogo: 2 códigos cadastrados.",
       "en": "Catalog: 2 codes registered."
      }
     },
     "pistas": [
      {
       "pt": "O tipo existe na biblioteca padrão, só falta trazê-lo.",
       "en": "The type exists in the standard library, it just needs to be brought in."
      },
      {
       "pt": "use caminho::Nome; traz um nome para o escopo.",
       "en": "use path::Name; brings a name into scope."
      },
      {
       "pt": "Na primeira linha: use std::collections::HashMap;",
       "en": "On the first line: use std::collections::HashMap;"
      }
     ],
     "solucaoComentario": {
      "pt": "use torna o código mais curto e deixa claro, no topo do arquivo, de onde vem cada coisa.",
      "en": "use makes the code shorter and shows clearly, at the top of the file, where each thing comes from."
     },
     "falhas": {
      "catalogo": {
       "pt": "O catálogo não contou 2 códigos.",
       "en": "The catalog did not count 2 codes."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Sem use, mas com o caminho completo std::collections::HashSet. Inserindo ENG-7 duas vezes, o que aparece?",
       "en": "Without use, but with the full path std::collections::HashSet. Inserting ENG-7 twice, what appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "2",
        "en": "2"
       },
       {
        "pt": "1",
        "en": "1",
        "certa": true
       },
       {
        "pt": "Não compila.",
        "en": "It does not compile."
       }
      ],
      "explicacao": {
       "pt": "O caminho completo funciona sem use. E um HashSet guarda cada valor uma vez só.",
       "en": "The full path works without use. And a HashSet keeps each value only once."
      },
      "codigo": "fn main() {\n    let mut vistos = std::collections::HashSet::new();\n    vistos.insert(\"ENG-7\");\n    vistos.insert(\"ENG-7\");\n    println!(\"{}\", vistos.len());\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "1"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que o compilador diz sobre HashMap::new()?",
       "en": "What does the compiler say about HashMap::new()?"
      },
      "opcoes": [
       {
        "pt": "Que HashMap não foi declarado neste escopo, e sugere o use certo.",
        "en": "That HashMap was not declared in this scope, and suggests the right use.",
        "certa": true
       },
       {
        "pt": "Que HashMap precisa de mut, porque um mapa vazio sempre vai receber itens.",
        "en": "That HashMap needs mut, because an empty map is always going to receive items."
       }
      ],
      "explicacao": {
       "pt": "Só alguns nomes vêm prontos (o prelúdio). O resto precisa de use ou do caminho completo, e o diagnóstico mostra qual.",
       "en": "Only some names come ready (the prelude). The rest needs use or the full path, and the diagnostic shows which."
      },
      "codigo": "fn catalogo() -> usize {\n    let mut pecas = HashMap::new();\n    pecas.insert(\"ENG-7\", 3);\n    pecas.insert(\"ROT-2\", 5);\n    pecas.len()\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0433]: cannot find type `HashMap` in this scope\n --> src/main.rs:2:21\n  |\n2 |     let mut pecas = HashMap::new();\n  |                     ^^^^^^^ use of undeclared type `HashMap`\n  |\nhelp: consider importing this struct\n  |\n1 + use std::collections::HashMap;\n  |\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0433`."
      }
     },
     "codigo": {
      "inicial": "fn catalogo() -> usize {\n    let mut pecas = HashMap::new();\n    pecas.insert(\"ENG-7\", 3);\n    pecas.insert(\"ROT-2\", 5);\n    pecas.len()\n}\n",
      "oculto": "\nfn main() {\n    assert_eq!(catalogo(), 2, \"HERMIT_FALHA:catalogo\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "use std::collections::HashMap; // traz o tipo da biblioteca padrão para este escopo\n\nfn catalogo() -> usize {\n    let mut pecas = HashMap::new();\n    pecas.insert(\"ENG-7\", 3);\n    pecas.insert(\"ROT-2\", 5);\n    pecas.len()\n}\n"
     }
    },
    {
     "id": "cargo-desafio",
     "tipo": "desafio",
     "personagem": "torque",
     "titulo": {
      "pt": "Desafio: o inventário do módulo",
      "en": "Challenge: the module inventory"
     },
     "falhaInicial": "resultado",
     "xp": 50,
     "briefing": [
      {
       "pt": "O módulo estoque guarda a contagem de peças. Ele é público para o resto da estação usar.",
       "en": "The estoque module keeps the parts count. It is public so the rest of the station can use it."
      },
      {
       "pt": "Preciso saber quantas vezes cada peça aparece na lista do dia.",
       "en": "I need to know how many times each part appears on today's list."
      }
     ],
     "objetivo": {
      "pt": "estoque::contar deve devolver um HashMap com cada peça e quantas vezes ela aparece.",
      "en": "estoque::contar must return a HashMap with each part and how many times it appears."
     },
     "estado": {
      "antes": {
       "pt": "Inventário: mapa vazio.",
       "en": "Inventory: empty map."
      },
      "depois": {
       "pt": "Inventário: 3 parafusos, 1 porca, 1 arruela.",
       "en": "Inventory: 3 screws, 1 nut, 1 washer."
      }
     },
     "pistas": [
      {
       "pt": "Crie um HashMap::new() mutável e percorra os itens.",
       "en": "Create a mutable HashMap::new() and loop over the items."
      },
      {
       "pt": "entry(chave).or_insert(0) devolve o contador daquela peça, criando com 0 se ainda não existir.",
       "en": "entry(key).or_insert(0) returns the counter for that part, creating it with 0 if it does not exist yet."
      },
      {
       "pt": "*contagem.entry(item.to_string()).or_insert(0) += 1;",
       "en": "*contagem.entry(item.to_string()).or_insert(0) += 1;"
      }
     ],
     "solucaoComentario": {
      "pt": "O módulo esconde como a contagem é feita e mostra só contar, que é pub. O padrão entry().or_insert() é a forma mais curta de contar com HashMap.",
      "en": "The module hides how counting works and exposes only contar, which is pub. The entry().or_insert() pattern is the shortest way to count with a HashMap."
     },
     "falhas": {
      "contagem": {
       "pt": "A contagem de alguma peça não confere.",
       "en": "The count for some part does not match."
      },
      "pecas": {
       "pt": "O inventário deve ter uma entrada por peça diferente.",
       "en": "The inventory must have one entry per different part."
      },
      "vazio": {
       "pt": "Sem itens, o inventário deve ficar vazio.",
       "en": "With no items, the inventory must be empty."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "A função segredo está dentro do módulo oficina, sem pub. O que acontece ao chamá-la de main?",
       "en": "The segredo function is inside the oficina module, without pub. What happens when main calls it?"
      },
      "esperado": "compilacao",
      "opcoes": [
       {
        "pt": "Mostra 7, porque main enxerga todas as funções do arquivo.",
        "en": "Shows 7, because main can see every function in the file."
       },
       {
        "pt": "Não compila: segredo é privada ao módulo.",
        "en": "It does not compile: segredo is private to the module.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "Tudo em Rust nasce privado. Só o que é marcado com pub pode ser usado fora do módulo.",
       "en": "Everything in Rust starts private. Only what is marked pub can be used outside the module."
      },
      "codigo": "mod oficina {\n    fn segredo() -> u32 {\n        7\n    }\n}\n\nfn main() {\n    println!(\"{}\", oficina::segredo());\n}",
      "resultado": {
       "tipo": "compilacao",
       "texto": "error[E0603]: function `segredo` is private\n --> src/main.rs:8:29\n  |\n8 |     println!(\"{}\", oficina::segredo());\n  |                             ^^^^^^^ private function\n  |\nnote: the function `segredo` is defined here\n --> src/main.rs:2:5\n  |\n2 |     fn segredo() -> u32 {\n  |     ^^^^^^^^^^^^^^^^^^^\n\nerror: aborting due to 1 previous error\n\nFor more information about this error, try `rustc --explain E0603`."
      }
     },
     "codigo": {
      "inicial": "mod estoque {\n    use std::collections::HashMap;\n\n    pub fn contar(itens: &[&str]) -> HashMap<String, u32> {\n        // Conte quantas vezes cada peça aparece.\n        HashMap::new()\n    }\n}\n",
      "oculto": "\nfn main() {\n    let c = estoque::contar(&[\"parafuso\", \"porca\", \"parafuso\", \"arruela\", \"parafuso\"]);\n    assert_eq!(c.get(\"parafuso\"), Some(&3), \"HERMIT_FALHA:contagem\");\n    assert_eq!(c.get(\"porca\"), Some(&1), \"HERMIT_FALHA:contagem\");\n    assert_eq!(c.len(), 3, \"HERMIT_FALHA:pecas\");\n    assert!(estoque::contar(&[]).is_empty(), \"HERMIT_FALHA:vazio\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "mod estoque {\n    use std::collections::HashMap;\n\n    pub fn contar(itens: &[&str]) -> HashMap<String, u32> {\n        let mut contagem = HashMap::new();\n        for item in itens {\n            *contagem.entry(item.to_string()).or_insert(0) += 1; // começa em 0 na primeira vez\n        }\n        contagem\n    }\n}\n"
     }
    }
   ]
  },
  {
   "id": "engineer",
   "numero": 12,
   "ato": 4,
   "nome": {
    "pt": "Engineer",
    "en": "Engineer"
   },
   "tema": {
    "pt": "Integrar, testar, revisar e concluir a estação",
    "en": "Integrate, test, review and finish the station"
   },
   "cena": "engineer",
   "missoes": [
    {
     "id": "engineer-projeto",
     "tipo": "licao",
     "personagem": "hermit",
     "titulo": {
      "pt": "Pensar como engenheiro",
      "en": "Thinking like an engineer"
     },
     "xp": 20,
     "slides": [
      {
       "texto": {
        "pt": "Chegamos ao último setor. Aqui nada é novo: é hora de juntar tudo. Um bom reparo começa por entender o problema, escrever os resultados esperados (testes), modelar os estados possíveis e tratar as falhas que podem acontecer.",
        "en": "We reached the last sector. Nothing here is new: it is time to put it all together. A good repair starts by understanding the problem, writing the expected results (tests), modeling the possible states and handling the failures that can happen."
       },
       "codigo": "#[derive(Debug, PartialEq)]\nenum Falha {\n    Vazio,\n}\n\nfn retirar(estoque: &mut u32, quantidade: u32) -> Result<u32, Falha> {\n    if *estoque < quantidade {\n        return Err(Falha::Vazio);\n    }\n    *estoque -= quantidade;\n    Ok(*estoque)\n}\n\nfn main() {\n    let mut estoque = 5;\n    assert_eq!(retirar(&mut estoque, 3), Ok(2));\n    assert_eq!(retirar(&mut estoque, 3), Err(Falha::Vazio));\n    println!(\"Testes do estoque passaram.\");\n}",
       "saida": "Testes do estoque passaram."
      },
      {
       "texto": {
        "pt": "Um hábito importante: verificar antes de mudar o estado. Se uma operação pode falhar, confira primeiro e só depois altere. Assim, uma falha não deixa a máquina pela metade.",
        "en": "An important habit: check before changing state. If an operation can fail, check first and only then change things. That way a failure never leaves the machine half done."
       }
      }
     ],
     "pergunta": {
      "texto": {
       "pt": "O que aparece?",
       "en": "What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "entregue, restam 0",
        "en": "entregue, restam 0"
       },
       {
        "pt": "pedido recusado, restam 2",
        "en": "pedido recusado, restam 2",
        "certa": true
       },
       {
        "pt": "O programa trava com número negativo.",
        "en": "The program crashes with a negative number."
       }
      ],
      "explicacao": {
       "pt": "A verificação vem antes da subtração, então o estoque nunca fica negativo e nada muda quando o pedido é recusado.",
       "en": "The check comes before the subtraction, so stock never goes negative and nothing changes when the order is refused."
      },
      "codigo": "fn main() {\n    let mut estoque: u32 = 2;\n    let pedido = 3;\n    if estoque >= pedido {\n        estoque -= pedido;\n        println!(\"entregue, restam {estoque}\");\n    } else {\n        println!(\"pedido recusado, restam {estoque}\");\n    }\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "pedido recusado, restam 2"
      }
     }
    },
    {
     "id": "engineer-revisao",
     "tipo": "reparo",
     "personagem": "rivet",
     "titulo": {
      "pt": "Revisão de código",
      "en": "Code review"
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Revisão final antes de religar o setor. O relatório conta engrenagens e rotores.",
       "en": "Final review before restarting the sector. The report counts gears and rotors."
      },
      {
       "pt": "Hoje não há nenhum rotor no registro, e o relatório inteiro cai por causa disso.",
       "en": "Today there are no rotors in the log, and the whole report goes down because of it."
      }
     ],
     "objetivo": {
      "pt": "relatorio deve contar como 0 a peça que não aparece no registro, sem travar.",
      "en": "relatorio must count a part missing from the log as 0, without crashing."
     },
     "estado": {
      "antes": {
       "pt": "Relatório do setor: cai quando falta uma peça no registro.",
       "en": "Sector report: crashes when a part is missing from the log."
      },
      "depois": {
       "pt": "Relatório do setor: peças ausentes contam como zero.",
       "en": "Sector report: missing parts count as zero."
      }
     },
     "pistas": [
      {
       "pt": "A busca já devolve Option: o problema é como o relatório usa o resultado.",
       "en": "The search already returns Option: the problem is how the report uses the result."
      },
      {
       "pt": "Option tem métodos para dar um valor padrão quando não há nada.",
       "en": "Option has methods that give a default value when there is nothing."
      },
      {
       "pt": "Troque .unwrap() por .unwrap_or(0) nas duas buscas.",
       "en": "Replace .unwrap() with .unwrap_or(0) in both searches."
      }
     ],
     "solucaoComentario": {
      "pt": "unwrap_or deixa explícita a decisão de negócio: peça ausente conta como zero. A revisão trocou uma suposição escondida por uma regra visível.",
      "en": "unwrap_or makes the business decision explicit: a missing part counts as zero. The review replaced a hidden assumption with a visible rule."
     },
     "falhas": {
      "faltante": {
       "pt": "Com o rotor ausente, o relatório devia ser (3, 0).",
       "en": "With the rotor missing, the report should be (3, 0)."
      },
      "completo": {
       "pt": "Com o registro completo, o relatório devia ser (1, 4).",
       "en": "With a complete log, the report should be (1, 4)."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "O que aparece para uma lista vazia?",
       "en": "What appears for an empty list?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "maior: 0",
        "en": "maior: 0"
       },
       {
        "pt": "sem leituras",
        "en": "sem leituras",
        "certa": true
       },
       {
        "pt": "O programa trava.",
        "en": "The program crashes."
       }
      ],
      "explicacao": {
       "pt": "max devolve Option, porque uma lista vazia não tem maior valor. O match trata isso sem travar.",
       "en": "max returns Option, because an empty list has no largest value. The match handles it without crashing."
      },
      "codigo": "fn main() {\n    let leituras: Vec<u32> = Vec::new();\n    let maior = leituras.iter().max();\n    match maior {\n        Some(v) => println!(\"maior: {v}\"),\n        None => println!(\"sem leituras\"),\n    }\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "sem leituras"
      }
     },
     "previsao": {
      "pergunta": {
       "pt": "O que este programa faz?",
       "en": "What does this program do?"
      },
      "opcoes": [
       {
        "pt": "Mostra as duas linhas.",
        "en": "It shows both lines."
       },
       {
        "pt": "Mostra ENG-7: 1 e trava no ROT-9, que não existe.",
        "en": "It shows ENG-7: 1 and crashes on ROT-9, which does not exist.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "unwrap() em None derruba o programa. Numa revisão, todo unwrap merece a pergunta: e se não houver valor?",
       "en": "unwrap() on None brings the program down. In a review, every unwrap deserves the question: what if there is no value?"
      },
      "codigo": "fn buscar(codigos: &[&str], codigo: &str) -> Option<u32> {\n    if codigos.contains(&codigo) { Some(1) } else { None }\n}\n\nfn main() {\n    let codigos = [\"ENG-7\", \"BAT-1\"];\n    println!(\"ENG-7: {}\", buscar(&codigos, \"ENG-7\").unwrap());\n    println!(\"ROT-9: {}\", buscar(&codigos, \"ROT-9\").unwrap());\n}",
      "resultado": {
       "tipo": "panico",
       "texto": "ENG-7: 1\nthread 'main' panicked at src/main.rs:8:53:\ncalled `Option::unwrap()` on a `None` value"
      }
     },
     "codigo": {
      "inicial": "struct Registro {\n    codigo: String,\n    quantidade: u32,\n}\n\nfn buscar(registros: &[Registro], codigo: &str) -> Option<u32> {\n    for r in registros {\n        if r.codigo == codigo {\n            return Some(r.quantidade);\n        }\n    }\n    None\n}\n\nfn relatorio(registros: &[Registro]) -> (u32, u32) {\n    let engrenagens = buscar(registros, \"ENG-7\").unwrap();\n    let rotores = buscar(registros, \"ROT-9\").unwrap();\n    (engrenagens, rotores)\n}\n",
      "oculto": "\nfn main() {\n    let registros = vec![\n        Registro { codigo: String::from(\"ENG-7\"), quantidade: 3 },\n        Registro { codigo: String::from(\"BAT-1\"), quantidade: 9 },\n    ];\n    assert_eq!(relatorio(&registros), (3, 0), \"HERMIT_FALHA:faltante\");\n    let completos = vec![\n        Registro { codigo: String::from(\"ENG-7\"), quantidade: 1 },\n        Registro { codigo: String::from(\"ROT-9\"), quantidade: 4 },\n    ];\n    assert_eq!(relatorio(&completos), (1, 4), \"HERMIT_FALHA:completo\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "struct Registro {\n    codigo: String,\n    quantidade: u32,\n}\n\nfn buscar(registros: &[Registro], codigo: &str) -> Option<u32> {\n    for r in registros {\n        if r.codigo == codigo {\n            return Some(r.quantidade);\n        }\n    }\n    None\n}\n\nfn relatorio(registros: &[Registro]) -> (u32, u32) {\n    // peça que não aparece no registro conta como zero, em vez de derrubar o relatório\n    let engrenagens = buscar(registros, \"ENG-7\").unwrap_or(0);\n    let rotores = buscar(registros, \"ROT-9\").unwrap_or(0);\n    (engrenagens, rotores)\n}\n"
     }
    },
    {
     "id": "engineer-central-1",
     "tipo": "desafio",
     "personagem": "echo",
     "titulo": {
      "pt": "Tipos de alerta",
      "en": "Alert types"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto integrador: central de alertas",
       "en": "Capstone: alert center"
      },
      "parte": 1,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Antes do laboratório final, um projeto que junta quase tudo: enums, match, Result, texto, laços e structs.",
       "en": "Before the final lab, a project that brings almost everything together: enums, match, Result, text, loops and structs."
      },
      {
       "pt": "Parte 1: a central classifica cada alerta por gravidade.",
       "en": "Part 1: the center ranks each alert by severity."
      }
     ],
     "objetivo": {
      "pt": "gravidade deve seguir a tabela dos comentários: 3, 2, 1 para temperatura, 3 para vazamento e 0 para normal.",
      "en": "gravidade must follow the table in the comments: 3, 2, 1 for temperature, 3 for leak and 0 for normal."
     },
     "estado": {
      "antes": {
       "pt": "Central de alertas: classificador vazio (todo!).",
       "en": "Alert center: empty classifier (todo!)."
      },
      "depois": {
       "pt": "Central de alertas: classifica a gravidade.",
       "en": "Alert center: ranks severity."
      }
     },
     "pistas": [
      {
       "pt": "Use match self { ... } com um braço para cada variante.",
       "en": "Use match self { ... } with one arm per variant."
      },
      {
       "pt": "Para separar as temperaturas, use guardas: Alerta::Temperatura(t) if *t > 90 => 3,",
       "en": "To split temperatures, use guards: Alerta::Temperatura(t) if *t > 90 => 3,"
      },
      {
       "pt": "A ordem importa: primeiro > 90, depois >= 70, depois Alerta::Temperatura(_) => 1.",
       "en": "Order matters: first > 90, then >= 70, then Alerta::Temperatura(_) => 1."
      }
     ],
     "solucaoComentario": {
      "pt": "Com guardas, um único match cobre a tabela inteira, e o compilador confere que nenhuma variante ficou de fora.",
      "en": "With guards, a single match covers the whole table, and the compiler checks that no variant was left out."
     },
     "falhas": {
      "quente": {
       "pt": "Temperatura 95 devia ter gravidade 3.",
       "en": "Temperature 95 should have severity 3."
      },
      "limite": {
       "pt": "Temperatura 90 ainda é gravidade 2 (acima de 90 é que vira 3).",
       "en": "Temperature 90 is still severity 2 (only above 90 becomes 3)."
      },
      "morno": {
       "pt": "Temperatura 70 devia ter gravidade 2.",
       "en": "Temperature 70 should have severity 2."
      },
      "frio": {
       "pt": "Temperatura 40 devia ter gravidade 1.",
       "en": "Temperature 40 should have severity 1."
      },
      "vazamento": {
       "pt": "Vazamento é sempre gravidade 3.",
       "en": "A leak is always severity 3."
      },
      "normal": {
       "pt": "Normal é gravidade 0.",
       "en": "Normal is severity 0."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Se alguém criar a variante Alerta::Fumaca e esquecer de tratá-la em gravidade, o que acontece?",
       "en": "If someone adds the variant Alerta::Fumaca and forgets to handle it in gravidade, what happens?"
      },
      "opcoes": [
       {
        "pt": "A gravidade dela vira 0 sozinha.",
        "en": "Its severity becomes 0 on its own."
       },
       {
        "pt": "O programa trava quando aparecer fumaça.",
        "en": "The program crashes when smoke shows up."
       },
       {
        "pt": "O compilador recusa: o match não cobre todos os casos.",
        "en": "The compiler refuses: the match does not cover every case.",
        "certa": true
       }
      ],
      "explicacao": {
       "pt": "É a vantagem do match exaustivo: esquecer um caso vira erro de compilação, antes de chegar à estação.",
       "en": "That is the benefit of an exhaustive match: forgetting a case becomes a compile error, before it reaches the station."
      }
     },
     "codigo": {
      "inicial": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    // Temperatura acima de 90: 3. De 70 a 90: 2. Abaixo de 70: 1.\n    // Vazamento: sempre 3. Normal: 0.\n    fn gravidade(&self) -> u8 {\n        todo!()\n    }\n}\n",
      "oculto": "fn main() {\n    assert_eq!(Alerta::Temperatura(95).gravidade(), 3, \"HERMIT_FALHA:quente\");\n    assert_eq!(Alerta::Temperatura(90).gravidade(), 2, \"HERMIT_FALHA:limite\");\n    assert_eq!(Alerta::Temperatura(70).gravidade(), 2, \"HERMIT_FALHA:morno\");\n    assert_eq!(Alerta::Temperatura(40).gravidade(), 1, \"HERMIT_FALHA:frio\");\n    assert_eq!(Alerta::Vazamento(String::from(\"cano 3\")).gravidade(), 3, \"HERMIT_FALHA:vazamento\");\n    assert_eq!(Alerta::Normal.gravidade(), 0, \"HERMIT_FALHA:normal\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    fn gravidade(&self) -> u8 {\n        match self {\n            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer\n            Alerta::Temperatura(t) if *t >= 70 => 2,\n            Alerta::Temperatura(_) => 1,\n            Alerta::Vazamento(_) => 3,\n            Alerta::Normal => 0,\n        }\n    }\n}\n"
     }
    },
    {
     "id": "engineer-central-2",
     "tipo": "desafio",
     "personagem": "rivet",
     "titulo": {
      "pt": "Ler os sensores",
      "en": "Reading the sensors"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto integrador: central de alertas",
       "en": "Capstone: alert center"
      },
      "parte": 2,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Os sensores não mandam Alerta pronto: mandam texto, e às vezes texto estragado.",
       "en": "The sensors do not send a ready Alerta: they send text, and sometimes broken text."
      },
      {
       "pt": "strip_prefix(\"T:\") devolve Some(resto) se a linha começa com \"T:\", ou None. parse::<i32>() você já conhece.",
       "en": "strip_prefix(\"T:\") returns Some(rest) if the line starts with \"T:\", or None. You already know parse::<i32>()."
      }
     ],
     "objetivo": {
      "pt": "ler deve transformar \"OK\", \"T:95\" e \"V:cano 3\" em alertas e devolver Err(linha) para qualquer outra coisa, sem travar.",
      "en": "ler must turn \"OK\", \"T:95\" and \"V:cano 3\" into alerts and return Err(line) for anything else, without crashing."
     },
     "estado": {
      "antes": {
       "pt": "Receptor dos sensores: texto sem tradução (todo!).",
       "en": "Sensor receiver: text not translated (todo!)."
      },
      "depois": {
       "pt": "Receptor dos sensores: entende as linhas e separa as estragadas.",
       "en": "Sensor receiver: understands the lines and sets aside the broken ones."
      }
     },
     "pistas": [
      {
       "pt": "Comece pelo caso simples: if linha == \"OK\" { return Ok(Alerta::Normal); }",
       "en": "Start with the simple case: if linha == \"OK\" { return Ok(Alerta::Normal); }"
      },
      {
       "pt": "if let Some(resto) = linha.strip_prefix(\"T:\") { ... } e, dentro, um match em resto.parse::<i32>().",
       "en": "if let Some(resto) = linha.strip_prefix(\"T:\") { ... } and, inside, a match on resto.parse::<i32>()."
      },
      {
       "pt": "No fim de tudo, a última linha é Err(String::from(linha)).",
       "en": "At the very end, the last line is Err(String::from(linha))."
      }
     ],
     "solucaoComentario": {
      "pt": "Cada entrada vira Ok ou Err: o resto do programa nunca recebe um alerta inventado nem trava por causa de um sensor ruim.",
      "en": "Each input becomes Ok or Err: the rest of the program never gets a made-up alert nor crashes because of a bad sensor."
     },
     "falhas": {
      "normal": {
       "pt": "\"OK\" devia virar Alerta::Normal.",
       "en": "\"OK\" should become Alerta::Normal."
      },
      "temperatura": {
       "pt": "\"T:95\" devia virar Temperatura(95).",
       "en": "\"T:95\" should become Temperatura(95)."
      },
      "vazamento": {
       "pt": "\"V:cano 3\" devia virar Vazamento(\"cano 3\").",
       "en": "\"V:cano 3\" should become Vazamento(\"cano 3\")."
      },
      "invalido": {
       "pt": "\"T:quente\" não tem número: devia dar Err(\"T:quente\").",
       "en": "\"T:quente\" has no number: it should give Err(\"T:quente\")."
      },
      "desconhecido": {
       "pt": "Uma linha desconhecida devia dar Err com a própria linha.",
       "en": "An unknown line should give Err with the line itself."
      },
      "gravidade": {
       "pt": "A parte 1 (gravidade) parou de funcionar.",
       "en": "Part 1 (gravidade) stopped working."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Por que strip_prefix devolve um Option em vez de um texto?",
       "en": "Why does strip_prefix return an Option instead of text?"
      },
      "opcoes": [
       {
        "pt": "Porque a linha pode não começar com aquele prefixo.",
        "en": "Because the line may not start with that prefix.",
        "certa": true
       },
       {
        "pt": "Porque texto não pode ser devolvido por funções.",
        "en": "Because text cannot be returned by functions."
       },
       {
        "pt": "Para o programa ficar mais lento.",
        "en": "To make the program slower."
       }
      ],
      "explicacao": {
       "pt": "Quando a resposta pode não existir, a biblioteca padrão usa Option. Assim você é obrigado a tratar o caso sem prefixo.",
       "en": "When the answer may not exist, the standard library uses Option. That way you have to handle the no-prefix case."
      }
     },
     "codigo": {
      "inicial": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    fn gravidade(&self) -> u8 {\n        match self {\n            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer\n            Alerta::Temperatura(t) if *t >= 70 => 2,\n            Alerta::Temperatura(_) => 1,\n            Alerta::Vazamento(_) => 3,\n            Alerta::Normal => 0,\n        }\n    }\n}\n\n// Parte 2: os sensores mandam texto. Transforme cada linha num Alerta.\n// \"OK\" vira Normal. \"T:95\" vira Temperatura(95). \"V:cano 3\" vira Vazamento(\"cano 3\").\n// Qualquer outra coisa (inclusive \"T:quente\"): Err(com a linha original).\nfn ler(linha: &str) -> Result<Alerta, String> {\n    todo!()\n}\n",
      "oculto": "fn main() {\n    assert_eq!(ler(\"OK\").map(|a| a.gravidade()), Ok(0), \"HERMIT_FALHA:normal\");\n    assert_eq!(ler(\"T:95\").map(|a| a.gravidade()), Ok(3), \"HERMIT_FALHA:temperatura\");\n    assert!(matches!(ler(\"T:40\"), Ok(Alerta::Temperatura(40))), \"HERMIT_FALHA:temperatura\");\n    assert!(matches!(ler(\"V:cano 3\"), Ok(Alerta::Vazamento(ref s)) if s == \"cano 3\"), \"HERMIT_FALHA:vazamento\");\n    assert_eq!(ler(\"T:quente\").map(|a| a.gravidade()), Err(String::from(\"T:quente\")), \"HERMIT_FALHA:invalido\");\n    assert_eq!(ler(\"X\").map(|a| a.gravidade()), Err(String::from(\"X\")), \"HERMIT_FALHA:desconhecido\");\n    assert_eq!(Alerta::Temperatura(80).gravidade(), 2, \"HERMIT_FALHA:gravidade\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    fn gravidade(&self) -> u8 {\n        match self {\n            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer\n            Alerta::Temperatura(t) if *t >= 70 => 2,\n            Alerta::Temperatura(_) => 1,\n            Alerta::Vazamento(_) => 3,\n            Alerta::Normal => 0,\n        }\n    }\n}\n\n// Parte 2: texto do sensor para Alerta.\nfn ler(linha: &str) -> Result<Alerta, String> {\n    if linha == \"OK\" {\n        return Ok(Alerta::Normal);\n    }\n    if let Some(resto) = linha.strip_prefix(\"T:\") {\n        return match resto.parse::<i32>() {\n            Ok(t) => Ok(Alerta::Temperatura(t)),\n            Err(_) => Err(String::from(linha)), // número ilegível: devolve a linha para alguém olhar\n        };\n    }\n    if let Some(resto) = linha.strip_prefix(\"V:\") {\n        return Ok(Alerta::Vazamento(String::from(resto)));\n    }\n    Err(String::from(linha))\n}\n"
     }
    },
    {
     "id": "engineer-central-3",
     "tipo": "desafio",
     "personagem": "hermit",
     "titulo": {
      "pt": "O painel do turno",
      "en": "The shift panel"
     },
     "projeto": {
      "nome": {
       "pt": "Projeto integrador: central de alertas",
       "en": "Capstone: alert center"
      },
      "parte": 3,
      "de": 3
     },
     "falhaInicial": "execucao",
     "xp": 60,
     "briefing": [
      {
       "pt": "Última parte: o painel recebe todas as linhas do turno e mostra um resumo para a equipe.",
       "en": "Last part: the panel receives every line of the shift and shows a summary for the crew."
      },
      {
       "pt": "Use o que você já construiu: ler para entender cada linha e gravidade para contar os críticos.",
       "en": "Use what you already built: ler to understand each line and gravidade to count the critical ones."
      }
     ],
     "objetivo": {
      "pt": "resumir deve contar os alertas críticos, achar a maior temperatura (ou None) e guardar as linhas ilegíveis, na ordem.",
      "en": "resumir must count critical alerts, find the highest temperature (or None) and keep the unreadable lines, in order."
     },
     "estado": {
      "antes": {
       "pt": "Painel do turno: tela apagada (todo!).",
       "en": "Shift panel: screen off (todo!)."
      },
      "depois": {
       "pt": "Painel do turno: resumo pronto para a equipe.",
       "en": "Shift panel: summary ready for the crew."
      }
     },
     "pistas": [
      {
       "pt": "Comece com let mut r = Resumo { criticos: 0, maior_temp: None, erros: Vec::new() }; e termine com r.",
       "en": "Start with let mut r = Resumo { criticos: 0, maior_temp: None, erros: Vec::new() }; and end with r."
      },
      {
       "pt": "for linha in linhas { match ler(linha) { Ok(alerta) => { ... } Err(e) => r.erros.push(e), } }",
       "en": "for linha in linhas { match ler(linha) { Ok(alerta) => { ... } Err(e) => r.erros.push(e), } }"
      },
      {
       "pt": "No Ok: some 1 em criticos se gravidade() == 3. Para a temperatura: if let Alerta::Temperatura(t) = alerta e compare com r.maior_temp.",
       "en": "In Ok: add 1 to criticos if gravidade() == 3. For temperature: if let Alerta::Temperatura(t) = alerta and compare with r.maior_temp."
      }
     ],
     "solucaoComentario": {
      "pt": "Um sensor estragado vira só uma linha em erros: o painel continua funcionando. Esse é o jeito Rust de lidar com falhas esperadas.",
      "en": "A broken sensor becomes just one line in erros: the panel keeps working. That is the Rust way of handling expected failures."
     },
     "falhas": {
      "criticos": {
       "pt": "O turno de teste tem 2 alertas críticos (vazamento e 95 graus).",
       "en": "The test shift has 2 critical alerts (leak and 95 degrees)."
      },
      "maior": {
       "pt": "A maior temperatura do turno é 95.",
       "en": "The highest temperature of the shift is 95."
      },
      "erros": {
       "pt": "As linhas ilegíveis são \"T:quente\" e \"Z\", nessa ordem.",
       "en": "The unreadable lines are \"T:quente\" and \"Z\", in that order."
      },
      "sem_temp": {
       "pt": "Um turno sem temperatura devia dar maior_temp = None.",
       "en": "A shift with no temperature should give maior_temp = None."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "Se o turno tiver 10 mil linhas em vez de 7, o que precisa mudar em resumir?",
       "en": "If the shift has 10 thousand lines instead of 7, what needs to change in resumir?"
      },
      "opcoes": [
       {
        "pt": "Nada: o laço funciona para uma fatia de qualquer tamanho.",
        "en": "Nothing: the loop works for a slice of any size.",
        "certa": true
       },
       {
        "pt": "É preciso trocar &[&str] por um array de tamanho fixo.",
        "en": "You must replace &[&str] with a fixed-size array."
       },
       {
        "pt": "É preciso uma thread por linha.",
        "en": "You need one thread per line."
       }
      ],
      "explicacao": {
       "pt": "&[&str] é uma fatia: ela empresta qualquer quantidade de linhas, e o for passa por todas.",
       "en": "&[&str] is a slice: it lends any number of lines, and the for goes through all of them."
      }
     },
     "codigo": {
      "inicial": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    fn gravidade(&self) -> u8 {\n        match self {\n            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer\n            Alerta::Temperatura(t) if *t >= 70 => 2,\n            Alerta::Temperatura(_) => 1,\n            Alerta::Vazamento(_) => 3,\n            Alerta::Normal => 0,\n        }\n    }\n}\n\n// Parte 2: texto do sensor para Alerta.\nfn ler(linha: &str) -> Result<Alerta, String> {\n    if linha == \"OK\" {\n        return Ok(Alerta::Normal);\n    }\n    if let Some(resto) = linha.strip_prefix(\"T:\") {\n        return match resto.parse::<i32>() {\n            Ok(t) => Ok(Alerta::Temperatura(t)),\n            Err(_) => Err(String::from(linha)), // número ilegível: devolve a linha para alguém olhar\n        };\n    }\n    if let Some(resto) = linha.strip_prefix(\"V:\") {\n        return Ok(Alerta::Vazamento(String::from(resto)));\n    }\n    Err(String::from(linha))\n}\n\n// Parte 3: o painel recebe todas as linhas do turno e monta um resumo.\nstruct Resumo {\n    criticos: u32,          // quantos alertas de gravidade 3\n    maior_temp: Option<i32>, // a maior temperatura lida, ou None se não houve nenhuma\n    erros: Vec<String>,     // as linhas que não deu para ler, na ordem em que chegaram\n}\n\nfn resumir(linhas: &[&str]) -> Resumo {\n    todo!()\n}\n",
      "oculto": "fn main() {\n    let turno = [\"T:72\", \"OK\", \"V:cano 3\", \"T:95\", \"T:quente\", \"T:40\", \"Z\"];\n    let r = resumir(&turno);\n    assert_eq!(r.criticos, 2, \"HERMIT_FALHA:criticos\");\n    assert_eq!(r.maior_temp, Some(95), \"HERMIT_FALHA:maior\");\n    assert_eq!(r.erros, vec![String::from(\"T:quente\"), String::from(\"Z\")], \"HERMIT_FALHA:erros\");\n    let frio = resumir(&[\"T:-5\", \"T:-12\"]);\n    assert_eq!(frio.maior_temp, Some(-5), \"HERMIT_FALHA:maior\");\n    let calmo = resumir(&[\"OK\", \"OK\"]);\n    assert_eq!(calmo.maior_temp, None, \"HERMIT_FALHA:sem_temp\");\n    assert_eq!(calmo.criticos, 0, \"HERMIT_FALHA:criticos\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "// Projeto integrador: a central de alertas da Nacre.\n\nenum Alerta {\n    Temperatura(i32),\n    Vazamento(String),\n    Normal,\n}\n\nimpl Alerta {\n    // Parte 1: gravidade de 0 a 3.\n    fn gravidade(&self) -> u8 {\n        match self {\n            Alerta::Temperatura(t) if *t > 90 => 3, // guarda: só combina se a condição valer\n            Alerta::Temperatura(t) if *t >= 70 => 2,\n            Alerta::Temperatura(_) => 1,\n            Alerta::Vazamento(_) => 3,\n            Alerta::Normal => 0,\n        }\n    }\n}\n\n// Parte 2: texto do sensor para Alerta.\nfn ler(linha: &str) -> Result<Alerta, String> {\n    if linha == \"OK\" {\n        return Ok(Alerta::Normal);\n    }\n    if let Some(resto) = linha.strip_prefix(\"T:\") {\n        return match resto.parse::<i32>() {\n            Ok(t) => Ok(Alerta::Temperatura(t)),\n            Err(_) => Err(String::from(linha)), // número ilegível: devolve a linha para alguém olhar\n        };\n    }\n    if let Some(resto) = linha.strip_prefix(\"V:\") {\n        return Ok(Alerta::Vazamento(String::from(resto)));\n    }\n    Err(String::from(linha))\n}\n\n// Parte 3: resumo do turno.\nstruct Resumo {\n    criticos: u32,\n    maior_temp: Option<i32>,\n    erros: Vec<String>,\n}\n\nfn resumir(linhas: &[&str]) -> Resumo {\n    let mut r = Resumo { criticos: 0, maior_temp: None, erros: Vec::new() };\n    for linha in linhas {\n        match ler(linha) {\n            Ok(alerta) => {\n                if alerta.gravidade() == 3 {\n                    r.criticos += 1;\n                }\n                if let Alerta::Temperatura(t) = alerta {\n                    r.maior_temp = Some(match r.maior_temp {\n                        Some(m) if m > t => m,\n                        _ => t,\n                    });\n                }\n            }\n            Err(linha_ruim) => r.erros.push(linha_ruim), // registra e segue: um sensor ruim não para o painel\n        }\n    }\n    r\n}\n"
     }
    },
    {
     "id": "engineer-final",
     "tipo": "desafio",
     "personagem": "hermit",
     "titulo": {
      "pt": "Projeto final: laboratório de energia",
      "en": "Final project: energy lab"
     },
     "falhaInicial": "execucao",
     "xp": 120,
     "briefing": [
      {
       "pt": "É o último reparo. A bateria central precisa de duas operações confiáveis: carregar e usar.",
       "en": "It is the last repair. The central battery needs two reliable operations: charge and use."
      },
      {
       "pt": "Cada uma pode falhar, e uma falha nunca pode deixar a bateria num estado errado. Os comentários /// no código dizem as regras. Com isso, Nacre volta a funcionar.",
       "en": "Each one can fail, and a failure must never leave the battery in a wrong state. The /// comments in the code state the rules. With this, Nacre comes back to life."
      }
     ],
     "objetivo": {
      "pt": "Implemente carregar e usar seguindo os comentários. Todos os testes do turno precisam passar.",
      "en": "Implement carregar and usar following the comments. All the shift tests must pass."
     },
     "estado": {
      "antes": {
       "pt": "Bateria central: rotinas vazias (todo!). Estação em espera.",
       "en": "Central battery: empty routines (todo!). Station on standby."
      },
      "depois": {
       "pt": "Bateria central: carga e uso confiáveis. A estação Nacre está restaurada!",
       "en": "Central battery: reliable charging and use. Nacre station is restored!"
      }
     },
     "pistas": [
      {
       "pt": "Comece por carregar: confira se carga + quantidade passa da capacidade.",
       "en": "Start with carregar: check whether carga + quantidade exceeds the capacity."
      },
      {
       "pt": "Verifique antes de mudar: se for falhar, devolva Err sem tocar em self.carga. Senão, altere e devolva Ok(()).",
       "en": "Check before changing: if it will fail, return Err without touching self.carga. Otherwise, change it and return Ok(())."
      },
      {
       "pt": "usar segue a mesma ideia: se self.carga < quantidade, Err(Falha::SemEnergia); senão subtraia e devolva Ok(self.carga).",
       "en": "usar follows the same idea: if self.carga < quantidade, Err(Falha::SemEnergia); otherwise subtract and return Ok(self.carga)."
      }
     ],
     "solucaoComentario": {
      "pt": "Structs, &mut self, enums, Result e ? trabalhando juntos. O teste \"parcial\" mostra que o ? interrompe o turno no ponto da falha, com o que já tinha acontecido antes mantido.",
      "en": "Structs, &mut self, enums, Result and ? working together. The \"partial\" test shows that ? stops the shift at the point of failure, keeping what had already happened before."
     },
     "falhas": {
      "turno": {
       "pt": "Um turno normal (40 de carga) devia terminar com 20.",
       "en": "A normal shift (charge 40) should end with 20."
      },
      "sobrecarga": {
       "pt": "Carregar além da capacidade devia dar Sobrecarga.",
       "en": "Charging beyond capacity should give Sobrecarga."
      },
      "intacta": {
       "pt": "Depois de uma Sobrecarga, a carga não pode ter mudado.",
       "en": "After a Sobrecarga, the charge must not have changed."
      },
      "semenergia": {
       "pt": "Usar mais do que há devia dar SemEnergia.",
       "en": "Using more than available should give SemEnergia."
      },
      "parcial": {
       "pt": "No turno com pouca carga, o carregamento acontece e só o uso falha: a carga devia ficar em 40.",
       "en": "In the low-charge shift, charging happens and only the use fails: the charge should end at 40."
      },
      "propagar": {
       "pt": "Se carregar falhar no turno, o turno devia devolver Sobrecarga (use o ?).",
       "en": "If charging fails during the shift, the shift should return Sobrecarga (use ?)."
      }
     },
     "transferencia": {
      "pergunta": {
       "pt": "checked_sub(30) com carga 10. O que aparece?",
       "en": "checked_sub(30) with charge 10. What appears?"
      },
      "esperado": "saida",
      "opcoes": [
       {
        "pt": "-20",
        "en": "-20"
       },
       {
        "pt": "None",
        "en": "None",
        "certa": true
       },
       {
        "pt": "O programa trava.",
        "en": "The program crashes."
       }
      ],
      "explicacao": {
       "pt": "u32 não tem negativos. checked_sub devolve None quando a conta não cabe: a mesma ideia de verificar antes de mudar.",
       "en": "u32 has no negatives. checked_sub returns None when the result does not fit: the same idea of checking before changing."
      },
      "codigo": "fn main() {\n    let carga: u32 = 10;\n    let resto = carga.checked_sub(30);\n    println!(\"{:?}\", resto);\n}",
      "resultado": {
       "tipo": "saida",
       "texto": "None"
      }
     },
     "codigo": {
      "inicial": "#[derive(Debug, PartialEq)]\nenum Falha {\n    SemEnergia,\n    Sobrecarga,\n}\n\nstruct Bateria {\n    carga: u32,\n    capacidade: u32,\n}\n\nimpl Bateria {\n    /// Soma `quantidade` à carga.\n    /// Se passar da capacidade, devolve Err(Falha::Sobrecarga) e não muda nada.\n    fn carregar(&mut self, quantidade: u32) -> Result<(), Falha> {\n        todo!()\n    }\n\n    /// Tira `quantidade` da carga e devolve quanto sobrou.\n    /// Se não houver carga suficiente, devolve Err(Falha::SemEnergia) e não muda nada.\n    fn usar(&mut self, quantidade: u32) -> Result<u32, Falha> {\n        todo!()\n    }\n}\n\n/// Um turno da estação: carrega 30 e depois usa 50.\nfn turno(bateria: &mut Bateria) -> Result<u32, Falha> {\n    bateria.carregar(30)?;\n    bateria.usar(50)\n}\n",
      "oculto": "\nfn main() {\n    let mut b = Bateria { carga: 40, capacidade: 100 };\n    assert_eq!(turno(&mut b), Ok(20), \"HERMIT_FALHA:turno\");\n    let mut cheia = Bateria { carga: 90, capacidade: 100 };\n    assert_eq!(cheia.carregar(30), Err(Falha::Sobrecarga), \"HERMIT_FALHA:sobrecarga\");\n    assert_eq!(cheia.carga, 90, \"HERMIT_FALHA:intacta\");\n    let mut fraca = Bateria { carga: 10, capacidade: 100 };\n    assert_eq!(turno(&mut fraca), Err(Falha::SemEnergia), \"HERMIT_FALHA:semenergia\");\n    assert_eq!(fraca.carga, 40, \"HERMIT_FALHA:parcial\");\n    let mut lotada = Bateria { carga: 80, capacidade: 100 };\n    assert_eq!(turno(&mut lotada), Err(Falha::Sobrecarga), \"HERMIT_FALHA:propagar\");\n    println!(\"__TOKEN__\");\n}\n",
      "solucao": "#[derive(Debug, PartialEq)]\nenum Falha {\n    SemEnergia,\n    Sobrecarga,\n}\n\nstruct Bateria {\n    carga: u32,\n    capacidade: u32,\n}\n\nimpl Bateria {\n    /// Soma `quantidade` à carga.\n    /// Se passar da capacidade, devolve Err(Falha::Sobrecarga) e não muda nada.\n    fn carregar(&mut self, quantidade: u32) -> Result<(), Falha> {\n        if self.carga + quantidade > self.capacidade {\n            return Err(Falha::Sobrecarga); // verifica antes de mudar o estado\n        }\n        self.carga += quantidade;\n        Ok(())\n    }\n\n    /// Tira `quantidade` da carga e devolve quanto sobrou.\n    /// Se não houver carga suficiente, devolve Err(Falha::SemEnergia) e não muda nada.\n    fn usar(&mut self, quantidade: u32) -> Result<u32, Falha> {\n        if self.carga < quantidade {\n            return Err(Falha::SemEnergia);\n        }\n        self.carga -= quantidade;\n        Ok(self.carga)\n    }\n}\n\n/// Um turno da estação: carrega 30 e depois usa 50.\nfn turno(bateria: &mut Bateria) -> Result<u32, Falha> {\n    bateria.carregar(30)?;\n    bateria.usar(50)\n}\n"
     }
    }
   ]
  }
 ]
};
