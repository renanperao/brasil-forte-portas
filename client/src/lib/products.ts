/*
 * Products Data — Brasil Forte Portas
 * Estrutura completa com fluxo de decisão e lógica de precificação
 */

export interface PriceModifier {
  id: string;
  label: string;
  price: number;
  description?: string;
}

export interface ProductOption {
  id: string;
  name: string;
  type: "width" | "color" | "wall" | "handle" | "type";
  description?: string;
  modifiers: PriceModifier[];
}

export interface AdditionalService {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: "one-time" | "per-unit";
}

export interface Product {
  id: string;
  name: string;
  category: "internal" | "external";
  context: {
    environment?: string;
    type: "internal" | "external";
    movement?: "giro" | "correr";
  };
  basePrice: number;
  image: string;
  description: string;
  specifications: {
    material: string;
    height: string;
    defaultWidth: string;
  };
  options: ProductOption[];
  additionalServices: AdditionalService[];
}

export const PRODUCTS: Product[] = [
  {
    id: "porta-pet-branco",
    name: "Porta Pet Branco Diamante",
    category: "internal",
    context: {
      environment: "Banheiro, Quarto, Sala",
      type: "internal",
      movement: "giro",
    },
    basePrice: 1290,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-slim-laca-NLJUtG3ydUDevnC9TGMFr4.webp",
    description: "Porta interna moderna com acabamento branco diamante. Ideal para ambientes internos com design contemporâneo. Preço base inclui: Largura 60cm, Batente Fino (11-14cm), Maçaneta Roseta.",
    specifications: {
      material: "MDF com acabamento PET",
      height: "2.10m",
      defaultWidth: "60cm",
    },
    options: [
      {
        id: "width",
        name: "Largura da Porta",
        type: "width",
        description: "Escolha a largura que melhor se adapta ao seu vão",
        modifiers: [
          { id: "60cm", label: "60 cm", price: 0, description: "Padrão (incluso)" },
          { id: "70cm", label: "70 cm", price: 20, description: "Adicional" },
          { id: "80cm", label: "80 cm", price: 40, description: "Adicional" },
          { id: "90cm", label: "90 cm", price: 60, description: "Adicional" },
        ],
      },
      {
        id: "color",
        name: "Cor / Acabamento",
        type: "color",
        description: "Selecione o acabamento que combina com seu ambiente",
        modifiers: [
          { id: "branco", label: "Branco", price: 0, description: "Padrão" },
          { id: "preto", label: "Preto", price: 30, description: "Premium" },
          { id: "natural", label: "Madeira Natural", price: 50, description: "Premium" },
        ],
      },
      {
        id: "wall",
        name: "Grossura da Parede (Batente)",
        type: "wall",
        description: "Meça a espessura da sua parede para escolher o batente correto",
        modifiers: [
          {
            id: "fina",
            label: "Fina (11-14 cm)",
            price: 0,
            description: "Padrão (incluso)",
          },
          {
            id: "media",
            label: "Média (13-16 cm)",
            price: 40,
            description: "Adicional",
          },
          {
            id: "grossa",
            label: "Grossa (15-18 cm)",
            price: 80,
            description: "Adicional",
          },
          {
            id: "nao-sei",
            label: "Não sei a medida",
            price: 0,
            description: "Técnico confirma na medição",
          },
        ],
      },
      {
        id: "handle",
        name: "Maçaneta / Fechadura",
        type: "handle",
        description: "Escolha o tipo de ferragem que prefere",
        modifiers: [
          {
            id: "roseta",
            label: "Roseta (Padrão)",
            price: 0,
            description: "Incluso",
          },
          { id: "alavanca", label: "Alavanca", price: 25, description: "Premium" },
        ],
      },

    ],
    additionalServices: [
      {
        id: "instalacao",
        name: "Instalação Profissional",
        description: "Equipe técnica instala, alinha e testa o sistema",
        price: 150,
        unit: "per-unit",
      },
      {
        id: "medicao",
        name: "Medição Técnica",
        description: "Técnico vai até o local medir o vão com precisão",
        price: 100,
        unit: "one-time",
      },
      {
        id: "marcenaria",
        name: "Marcenaria Sob Medida",
        description: "Adaptação de vãos fora do padrão",
        price: 200,
        unit: "one-time",
      },
    ],
  },
  {
    id: "porta-hdf-pet",
    name: "Porta HDF-PET",
    category: "internal",
    context: {
      environment: "Banheiro, Quarto, Cozinha",
      type: "internal",
      movement: "giro",
    },
    basePrice: 950,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-imperial-L6RP38B8BoQsiNDgU4CzaW.webp",
    description: "Porta interna em HDF com acabamento PET. Excelente custo-benefício para projetos residenciais. Preço base inclui: Largura 60cm, Batente Fino (11-14cm), Maçaneta Roseta.",
    specifications: {
      material: "HDF com acabamento PET",
      height: "2.10m",
      defaultWidth: "60cm",
    },
    options: [
      {
        id: "width",
        name: "Largura da Porta",
        type: "width",
        description: "Escolha a largura que melhor se adapta ao seu vão",
        modifiers: [
          { id: "60cm", label: "60 cm", price: 0, description: "Padrão" },
          { id: "70cm", label: "70 cm", price: 15, description: "Adicional" },
          { id: "80cm", label: "80 cm", price: 30, description: "Adicional" },
          { id: "90cm", label: "90 cm", price: 45, description: "Adicional" },
        ],
      },
      {
        id: "color",
        name: "Cor / Acabamento",
        type: "color",
        description: "Selecione o acabamento que combina com seu ambiente",
        modifiers: [
          { id: "branco", label: "Branco", price: 0, description: "Padrão" },
          { id: "cinza", label: "Cinza", price: 20, description: "Adicional" },
          { id: "preto", label: "Preto", price: 25, description: "Premium" },
        ],
      },
      {
        id: "wall",
        name: "Grossura da Parede (Batente)",
        type: "wall",
        description: "Meça a espessura da sua parede para escolher o batente correto",
        modifiers: [
          {
            id: "fina",
            label: "Fina (11-14 cm)",
            price: 0,
            description: "Padrão",
          },
          {
            id: "media",
            label: "Média (13-16 cm)",
            price: 30,
            description: "Adicional",
          },
          {
            id: "grossa",
            label: "Grossa (15-18 cm)",
            price: 60,
            description: "Adicional",
          },
          {
            id: "nao-sei",
            label: "Não sei a medida",
            price: 0,
            description: "Técnico confirma",
          },
        ],
      },
      {
        id: "handle",
        name: "Maçaneta / Fechadura",
        type: "handle",
        description: "Escolha o tipo de ferragem que prefere",
        modifiers: [
          {
            id: "roseta",
            label: "Roseta (Padrão)",
            price: 0,
            description: "Padrão",
          },
          { id: "alavanca", label: "Alavanca", price: 20, description: "Premium" },
        ],
      },

    ],
    additionalServices: [
      {
        id: "instalacao",
        name: "Instalação Profissional",
        description: "Equipe técnica instala, alinha e testa o sistema",
        price: 120,
        unit: "per-unit",
      },
      {
        id: "medicao",
        name: "Medição Técnica",
        description: "Técnico vai até o local medir o vão com precisão",
        price: 80,
        unit: "one-time",
      },
      {
        id: "marcenaria",
        name: "Marcenaria Sob Medida",
        description: "Adaptação de vãos fora do padrão",
        price: 150,
        unit: "one-time",
      },
    ],
  },
  {
    id: "porta-vidro-fume",
    name: "Porta Vidro Fumê",
    category: "internal",
    context: {
      environment: "Sala, Escritório, Cozinha",
      type: "internal",
      movement: "giro",
    },
    basePrice: 1850,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-glass-7WFhHYzLoDeexmKynZDapq.webp",
    description: "Porta com vidro temperado fumê. Ideal para ambientes modernos que precisam de privacidade com luminosidade. Preço base inclui: Largura 70cm, Batente Fino (11-14cm), Marco Preto.",
    specifications: {
      material: "Alumínio + Vidro Temperado 8mm",
      height: "2.10m",
      defaultWidth: "70cm",
    },
    options: [
      {
        id: "width",
        name: "Largura da Porta",
        type: "width",
        description: "Escolha a largura que melhor se adapta ao seu vão",
        modifiers: [
          { id: "70cm", label: "70 cm", price: 0, description: "Padrão" },
          { id: "80cm", label: "80 cm", price: 50, description: "Adicional" },
          { id: "90cm", label: "90 cm", price: 100, description: "Adicional" },
          { id: "100cm", label: "100 cm", price: 150, description: "Adicional" },
        ],
      },
      {
        id: "color",
        name: "Cor do Marco",
        type: "color",
        description: "Selecione a cor do marco de alumínio",
        modifiers: [
          { id: "preto", label: "Preto", price: 0, description: "Padrão" },
          { id: "cromado", label: "Cromado", price: 80, description: "Premium" },
          { id: "bronze", label: "Bronze", price: 60, description: "Premium" },
        ],
      },
      {
        id: "wall",
        name: "Grossura da Parede (Batente)",
        type: "wall",
        description: "Meça a espessura da sua parede para escolher o batente correto",
        modifiers: [
          {
            id: "fina",
            label: "Fina (11-14 cm)",
            price: 0,
            description: "Padrão",
          },
          {
            id: "media",
            label: "Média (13-16 cm)",
            price: 50,
            description: "Adicional",
          },
          {
            id: "grossa",
            label: "Grossa (15-18 cm)",
            price: 100,
            description: "Adicional",
          },
          {
            id: "nao-sei",
            label: "Não sei a medida",
            price: 0,
            description: "Técnico confirma",
          },
        ],
      },
      {
        id: "handle",
        name: "Maçaneta",
        type: "handle",
        description: "Escolha o tipo de maçaneta",
        modifiers: [
          {
            id: "padrao",
            label: "Padrão",
            price: 0,
            description: "Padrão",
          },
          { id: "premium", label: "Premium", price: 60, description: "Premium" },
        ],
      },

    ],
    additionalServices: [
      {
        id: "instalacao",
        name: "Instalação Profissional",
        description: "Equipe técnica instala, alinha e testa o sistema",
        price: 180,
        unit: "per-unit",
      },
      {
        id: "medicao",
        name: "Medição Técnica",
        description: "Técnico vai até o local medir o vão com precisão",
        price: 120,
        unit: "one-time",
      },
      {
        id: "marcenaria",
        name: "Marcenaria Sob Medida",
        description: "Adaptação de vãos fora do padrão",
        price: 250,
        unit: "one-time",
      },
    ],
  },
  {
    id: "porta-pivotante-premium",
    name: "Porta Pivotante Premium",
    category: "external",
    context: {
      environment: "Entrada Principal",
      type: "external",
      movement: "giro",
    },
    basePrice: 3200,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663604854730/NyA7gpxQdEDkPN23zQCiSm/door-imperial-L6RP38B8BoQsiNDgU4CzaW.webp",
    description: "Porta pivotante de alta performance para entradas. Sistema de pivôs suíços com ajuste fino em 3 eixos. Preço base inclui: Largura 80cm, Batente Fino (11-14cm), Pivôs Padrão.",
    specifications: {
      material: "Madeira Maciça + Pivôs Suíços",
      height: "2.40m",
      defaultWidth: "80cm",
    },
    options: [
      {
        id: "width",
        name: "Largura da Porta",
        type: "width",
        description: "Escolha a largura que melhor se adapta ao seu vão",
        modifiers: [
          { id: "80cm", label: "80 cm", price: 0, description: "Padrão" },
          { id: "90cm", label: "90 cm", price: 100, description: "Adicional" },
          { id: "100cm", label: "100 cm", price: 200, description: "Adicional" },
          { id: "110cm", label: "110 cm", price: 300, description: "Adicional" },
        ],
      },
      {
        id: "color",
        name: "Material / Acabamento",
        type: "color",
        description: "Selecione o material que combina com seu projeto",
        modifiers: [
          {
            id: "madeira",
            label: "Madeira Maciça",
            price: 0,
            description: "Padrão",
          },
          {
            id: "vidro",
            label: "Vidro Temperado",
            price: 400,
            description: "Premium",
          },
          {
            id: "aluminio",
            label: "Alumínio",
            price: 250,
            description: "Premium",
          },
        ],
      },
      {
        id: "wall",
        name: "Grossura da Parede (Batente)",
        type: "wall",
        description: "Meça a espessura da sua parede para escolher o batente correto",
        modifiers: [
          {
            id: "fina",
            label: "Fina (11-14 cm)",
            price: 0,
            description: "Padrão",
          },
          {
            id: "media",
            label: "Média (13-16 cm)",
            price: 80,
            description: "Adicional",
          },
          {
            id: "grossa",
            label: "Grossa (15-18 cm)",
            price: 150,
            description: "Adicional",
          },
          {
            id: "nao-sei",
            label: "Não sei a medida",
            price: 0,
            description: "Técnico confirma",
          },
        ],
      },
      {
        id: "handle",
        name: "Sistema de Pivôs",
        type: "handle",
        description: "Escolha o sistema de pivôs que prefere",
        modifiers: [
          {
            id: "padrao",
            label: "Padrão",
            price: 0,
            description: "Padrão",
          },
          {
            id: "premium",
            label: "Premium (Suíço)",
            price: 200,
            description: "Premium",
          },
        ],
      },

    ],
    additionalServices: [
      {
        id: "instalacao",
        name: "Instalação Profissional",
        description: "Equipe técnica especializada em portas pivotantes",
        price: 300,
        unit: "per-unit",
      },
      {
        id: "medicao",
        name: "Medição Técnica",
        description: "Técnico vai até o local medir o vão com precisão",
        price: 150,
        unit: "one-time",
      },
      {
        id: "marcenaria",
        name: "Marcenaria Sob Medida",
        description: "Adaptação de vãos fora do padrão",
        price: 400,
        unit: "one-time",
      },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function calculatePrice(
  product: Product,
  selections: Record<string, string>,
  additionalServices: Record<string, number>
): number {
  let total = product.basePrice;

  // Adicionar preço das opções selecionadas
  for (const option of product.options) {
    const selectedId = selections[option.id];
    if (selectedId) {
      const modifier = option.modifiers.find((m) => m.id === selectedId);
      if (modifier) {
        total += modifier.price;
      }
    }
  }

  // Adicionar serviços adicionais
  for (const [serviceId, quantity] of Object.entries(additionalServices)) {
    if (quantity > 0) {
      const service = product.additionalServices.find((s) => s.id === serviceId);
      if (service) {
        if (service.unit === "per-unit") {
          total += service.price * quantity;
        } else {
          total += service.price;
        }
      }
    }
  }

  return Math.max(0, total);
}

export function getModifierLabel(
  product: Product,
  optionId: string,
  modifierId: string
): string {
  const option = product.options.find((o) => o.id === optionId);
  if (!option) return "";
  const modifier = option.modifiers.find((m) => m.id === modifierId);
  return modifier?.label || "";
}
