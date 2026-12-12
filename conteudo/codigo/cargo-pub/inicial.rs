mod oficina {
    pub mod energia {
        fn nivel() -> u32 {
            80
        }
    }
}

fn painel() -> u32 {
    oficina::energia::nivel()
}
