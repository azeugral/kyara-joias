/*
  Catálogo da Kyara no formato da API da Nuvemshop (GET /v1/{store_id}/products).
  Na prévia os dados estão fixos aqui (simulação). Com a loja ligada, o site lê o catálogo
  pelo LRGZ Hub (só leitura): nomes, fotos, preços, estoque e disponibilidade vêm da Nuvemshop.
  A compra NÃO acontece aqui: "Comprar na loja" abre a joia na loja Nuvemshop dela (store.url),
  onde ficam sacola, frete e pagamento.
  Preços e estoque ILUSTRATIVOS (CONFIRMAR). sku = código do catálogo (Cy....).
  Gerado de js/loja.js em 05/12/2026.
*/
window.NUVEMSHOP = {
 "store": {
  "id": "demo",
  "name": "Kyara Joias",
  "installments": 3,
  "url": ""
 },
 "featured": [
  "solitario",
  "gancho-oval",
  "colar-veneziana",
  "rose-cut",
  "pulseira-losango",
  "pingente-coracao",
  "aparador",
  "estrela",
  "bracelete"
 ],
 "categories": [
  {
   "id": "brincos",
   "name": {
    "pt": "Brincos"
   }
  },
  {
   "id": "aneis",
   "name": {
    "pt": "Anéis"
   }
  },
  {
   "id": "colares",
   "name": {
    "pt": "Colares"
   }
  },
  {
   "id": "pulseiras",
   "name": {
    "pt": "Pulseiras"
   }
  },
  {
   "id": "porta-joias",
   "name": {
    "pt": "Porta-joias"
   }
  }
 ],
 "products": [
  {
   "id": 101,
   "handle": {
    "pt": "solitario"
   },
   "name": {
    "pt": "Anel solitário Virgínia"
   },
   "description": {
    "pt": "Regulável, zircônia 12 mm Cristal em garras altas."
   },
   "categories": [
    "aneis"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/solitario.webp"
    }
   ],
   "variants": [
    {
     "id": 1001,
     "values": [
      {
       "pt": "12 mm"
      }
     ],
     "sku": "Cy8250",
     "price": "139.00",
     "stock": 3
    }
   ]
  },
  {
   "id": 102,
   "handle": {
    "pt": "gancho-oval"
   },
   "name": {
    "pt": "Brinco Virgínia com gancho"
   },
   "description": {
    "pt": "Zircônia oval 7x9 mm Cristal no gancho."
   },
   "categories": [
    "brincos"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/gancho-oval.webp"
    }
   ],
   "variants": [
    {
     "id": 1002,
     "values": [
      {
       "pt": "7x9 mm"
      }
     ],
     "sku": "Cy8251",
     "price": "99.00",
     "stock": 4
    }
   ]
  },
  {
   "id": 103,
   "handle": {
    "pt": "colar-veneziana"
   },
   "name": {
    "pt": "Colar veneziana com pingente redondo"
   },
   "description": {
    "pt": "Corrente veneziana 45 cm, pingente 10 mm cravejado de micro zircônias Cristal."
   },
   "categories": [
    "colares"
   ],
   "tags": "destaque,combina:brinco-redondo",
   "images": [
    {
     "src": "img/p/colar-veneziana.webp"
    }
   ],
   "variants": [
    {
     "id": 1003,
     "values": [
      {
       "pt": "45 cm"
      }
     ],
     "sku": "Cy8110",
     "price": "169.00",
     "stock": 5
    }
   ]
  },
  {
   "id": 104,
   "handle": {
    "pt": "rose-cut"
   },
   "name": {
    "pt": "Brinco zircônia Rose Cut Lilás"
   },
   "description": {
    "pt": "Lapidação Rose Cut, zircônia Lilás em aro fino."
   },
   "categories": [
    "brincos"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/rose-cut.webp"
    }
   ],
   "variants": [
    {
     "id": 1004,
     "values": [
      {
       "pt": "6 mm"
      }
     ],
     "sku": "Cy8083",
     "price": "69.00",
     "stock": 6
    },
    {
     "id": 1005,
     "values": [
      {
       "pt": "8 mm"
      }
     ],
     "sku": "Cy8085",
     "price": "79.00",
     "stock": 4
    },
    {
     "id": 1006,
     "values": [
      {
       "pt": "10 mm"
      }
     ],
     "sku": "Cy8084",
     "price": "89.00",
     "stock": 0
    }
   ]
  },
  {
   "id": 105,
   "handle": {
    "pt": "pulseira-losango"
   },
   "name": {
    "pt": "Pulseira elo losango com estrela"
   },
   "description": {
    "pt": "18 cm, elos losango com zircônias e estrela Cristal."
   },
   "categories": [
    "pulseiras"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/pulseira-losango.webp"
    }
   ],
   "variants": [
    {
     "id": 1007,
     "values": [
      {
       "pt": "18 cm"
      }
     ],
     "sku": "Cy8148",
     "price": "159.00",
     "stock": 7
    }
   ]
  },
  {
   "id": 106,
   "handle": {
    "pt": "pingente-coracao"
   },
   "name": {
    "pt": "Pingente coração galeria"
   },
   "description": {
    "pt": "8 mm, inteiro cravejado de micro zircônias Cristal."
   },
   "categories": [
    "colares"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/pingente-coracao.webp"
    }
   ],
   "variants": [
    {
     "id": 1008,
     "values": [
      {
       "pt": "8 mm"
      }
     ],
     "sku": "Cy4419",
     "price": "99.00",
     "stock": 8
    }
   ]
  },
  {
   "id": 107,
   "handle": {
    "pt": "aparador"
   },
   "name": {
    "pt": "Anel aparador Virgínia"
   },
   "description": {
    "pt": "Aro de 3 mm com zircônias Cristal. Numeração 16."
   },
   "categories": [
    "aneis"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/aparador.webp"
    }
   ],
   "variants": [
    {
     "id": 1009,
     "values": [
      {
       "pt": "Aro 16"
      }
     ],
     "sku": "Cy7796",
     "price": "119.00",
     "stock": 2
    }
   ]
  },
  {
   "id": 108,
   "handle": {
    "pt": "estrela"
   },
   "name": {
    "pt": "Brinco estrela zircônia"
   },
   "description": {
    "pt": "Estrela cravejada com zircônia central de 4 mm Cristal."
   },
   "categories": [
    "brincos"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/estrela.webp"
    }
   ],
   "variants": [
    {
     "id": 1010,
     "values": [
      {
       "pt": "4 mm"
      }
     ],
     "sku": "Cy8082",
     "price": "69.00",
     "stock": 4
    }
   ]
  },
  {
   "id": 109,
   "handle": {
    "pt": "bracelete"
   },
   "name": {
    "pt": "Bracelete ondulado"
   },
   "description": {
    "pt": "Fio de 2 mm com trava de segurança. Acabamento alta joalheria."
   },
   "categories": [
    "pulseiras"
   ],
   "tags": "destaque",
   "images": [
    {
     "src": "img/p/bracelete.webp"
    }
   ],
   "variants": [
    {
     "id": 1011,
     "values": [
      {
       "pt": "2 mm"
      }
     ],
     "sku": "Cy5443",
     "price": "189.00",
     "stock": 5
    }
   ]
  },
  {
   "id": 110,
   "handle": {
    "pt": "ponto-luz"
   },
   "name": {
    "pt": "Brinco ponto de luz zircônia"
   },
   "description": {
    "pt": "Zircônia Cristal em quatro garras. O clássico de todo dia."
   },
   "categories": [
    "brincos"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/ponto-luz.webp"
    }
   ],
   "variants": [
    {
     "id": 1012,
     "values": [
      {
       "pt": "4 mm"
      }
     ],
     "sku": "Cy0040",
     "price": "59.00",
     "stock": 8
    },
    {
     "id": 1013,
     "values": [
      {
       "pt": "5 mm"
      }
     ],
     "sku": "Cy0041",
     "price": "65.00",
     "stock": 6
    }
   ]
  },
  {
   "id": 111,
   "handle": {
    "pt": "colar-cadeado"
   },
   "name": {
    "pt": "Colar elo cadeado com ponto de luz"
   },
   "description": {
    "pt": "Corrente elo cadeado 45 cm com pingente zircônia 8 mm Cristal."
   },
   "categories": [
    "colares"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/colar-cadeado.webp"
    }
   ],
   "variants": [
    {
     "id": 1014,
     "values": [
      {
       "pt": "45 cm"
      }
     ],
     "sku": "Cy8226",
     "price": "149.00",
     "stock": 7
    }
   ]
  },
  {
   "id": 112,
   "handle": {
    "pt": "brinco-redondo"
   },
   "name": {
    "pt": "Brinco redondo micro zircônias"
   },
   "description": {
    "pt": "Disco de 10 mm cravejado de micro zircônias Cristal."
   },
   "categories": [
    "brincos"
   ],
   "tags": "combina:colar-veneziana",
   "images": [
    {
     "src": "img/p/brinco-redondo.webp"
    }
   ],
   "variants": [
    {
     "id": 1015,
     "values": [
      {
       "pt": "10 mm"
      }
     ],
     "sku": "Cy8110",
     "price": "89.00",
     "stock": 8
    }
   ]
  },
  {
   "id": 113,
   "handle": {
    "pt": "dois-circulos"
   },
   "name": {
    "pt": "Anel dois círculos clássicos"
   },
   "description": {
    "pt": "Regulável, dois aros entrelaçados."
   },
   "categories": [
    "aneis"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/dois-circulos.webp"
    }
   ],
   "variants": [
    {
     "id": 1016,
     "values": [
      {
       "pt": "Regulável"
      }
     ],
     "sku": "Cy7145",
     "price": "79.00",
     "stock": 3
    }
   ]
  },
  {
   "id": 114,
   "handle": {
    "pt": "argola-estrela"
   },
   "name": {
    "pt": "Argola estrela"
   },
   "description": {
    "pt": "Argola de 30 mm com estrela pendente."
   },
   "categories": [
    "brincos"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/argola-estrela.webp"
    }
   ],
   "variants": [
    {
     "id": 1017,
     "values": [
      {
       "pt": "30 mm"
      }
     ],
     "sku": "Cy0432",
     "price": "89.00",
     "stock": 4
    }
   ]
  },
  {
   "id": 115,
   "handle": {
    "pt": "pulseira-flor"
   },
   "name": {
    "pt": "Pulseira florzinha diamantada"
   },
   "description": {
    "pt": "18 cm com extensor de 4 cm. Flores com acabamento diamantado."
   },
   "categories": [
    "pulseiras"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/pulseira-flor.webp"
    }
   ],
   "variants": [
    {
     "id": 1018,
     "values": [
      {
       "pt": "18 + 4 cm"
      }
     ],
     "sku": "Cy7468",
     "price": "129.00",
     "stock": 5
    }
   ]
  },
  {
   "id": 116,
   "handle": {
    "pt": "corrente"
   },
   "name": {
    "pt": "Corrente elo cadeado 1 mm"
   },
   "description": {
    "pt": "45 cm, fio de 1 mm. Para usar sozinha ou com pingente."
   },
   "categories": [
    "colares"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/corrente.webp"
    }
   ],
   "variants": [
    {
     "id": 1019,
     "values": [
      {
       "pt": "45 cm"
      }
     ],
     "sku": "Cy5849",
     "price": "109.00",
     "stock": 6
    }
   ]
  },
  {
   "id": 117,
   "handle": {
    "pt": "coracao-vazado"
   },
   "name": {
    "pt": "Brinco coração vazado detalhado"
   },
   "description": {
    "pt": "Coração de 8 mm vazado com detalhes."
   },
   "categories": [
    "brincos"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/coracao-vazado.webp"
    }
   ],
   "variants": [
    {
     "id": 1020,
     "values": [
      {
       "pt": "8 mm"
      }
     ],
     "sku": "Cy6680",
     "price": "69.00",
     "stock": 7
    }
   ]
  },
  {
   "id": 118,
   "handle": {
    "pt": "coracao-borda"
   },
   "name": {
    "pt": "Brinco coração com borda"
   },
   "description": {
    "pt": "Coração de 3 mm com borda polida."
   },
   "categories": [
    "brincos"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/coracao-borda.webp"
    }
   ],
   "variants": [
    {
     "id": 1021,
     "values": [
      {
       "pt": "3 mm"
      }
     ],
     "sku": "Cy7485",
     "price": "49.00",
     "stock": 0
    }
   ]
  },
  {
   "id": 119,
   "handle": {
    "pt": "bolinha"
   },
   "name": {
    "pt": "Brinco bolinha clássica"
   },
   "description": {
    "pt": "Esfera polida. Escolha o tamanho."
   },
   "categories": [
    "brincos"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/bolinha.webp"
    }
   ],
   "variants": [
    {
     "id": 1022,
     "values": [
      {
       "pt": "3 mm"
      }
     ],
     "sku": "Cy0053",
     "price": "39.00",
     "stock": 9
    },
    {
     "id": 1023,
     "values": [
      {
       "pt": "4 mm"
      }
     ],
     "sku": "Cy0054",
     "price": "45.00",
     "stock": 7
    },
    {
     "id": 1024,
     "values": [
      {
       "pt": "5 mm"
      }
     ],
     "sku": "Cy0055",
     "price": "49.00",
     "stock": 5
    }
   ]
  },
  {
   "id": 120,
   "handle": {
    "pt": "maleta"
   },
   "name": {
    "pt": "Maleta porta-joias Rosa Barbie"
   },
   "description": {
    "pt": "Porta-joias de viagem com espelho, rolos para anéis e divisórias."
   },
   "categories": [
    "porta-joias"
   ],
   "tags": "",
   "images": [
    {
     "src": "img/p/maleta.webp"
    }
   ],
   "variants": [
    {
     "id": 1025,
     "values": [
      {
       "pt": "Única"
      }
     ],
     "sku": "",
     "price": "129.00",
     "stock": 1
    }
   ]
  }
 ]
};
window.NUVEMSHOP.whats = '5544988591115'; // só para "Avise-me quando chegar"
