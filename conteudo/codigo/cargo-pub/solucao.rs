mod oficina {
    pub mod energia {
        pub fn nivel() -> u32 { // pub: visível fora do módulo
            80
        }
    }
}

fn painel() -> u32 {
    oficina::energia::nivel()
}
