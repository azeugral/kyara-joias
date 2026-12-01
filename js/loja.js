/* Catálogo Kyara (códigos e nomes reais do catálogo dela; fotos ilustrativas; PREÇOS ILUSTRATIVOS, CONFIRMAR). */
window.KYARA = {
  whats: '5544988591115', // CONFIRMAR: número com DDI, só dígitos (ex.: 5511999999999). Vazio = abre o WhatsApp para escolher o contato.
  cats: [
    { id: 'brincos', nome: 'Brincos', capa: 'ponto-luz' },
    { id: 'aneis', nome: 'Anéis', capa: 'solitario' },
    { id: 'colares', nome: 'Colares', capa: 'colar-veneziana' },
    { id: 'pulseiras', nome: 'Pulseiras', capa: 'pulseira-losango' },
    { id: 'porta-joias', nome: 'Porta-joias', capa: 'maleta' }
  ],
  produtos: [
    { id: 'solitario', cat: 'aneis', nome: 'Anel solitário Virgínia', desc: 'Regulável, zircônia 12 mm Cristal em garras altas.', v: [{ n: '12 mm', cod: 'Cy8250', p: 139 }], dest: 1 },
    { id: 'gancho-oval', cat: 'brincos', nome: 'Brinco Virgínia com gancho', desc: 'Zircônia oval 7x9 mm Cristal no gancho.', v: [{ n: '7x9 mm', cod: 'Cy8251', p: 99 }], dest: 2 },
    { id: 'colar-veneziana', cat: 'colares', nome: 'Colar veneziana com pingente redondo', desc: 'Corrente veneziana 45 cm, pingente 10 mm cravejado de micro zircônias Cristal.', v: [{ n: '45 cm', cod: 'Cy8110', p: 169 }], dest: 3, par: 'brinco-redondo' },
    { id: 'rose-cut', cat: 'brincos', nome: 'Brinco zircônia Rose Cut Lilás', desc: 'Lapidação Rose Cut, zircônia Lilás em aro fino.', v: [{ n: '6 mm', cod: 'Cy8083', p: 69 }, { n: '8 mm', cod: 'Cy8085', p: 79 }, { n: '10 mm', cod: 'Cy8084', p: 89 }], dest: 4 },
    { id: 'pulseira-losango', cat: 'pulseiras', nome: 'Pulseira elo losango com estrela', desc: '18 cm, elos losango com zircônias e estrela Cristal.', v: [{ n: '18 cm', cod: 'Cy8148', p: 159 }], dest: 5 },
    { id: 'pingente-coracao', cat: 'colares', nome: 'Pingente coração galeria', desc: '8 mm, inteiro cravejado de micro zircônias Cristal.', v: [{ n: '8 mm', cod: 'Cy4419', p: 99 }], dest: 6 },
    { id: 'aparador', cat: 'aneis', nome: 'Anel aparador Virgínia', desc: 'Aro de 3 mm com zircônias Cristal. Numeração 16.', v: [{ n: 'Aro 16', cod: 'Cy7796', p: 119 }], dest: 7 },
    { id: 'estrela', cat: 'brincos', nome: 'Brinco estrela zircônia', desc: 'Estrela cravejada com zircônia central de 4 mm Cristal.', v: [{ n: '4 mm', cod: 'Cy8082', p: 69 }], dest: 8 },
    { id: 'bracelete', cat: 'pulseiras', nome: 'Bracelete ondulado', desc: 'Fio de 2 mm com trava de segurança. Acabamento alta joalheria.', v: [{ n: '2 mm', cod: 'Cy5443', p: 189 }], dest: 9 },
    { id: 'ponto-luz', cat: 'brincos', nome: 'Brinco ponto de luz zircônia', desc: 'Zircônia Cristal em quatro garras. O clássico de todo dia.', v: [{ n: '4 mm', cod: 'Cy0040', p: 59 }, { n: '5 mm', cod: 'Cy0041', p: 65 }] },
    { id: 'colar-cadeado', cat: 'colares', nome: 'Colar elo cadeado com ponto de luz', desc: 'Corrente elo cadeado 45 cm com pingente zircônia 8 mm Cristal.', v: [{ n: '45 cm', cod: 'Cy8226', p: 149 }] },
    { id: 'brinco-redondo', cat: 'brincos', nome: 'Brinco redondo micro zircônias', desc: 'Disco de 10 mm cravejado de micro zircônias Cristal.', v: [{ n: '10 mm', cod: 'Cy8110', p: 89 }], par: 'colar-veneziana' },
    { id: 'dois-circulos', cat: 'aneis', nome: 'Anel dois círculos clássicos', desc: 'Regulável, dois aros entrelaçados.', v: [{ n: 'Regulável', cod: 'Cy7145', p: 79 }] },
    { id: 'argola-estrela', cat: 'brincos', nome: 'Argola estrela', desc: 'Argola de 30 mm com estrela pendente.', v: [{ n: '30 mm', cod: 'Cy0432', p: 89 }] },
    { id: 'pulseira-flor', cat: 'pulseiras', nome: 'Pulseira florzinha diamantada', desc: '18 cm com extensor de 4 cm. Flores com acabamento diamantado.', v: [{ n: '18 + 4 cm', cod: 'Cy7468', p: 129 }] },
    { id: 'corrente', cat: 'colares', nome: 'Corrente elo cadeado 1 mm', desc: '45 cm, fio de 1 mm. Para usar sozinha ou com pingente.', v: [{ n: '45 cm', cod: 'Cy5849', p: 109 }] },
    { id: 'coracao-vazado', cat: 'brincos', nome: 'Brinco coração vazado detalhado', desc: 'Coração de 8 mm vazado com detalhes.', v: [{ n: '8 mm', cod: 'Cy6680', p: 69 }] },
    { id: 'coracao-borda', cat: 'brincos', nome: 'Brinco coração com borda', desc: 'Coração de 3 mm com borda polida.', v: [{ n: '3 mm', cod: 'Cy7485', p: 49 }] },
    { id: 'bolinha', cat: 'brincos', nome: 'Brinco bolinha clássica', desc: 'Esfera polida. Escolha o tamanho.', v: [{ n: '3 mm', cod: 'Cy0053', p: 39 }, { n: '4 mm', cod: 'Cy0054', p: 45 }, { n: '5 mm', cod: 'Cy0055', p: 49 }] },
    { id: 'maleta', cat: 'porta-joias', nome: 'Maleta porta-joias Rosa Barbie', desc: 'Porta-joias de viagem com espelho, rolos para anéis e divisórias.', v: [{ n: 'Única', cod: '', p: 129 }] }
  ]
};
