use std::sync::mpsc;
use std::thread;

fn somar_em_paralelo(partes: Vec<Vec<u32>>) -> u32 {
    // Uma thread para cada parte: cada uma soma a sua parte
    // e manda o resultado pelo canal. No fim, some tudo o que chegou.
    0
}
