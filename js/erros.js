// "O que o compilador quis dizer": explicações curtas, em PT e EN, para os erros do rustc
// e os pânicos que mais aparecem no curso. O diagnóstico original continua na tela;
// isto é uma tradução comentada, não um substituto (GDD, seção 05).
window.HERMIT_ERROS = {
  codigos: {
    E0382: {
      pt: ['Valor usado depois de ser movido', 'O valor mudou de dono numa linha anterior (foi passado para uma função ou atribuído a outra variável). A variável antiga ficou vazia e não pode mais ser usada.', 'Empreste com & em vez de mover, use .clone() se precisar de uma cópia, ou use o novo dono.'],
      en: ['Value used after being moved', 'The value changed owner on an earlier line (passed to a function or assigned to another variable). The old variable is now empty and cannot be used.', 'Borrow with & instead of moving, call .clone() if you need a copy, or use the new owner.']
    },
    E0499: {
      pt: ['Dois empréstimos mutáveis ao mesmo tempo', 'O Rust só deixa existir uma referência &mut para o mesmo valor por vez, para ninguém mudar o valor enquanto outro também muda.', 'Termine de usar o primeiro &mut antes de criar o segundo, ou faça as mudanças em sequência.'],
      en: ['Two mutable borrows at once', 'Rust allows only one &mut reference to the same value at a time, so nobody changes it while someone else does.', 'Finish using the first &mut before creating the second, or make the changes one after the other.']
    },
    E0502: {
      pt: ['Empréstimo de leitura e de escrita ao mesmo tempo', 'Existe uma referência & (leitura) ainda em uso, e o código tenta mudar o valor (&mut). Quem está lendo veria o valor mudar de repente.', 'Use a referência de leitura até o fim antes de modificar, ou copie o dado que precisa antes da mudança.'],
      en: ['Shared and mutable borrow at once', 'A & (read) reference is still in use and the code tries to change the value (&mut). The reader would see it change underneath.', 'Finish using the read reference before modifying, or copy the data you need before the change.']
    },
    E0505: {
      pt: ['Valor movido enquanto estava emprestado', 'Alguém ainda segura uma referência ao valor, e o código tenta entregar o valor para outro dono.', 'Termine de usar a referência antes de mover, ou mova uma cópia (.clone()).'],
      en: ['Value moved while borrowed', 'Someone still holds a reference to the value and the code tries to hand it to a new owner.', 'Finish using the reference before moving, or move a copy (.clone()).']
    },
    E0506: {
      pt: ['Atribuição a um valor emprestado', 'O valor recebe um novo conteúdo enquanto uma referência a ele ainda está em uso.', 'Use a referência antes da atribuição, ou atribua depois que ela não for mais usada.'],
      en: ['Assignment to a borrowed value', 'The value gets new content while a reference to it is still in use.', 'Use the reference before the assignment, or assign after it is no longer used.']
    },
    E0507: {
      pt: ['Tentativa de mover para fora de uma referência', 'Você só tem uma referência emprestada e tentou tirar o valor de dentro dela. Quem empresta não perde o que é seu.', 'Use .clone() para levar uma cópia, ou trabalhe com a referência (&) em vez do valor.'],
      en: ['Cannot move out of a reference', 'You only have a borrowed reference and tried to take the value out of it. A lender does not lose what is theirs.', 'Use .clone() to take a copy, or work with the reference (&) instead of the value.']
    },
    E0384: {
      pt: ['Variável imutável recebendo outro valor', 'No Rust, variáveis não mudam por padrão. Esta foi criada sem mut e o código tenta dar um novo valor a ela.', 'Escreva let mut na criação da variável. O próprio compilador mostra onde, na linha help.'],
      en: ['Immutable variable assigned twice', 'In Rust, variables do not change by default. This one was created without mut and the code tries to give it a new value.', 'Write let mut where the variable is created. The compiler shows where, in the help line.']
    },
    E0596: {
      pt: ['Empréstimo mutável de algo imutável', 'O código pede &mut (ou chama um método que muda o valor), mas a variável não foi criada com mut.', 'Crie a variável com let mut, ou receba &mut no parâmetro da função.'],
      en: ['Mutable borrow of something immutable', 'The code asks for &mut (or calls a method that changes the value), but the variable was not created with mut.', 'Create the variable with let mut, or take &mut in the function parameter.']
    },
    E0308: {
      pt: ['Tipo diferente do esperado', 'Num lugar que espera um tipo (por exemplo u32), apareceu outro (por exemplo f64 ou &str). O Rust não converte sozinho.', 'Veja as linhas expected e found: elas dizem o tipo pedido e o que chegou. Mude o tipo declarado ou converta o valor.'],
      en: ['Mismatched types', 'Where one type is expected (for example u32), another showed up (for example f64 or &str). Rust does not convert on its own.', 'Read the expected and found lines: they show the type asked for and what arrived. Change the declared type or convert the value.']
    },
    E0277: {
      pt: ['O tipo não sabe fazer o que foi pedido', 'O código usa um recurso (somar, imprimir com {}, comparar, enviar entre threads) que o tipo não implementa. No Rust, isso é dito por traits.', 'A mensagem cita a trait que falta (Display, Add, Send...). Implemente a trait, use {:?} para Debug, ou troque o tipo.'],
      en: ['The type cannot do what was asked', 'The code uses a feature (adding, printing with {}, comparing, sending across threads) the type does not implement. In Rust this is described by traits.', 'The message names the missing trait (Display, Add, Send...). Implement it, use {:?} for Debug, or change the type.']
    },
    E0369: {
      pt: ['Operador não definido para este tipo', 'O código usa +, -, == ou outro operador num tipo que não sabe fazer essa operação.', 'Implemente a trait do operador (por exemplo PartialEq para ==) ou derive com #[derive(PartialEq)].'],
      en: ['Operator not defined for this type', 'The code uses +, -, == or another operator on a type that cannot do it.', 'Implement the operator trait (for example PartialEq for ==) or derive it with #[derive(PartialEq)].']
    },
    E0106: {
      pt: ['Falta dizer quanto tempo a referência vale', 'A função devolve uma referência, e o compilador não sabe de qual parâmetro ela vem. Sem isso, não dá para garantir que ela continua válida.', 'Adicione um tempo de vida, como <\'a>, ligando o retorno ao parâmetro de onde ele vem.'],
      en: ['Missing lifetime', 'The function returns a reference and the compiler cannot tell which parameter it comes from, so it cannot prove it stays valid.', 'Add a lifetime such as <\'a> tying the return value to the parameter it comes from.']
    },
    E0597: {
      pt: ['O valor não vive o suficiente', 'Uma referência aponta para um valor que é destruído no fim de um bloco { }, mas a referência é usada depois disso.', 'Crie o valor num escopo mais externo, ou devolva o valor (dono) em vez de uma referência.'],
      en: ['Value does not live long enough', 'A reference points to a value that is destroyed at the end of a { } block, but the reference is used after that.', 'Create the value in an outer scope, or return the owned value instead of a reference.']
    },
    E0515: {
      pt: ['Referência para um valor local devolvida', 'A função devolve uma referência a algo criado dentro dela. Quando a função termina, esse valor some.', 'Devolva o próprio valor (por exemplo String em vez de &str).'],
      en: ['Returning a reference to a local value', 'The function returns a reference to something created inside it. When the function ends, that value is gone.', 'Return the value itself (for example String instead of &str).']
    },
    E0716: {
      pt: ['Valor temporário destruído enquanto emprestado', 'Um valor criado só para aquela linha some no fim dela, mas uma referência a ele continua em uso.', 'Guarde o valor numa variável com let antes de pegar a referência.'],
      en: ['Temporary value dropped while borrowed', 'A value created just for that line is gone at its end, but a reference to it is still in use.', 'Store the value in a variable with let before taking the reference.']
    },
    E0373: {
      pt: ['A thread pode viver mais que a variável', 'A closure da thread usa uma variável emprestada, mas a thread pode continuar rodando depois que a função terminar.', 'Escreva move antes da closure: thread::spawn(move || ...). Assim a thread leva o valor.'],
      en: ['Thread may outlive the variable', 'The thread closure borrows a variable, but the thread may keep running after the function ends.', 'Write move before the closure: thread::spawn(move || ...). The thread then takes the value.']
    },
    E0004: {
      pt: ['match não cobre todos os casos', 'O match precisa tratar todas as variantes possíveis, e alguma ficou de fora.', 'Acrescente o braço que falta (a mensagem diz qual) ou um _ => ... para o resto.'],
      en: ['match is not exhaustive', 'A match must handle every possible variant, and one is missing.', 'Add the missing arm (the message says which) or a _ => ... for the rest.']
    },
    E0425: {
      pt: ['Nome não encontrado', 'O código usa uma variável ou função que não existe neste ponto. Pode ser erro de digitação ou algo criado em outro escopo.', 'Confira a grafia e se o nome foi criado antes, dentro do mesmo bloco { }.'],
      en: ['Name not found', 'The code uses a variable or function that does not exist here. It may be a typo or something created in another scope.', 'Check the spelling and that the name was created earlier, inside the same { } block.']
    },
    E0412: {
      pt: ['Tipo não encontrado', 'O nome de tipo usado não existe ou não foi importado.', 'Confira a grafia (maiúsculas contam) ou importe com use.'],
      en: ['Type not found', 'The type name used does not exist or was not imported.', 'Check the spelling (case matters) or import it with use.']
    },
    E0433: {
      pt: ['Caminho não encontrado', 'O código usa um módulo ou tipo por um caminho (algo::outro) que o compilador não achou.', 'Confira o nome do módulo e importe com use, por exemplo use std::collections::HashMap.'],
      en: ['Path not found', 'The code uses a module or type through a path (a::b) the compiler could not find.', 'Check the module name and import it with use, for example use std::collections::HashMap.']
    },
    E0432: {
      pt: ['Importação não resolvida', 'A linha use aponta para algo que não existe nesse caminho.', 'Confira o caminho do use e se o item existe e é pub.'],
      en: ['Unresolved import', 'The use line points to something that does not exist at that path.', 'Check the use path and that the item exists and is pub.']
    },
    E0603: {
      pt: ['Item privado', 'A função ou o tipo existe, mas é privado do seu módulo. Por padrão, tudo no Rust é privado.', 'Marque o item com pub dentro do módulo.'],
      en: ['Private item', 'The function or type exists, but it is private to its module. Everything in Rust is private by default.', 'Mark the item with pub inside the module.']
    },
    E0616: {
      pt: ['Campo privado', 'O campo da struct é privado do módulo onde ela foi definida.', 'Marque o campo com pub ou ofereça um método que devolva o valor.'],
      en: ['Private field', 'The struct field is private to the module where it was defined.', 'Mark the field pub or offer a method that returns the value.']
    },
    E0204: {
      pt: ['Este tipo não pode ser Copy', 'Copy só vale para tipos cujos campos também são Copy. Um campo como String impede isso.', 'Use Clone em vez de Copy, ou troque o campo por um tipo simples.'],
      en: ['This type cannot be Copy', 'Copy only works when every field is also Copy. A field like String prevents it.', 'Use Clone instead of Copy, or change the field to a simple type.']
    },
    E0061: {
      pt: ['Número errado de argumentos', 'A função foi chamada com mais ou menos valores do que pede.', 'Compare a chamada com a assinatura fn da função.'],
      en: ['Wrong number of arguments', 'The function was called with more or fewer values than it takes.', 'Compare the call with the function\'s fn signature.']
    },
    E0599: {
      pt: ['Método não encontrado', 'O tipo não tem esse método, ou ele existe numa trait que não está em uso.', 'Confira a grafia, o tipo do valor e se precisa de use para a trait.'],
      en: ['Method not found', 'The type has no such method, or it lives in a trait that is not in scope.', 'Check the spelling, the value\'s type and whether you need use for the trait.']
    },
    E0423: {
      pt: ['Nome usado do jeito errado', 'Um nome de struct ou tipo foi usado como se fosse um valor.', 'Para criar uma struct, use Nome { campo: valor }.'],
      en: ['Name used the wrong way', 'A struct or type name was used as if it were a value.', 'To create a struct, use Name { field: value }.']
    },
    E0614: {
      pt: ['Desreferência de algo que não é referência', 'O * só funciona em referências e ponteiros.', 'Tire o * ou confira se a variável é mesmo uma referência.'],
      en: ['Dereferencing a non-reference', '* only works on references and pointers.', 'Remove the * or check the variable really is a reference.']
    }
  },
  // Erros sem código (sintaxe) e pânicos, reconhecidos pelo texto.
  padroes: [
    { re: /expected `;`/, pt: ['Faltou um ponto e vírgula', 'A instrução não foi fechada com ;.', 'Coloque ; no fim da linha que o compilador aponta.'], en: ['Missing semicolon', 'The statement was not closed with ;.', 'Add ; at the end of the line the compiler points to.'] },
    { re: /unclosed delimiter|this file contains an unclosed delimiter/, pt: ['Chave, parêntese ou colchete sem fechar', 'Algum {, ( ou [ foi aberto e não foi fechado.', 'Conte os pares. O compilador marca onde o bloco começou.'], en: ['Unclosed brace, parenthesis or bracket', 'Some {, ( or [ was opened and never closed.', 'Count the pairs. The compiler marks where the block started.'] },
    { re: /mismatched closing delimiter|unexpected closing delimiter/, pt: ['Fechamento trocado', 'Um } ou ) aparece onde o compilador esperava outro fechamento.', 'Confira se cada { fecha com } e cada ( com ).'], en: ['Mismatched closing delimiter', 'A } or ) shows up where another closer was expected.', 'Check that each { closes with } and each ( with ).'] },
    { re: /expected one of|expected expression|expected identifier/, pt: ['O compilador não entendeu esta parte', 'Algo está fora do lugar: uma palavra a mais, um sinal faltando ou uma ordem diferente da esperada.', 'Olhe a linha apontada e a anterior. Muitas vezes falta ; , ) ou }.'], en: ['The compiler could not parse this part', 'Something is out of place: an extra word, a missing sign or an unexpected order.', 'Look at the marked line and the one before. Often a ; , ) or } is missing.'] },
    { re: /attempt to (subtract|add|multiply) with overflow/, pt: ['Conta passou do limite do tipo', 'O resultado não cabe no tipo do número (por exemplo, um u32 não pode ficar negativo).', 'Use um tipo maior ou com sinal (i32, i64), ou confira a conta.'], en: ['Arithmetic overflow', 'The result does not fit the number type (for example, a u32 cannot go negative).', 'Use a larger or signed type (i32, i64), or check the math.'] },
    { re: /attempt to divide by zero/, pt: ['Divisão por zero', 'O programa tentou dividir por 0 e parou.', 'Verifique o divisor antes, por exemplo com if divisor == 0.'], en: ['Division by zero', 'The program tried to divide by 0 and stopped.', 'Check the divisor first, for example with if divisor == 0.'] },
    { re: /index out of bounds/, pt: ['Posição fora da lista', 'O código pediu uma posição que não existe. As posições começam em 0 e vão até tamanho - 1.', 'Use .get(i), que devolve Option, ou confira o limite do laço.'], en: ['Index out of bounds', 'The code asked for a position that does not exist. Positions start at 0 and go to length - 1.', 'Use .get(i), which returns an Option, or check the loop limit.'] },
    { re: /called `Option::unwrap\(\)` on a `None` value/, pt: ['unwrap em um None', 'O valor era None (vazio) e o unwrap exige que exista algo.', 'Trate os dois casos com match ou if let, ou use unwrap_or com um valor padrão.'], en: ['unwrap on a None', 'The value was None (empty) and unwrap requires something to be there.', 'Handle both cases with match or if let, or use unwrap_or with a default.'] },
    { re: /called `Result::unwrap\(\)` on an `Err` value/, pt: ['unwrap em um erro', 'O Result era Err e o unwrap parou o programa.', 'Trate o erro com match, ou propague com ? numa função que devolve Result.'], en: ['unwrap on an error', 'The Result was Err and unwrap stopped the program.', 'Handle the error with match, or propagate it with ? in a function that returns Result.'] }
  ]
};

// Devolve até 3 explicações para um diagnóstico ou pânico, na ordem em que aparecem.
window.HERMIT_ERROS.explicar = function (texto, idioma) {
  const E = window.HERMIT_ERROS;
  const lang = idioma === 'en' ? 'en' : 'pt';
  const achados = [];
  const vistos = new Set();
  (String(texto).match(/error\[E\d{4}\]/g) || []).forEach((m) => {
    const c = m.slice(6, 11);
    if (vistos.has(c)) return;
    vistos.add(c);
    if (E.codigos[c]) achados.push({ codigo: c, t: E.codigos[c][lang] });
  });
  E.padroes.forEach((p) => {
    if (p.re.test(texto) && !achados.some((a) => a.t[0] === p[lang][0])) achados.push({ codigo: '', t: p[lang] });
  });
  return achados.slice(0, 3);
};
