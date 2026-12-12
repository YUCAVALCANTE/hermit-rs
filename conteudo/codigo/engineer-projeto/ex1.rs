#[derive(Debug, PartialEq)]
enum Falha {
    Vazio,
}

fn retirar(estoque: &mut u32, quantidade: u32) -> Result<u32, Falha> {
    if *estoque < quantidade {
        return Err(Falha::Vazio);
    }
    *estoque -= quantidade;
    Ok(*estoque)
}

fn main() {
    let mut estoque = 5;
    assert_eq!(retirar(&mut estoque, 3), Ok(2));
    assert_eq!(retirar(&mut estoque, 3), Err(Falha::Vazio));
    println!("Testes do estoque passaram.");
}
