
fn main() {
    let mut b = Bateria { carga: 40, capacidade: 100 };
    assert_eq!(turno(&mut b), Ok(20), "HERMIT_FALHA:turno");
    let mut cheia = Bateria { carga: 90, capacidade: 100 };
    assert_eq!(cheia.carregar(30), Err(Falha::Sobrecarga), "HERMIT_FALHA:sobrecarga");
    assert_eq!(cheia.carga, 90, "HERMIT_FALHA:intacta");
    let mut fraca = Bateria { carga: 10, capacidade: 100 };
    assert_eq!(turno(&mut fraca), Err(Falha::SemEnergia), "HERMIT_FALHA:semenergia");
    assert_eq!(fraca.carga, 40, "HERMIT_FALHA:parcial");
    let mut lotada = Bateria { carga: 80, capacidade: 100 };
    assert_eq!(turno(&mut lotada), Err(Falha::Sobrecarga), "HERMIT_FALHA:propagar");
    println!("__TOKEN__");
}
