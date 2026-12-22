mod estoque {
    use std::collections::HashMap;

    pub fn contar(itens: &[&str]) -> HashMap<String, u32> {
        let mut contagem = HashMap::new();
        for item in itens {
            *contagem.entry(item.to_string()).or_insert(0) += 1; // começa em 0 na primeira vez
        }
        contagem
    }
}
