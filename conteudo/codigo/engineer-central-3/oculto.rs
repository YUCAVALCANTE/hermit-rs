fn main() {
    let turno = ["T:72", "OK", "V:cano 3", "T:95", "T:quente", "T:40", "Z"];
    let r = resumir(&turno);
    assert_eq!(r.criticos, 2, "HERMIT_FALHA:criticos");
    assert_eq!(r.maior_temp, Some(95), "HERMIT_FALHA:maior");
    assert_eq!(r.erros, vec![String::from("T:quente"), String::from("Z")], "HERMIT_FALHA:erros");
    let frio = resumir(&["T:-5", "T:-12"]);
    assert_eq!(frio.maior_temp, Some(-5), "HERMIT_FALHA:maior");
    let calmo = resumir(&["OK", "OK"]);
    assert_eq!(calmo.maior_temp, None, "HERMIT_FALHA:sem_temp");
    assert_eq!(calmo.criticos, 0, "HERMIT_FALHA:criticos");
    println!("__TOKEN__");
}
