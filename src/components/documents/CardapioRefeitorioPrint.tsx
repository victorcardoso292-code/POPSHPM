import React, { useState } from 'react';
import { Search, Filter, BookOpen, Printer, Sparkles, ExternalLink } from 'lucide-react';

export interface CardapioItem {
  data: string;
  diaSemana: string;
  pratoPrincipal: string;
  acompanhamento: string;
  guarnicao: string;
  salada: string;
  sobremesa: string;
  feriado?: string;
  semanaNum: 1 | 2 | 3 | 4 | 5;
  corHex: string;
  especial?: boolean;
}

export const CARDAPIO_DEZEMBRO_2026: CardapioItem[] = [
  // SEMANA 1 (01/12 a 06/12)
  {
    data: '01/12/2026',
    diaSemana: 'Terça-feira',
    pratoPrincipal: 'Tiras suínas ao molho vermelho agridoce + Bife de Frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Farofa de cebola com cenoura',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 1,
    corHex: '#EEF3F7'
  },
  {
    data: '02/12/2026',
    diaSemana: 'Quarta-feira',
    pratoPrincipal: 'Carne assada + Linguiça Toscana',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Feijão tropeiro',
    salada: 'Macarronese',
    sobremesa: 'Paçoquinha',
    semanaNum: 1,
    corHex: '#FFFFFF'
  },
  {
    data: '03/12/2026',
    diaSemana: 'Quinta-feira',
    pratoPrincipal: 'Escondidinho de Frango',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 1,
    corHex: '#EEF3F7'
  },
  {
    data: '04/12/2026',
    diaSemana: 'Sexta-feira',
    pratoPrincipal: 'Estrogonofe de Frango',
    acompanhamento: 'Arroz + Feijão PRETO',
    guarnicao: 'Batata palha',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Paçoquinha',
    semanaNum: 1,
    corHex: '#FFFFFF'
  },
  {
    data: '05/12/2026',
    diaSemana: 'Sábado',
    pratoPrincipal: 'Carne de Panela com chuchu e cenoura',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão alho e óleo',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Gelatina',
    semanaNum: 1,
    corHex: '#EEF3F7'
  },
  {
    data: '06/12/2026',
    diaSemana: 'Domingo',
    pratoPrincipal: 'Pernil em cubos ao molho escuro + Tiras de Frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Farofa de cebola com cenoura',
    salada: 'Repolho Roxo/Pepino/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 1,
    corHex: '#FFFFFF'
  },

  // SEMANA 2 (07/12 a 13/12)
  {
    data: '07/12/2026',
    diaSemana: 'Segunda-feira',
    pratoPrincipal: 'Tiras de Frango acebolada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Polenta gratinada',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Gelatina',
    semanaNum: 2,
    corHex: '#EEF3F7'
  },
  {
    data: '08/12/2026',
    diaSemana: 'Terça-feira',
    pratoPrincipal: 'Carne Moída com legumes',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão espaguete alho e óleo',
    salada: 'Alface/Cenoura/Repolho roxo',
    sobremesa: 'Paçoquinha',
    semanaNum: 2,
    corHex: '#FFFFFF'
  },
  {
    data: '09/12/2026',
    diaSemana: 'Quarta-feira',
    pratoPrincipal: 'Tiras suínas ao molho vermelho + Bife de Frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão espaguete alho e óleo',
    salada: 'Alface/Cenoura/Repolho roxo',
    sobremesa: 'Gelatina',
    semanaNum: 2,
    corHex: '#EEF3F7'
  },
  {
    data: '10/12/2026',
    diaSemana: 'Quinta-feira',
    pratoPrincipal: 'Coxa e Sobrecoxa assada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Creme de Milho',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 2,
    corHex: '#FFFFFF'
  },
  {
    data: '11/12/2026',
    diaSemana: 'Sexta-feira',
    pratoPrincipal: 'Carne assada + Linguiça Toscana',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Feijão tropeiro',
    salada: 'Macarronese',
    sobremesa: 'Gelatina',
    semanaNum: 2,
    corHex: '#EEF3F7'
  },
  {
    data: '12/12/2026',
    diaSemana: 'Sábado',
    pratoPrincipal: 'Feijoada + Bife de frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Farofa de banana da Terra',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Laranja',
    semanaNum: 2,
    corHex: '#FFFFFF'
  },
  {
    data: '13/12/2026',
    diaSemana: 'Domingo',
    pratoPrincipal: 'Lasanha de Frango',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 2,
    corHex: '#EEF3F7'
  },

  // SEMANA 3 (14/12 a 20/12)
  {
    data: '14/12/2026',
    diaSemana: 'Segunda-feira',
    pratoPrincipal: 'Carne de Panela com chuchu e cenoura',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão parafuso alho e óleo',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 3,
    corHex: '#FFFFFF'
  },
  {
    data: '15/12/2026',
    diaSemana: 'Terça-feira',
    pratoPrincipal: 'Pernil em cubos ao molho escuro + Tiras de Frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Farofa de cebola com cenoura',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 3,
    corHex: '#EEF3F7'
  },
  {
    data: '16/12/2026',
    diaSemana: 'Quarta-feira',
    pratoPrincipal: 'Tiras de Frango acebolada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Polenta gratinada',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Paçoquinha',
    semanaNum: 3,
    corHex: '#FFFFFF'
  },
  {
    data: '17/12/2026',
    diaSemana: 'Quinta-feira',
    pratoPrincipal: 'Bisteca Suína Assada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão alho e óleo',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Gelatina',
    semanaNum: 3,
    corHex: '#EEF3F7'
  },
  {
    data: '18/12/2026',
    diaSemana: 'Sexta-feira',
    pratoPrincipal: 'Coxa e Sobrecoxa assada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Creme de Milho',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 3,
    corHex: '#FFFFFF'
  },
  {
    data: '19/12/2026',
    diaSemana: 'Sábado',
    pratoPrincipal: 'Fricassê de Frango',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 3,
    corHex: '#EEF3F7'
  },
  {
    data: '20/12/2026',
    diaSemana: 'Domingo',
    pratoPrincipal: 'Lasanha de Carne',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Legumes sauté',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 3,
    corHex: '#FFFFFF'
  },

  // SEMANA 4 (21/12 a 27/12)
  {
    data: '21/12/2026',
    diaSemana: 'Segunda-feira',
    pratoPrincipal: 'Feijoada + Bife de frango Mães HST',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Farofa de banana da Terra',
    salada: 'Repolho/Cenoura/Tomate/Alface',
    sobremesa: 'Laranja',
    semanaNum: 4,
    corHex: '#EEF3F7'
  },
  {
    data: '22/12/2026',
    diaSemana: 'Terça-feira',
    pratoPrincipal: 'Chambari',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Mandioca cozida',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 4,
    corHex: '#FFFFFF'
  },
  {
    data: '23/12/2026',
    diaSemana: 'Quarta-feira',
    pratoPrincipal: 'Escondidinho de Carne',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 4,
    corHex: '#EEF3F7'
  },
  {
    data: '24/12/2026',
    diaSemana: 'Quinta-feira',
    pratoPrincipal: 'Almoço: Lasanha de Frango\nJantar Natalino: Chester e Lagarto recheado',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Almoço: Farofa de banana da Terra\nJantar: Farofa especial e Batata Rústica',
    salada: 'Almoço: Repolho roxo/Pepino/Tomate\nJantar: Salada Tropical',
    sobremesa: 'Almoço: Paçoquinha\nJantar: Mousse de Chocolate',
    feriado: 'VÉSPERA NATAL',
    semanaNum: 4,
    corHex: '#F7CA5E',
    especial: true
  },
  {
    data: '25/12/2026',
    diaSemana: 'Sexta-feira',
    pratoPrincipal: 'Almoço natalino: Chester ao molho de Laranja e Lagarto recheado\nJantar: Tiras suínas ao molho vermelho agridoce',
    acompanhamento: 'Arroz à grega + Feijão carioca',
    guarnicao: 'Almoço: Farofa especial e Batata Rústica\nJantar: Macarrão alho e óleo',
    salada: 'Almoço: Salada Tropical\nJantar: Repolho roxo/Pepino/Tomate',
    sobremesa: 'Almoço: Mousse de Chocolate\nJantar: Gelatina',
    feriado: 'NATAL',
    semanaNum: 4,
    corHex: '#F7CA5E',
    especial: true
  },
  {
    data: '26/12/2026',
    diaSemana: 'Sábado',
    pratoPrincipal: 'Bisteca Suína Assada',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão alho e óleo',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 4,
    corHex: '#FFFFFF'
  },
  {
    data: '27/12/2026',
    diaSemana: 'Domingo',
    pratoPrincipal: 'Frango xadrez',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Macarrão alho e óleo',
    salada: 'Repolho roxo/Pepino/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 4,
    corHex: '#EEF3F7'
  },

  // SEMANA 5 (28/12 a 01/01/2027)
  {
    data: '28/12/2026',
    diaSemana: 'Segunda-feira',
    pratoPrincipal: 'Coxinha da Asa + Linguiça de Frango',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Feijão tropeiro',
    salada: 'Macarronese',
    sobremesa: 'Paçoquinha',
    semanaNum: 5,
    corHex: '#FFFFFF'
  },
  {
    data: '29/12/2026',
    diaSemana: 'Terça-feira',
    pratoPrincipal: 'Escondidinho de Carne',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Gelatina',
    semanaNum: 5,
    corHex: '#EEF3F7'
  },
  {
    data: '30/12/2026',
    diaSemana: 'Quarta-feira',
    pratoPrincipal: 'Fricassê de Frango',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Batata palha',
    salada: 'Repolho/Beterraba/Tomate',
    sobremesa: 'Paçoquinha',
    semanaNum: 5,
    corHex: '#FFFFFF'
  },
  {
    data: '31/12/2026',
    diaSemana: 'Quinta-feira',
    pratoPrincipal: 'Almoço: Feijoada + Bife de frango Mães HST\nJantar especial de virada de ano: Frango assado ao molho de ervas e Lagarto recheado',
    acompanhamento: 'Arroz + Feijão carioca',
    guarnicao: 'Almoço: Farofa de banana da Terra\nJantar: Farofa especial e Batata Rústica',
    salada: 'Almoço: Repolho roxo/Pepino/Tomate\nJantar: Salada Tropical',
    sobremesa: 'Almoço: Paçoquinha\nJantar: Mousse de Chocolate',
    feriado: 'RÉVEILLON',
    semanaNum: 5,
    corHex: '#F7CA5E',
    especial: true
  },
  {
    data: '01/01/2027',
    diaSemana: 'Sexta-feira',
    pratoPrincipal: 'Almoço especial Ano Novo: Frango assado ao molho de ervas e Lagarto ao molho madeira\nJantar: Coxa e Sobrecoxa Assada',
    acompanhamento: 'Arroz à grega + Feijão carioca',
    guarnicao: 'Almoço: Farofa especial e Batata Rústica\nJantar: Macarrão alho e óleo',
    salada: 'Almoço: Salada Tropical\nJantar: Repolho roxo/Pepino/Tomate',
    sobremesa: 'Almoço: Mousse de Chocolate\nJantar: Gelatina',
    feriado: 'ANO NOVO',
    semanaNum: 5,
    corHex: '#F7CA5E',
    especial: true
  }
];

export const CardapioRefeitorioPrint: React.FC = () => {
  const [filterText, setFilterText] = useState('');
  const [selectedSemana, setSelectedSemana] = useState<number | 'todas' | 'especiais'>('todas');
  const [abntFont, setAbntFont] = useState<'arial' | 'times'>('arial');

  const filteredItems = CARDAPIO_DEZEMBRO_2026.filter((item) => {
    const matchSemana =
      selectedSemana === 'todas' ||
      (selectedSemana === 'especiais' ? Boolean(item.especial) : item.semanaNum === selectedSemana);
    const q = filterText.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.data.toLowerCase().includes(q) ||
      item.diaSemana.toLowerCase().includes(q) ||
      item.pratoPrincipal.toLowerCase().includes(q) ||
      item.acompanhamento.toLowerCase().includes(q) ||
      item.guarnicao.toLowerCase().includes(q) ||
      item.salada.toLowerCase().includes(q) ||
      item.sobremesa.toLowerCase().includes(q);
    return matchSemana && matchSearch;
  });

  const fontStyle =
    abntFont === 'arial'
      ? { fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif' }
      : { fontFamily: '"Times New Roman", Times, Baskerville, Georgia, serif' };

  return (
    <div className="w-full bg-white text-black p-2 sm:p-5 max-w-[1280px] mx-auto text-xs print:p-0 print:m-0 print:border-none">
      {/* Barra de Controle de Visualização & Normas ABNT (Oculta na Impressão) */}
      <div className="mb-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs print:hidden shadow-xs">
        {/* Seletor de Fonte Conforme ABNT */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#0E7B86]" />
            Fonte ABNT:
          </span>
          <button
            type="button"
            onClick={() => setAbntFont('arial')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer ${
              abntFont === 'arial'
                ? 'bg-[#0E7B86] text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="Arial (12pt / 10pt) - Fonte padrão da ABNT NBR 14724 para relatórios e tabelas técnicas"
          >
            Arial (Padrão ABNT)
          </button>
          <button
            type="button"
            onClick={() => setAbntFont('times')}
            className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all cursor-pointer font-serif ${
              abntFont === 'times'
                ? 'bg-[#0E7B86] text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="Times New Roman (12pt / 10pt) - Fonte acadêmica clássica ABNT"
          >
            Times New Roman (ABNT)
          </button>
        </div>

        {/* Filtro de Semanas */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-semibold text-slate-600 flex items-center gap-1">
            <Filter className="w-3 h-3 text-slate-400" />
            Período:
          </span>
          <button
            type="button"
            onClick={() => setSelectedSemana('todas')}
            className={`px-2 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
              selectedSemana === 'todas'
                ? 'bg-slate-800 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Mês Completo (Dezembro)
          </button>
          {[1, 2, 3, 4, 5].map((sem) => (
            <button
              key={sem}
              type="button"
              onClick={() => setSelectedSemana(sem)}
              className={`px-2 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
                selectedSemana === sem
                  ? 'bg-[#0E7B86] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Semana {sem}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedSemana('especiais')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold text-[11px] transition-all cursor-pointer ${
              selectedSemana === 'especiais'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 border border-amber-300 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Natal &amp; Ano Novo</span>
          </button>
        </div>

        {/* Busca Rápida & Ações */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar prato, carne, salada..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E7B86] w-44 sm:w-52 bg-white"
            />
          </div>

          <a
            href="/assets/aistudio/WhatsApp_Image_2026-12-02_at_17.09.14_6cc0837a.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
            title="Abrir imagem original do cardápio de Dezembro 2026"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0E7B86]" />
            <span>Imagem Original</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 bg-[#B01B52] hover:bg-[#971444] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            title="Imprimir Cardápio Oficial ABNT"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir A4</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          FOLHA ABNT NBR 14724 • CARDÁPIO OFICIAL REFEITÓRIO DEZEMBRO 2026
          ========================================================================= */}
      <div
        id="cardapio-abnt-doc"
        className="w-full bg-white text-black p-4 sm:p-6 border border-black print:border-none print:p-0 page-break-avoid"
        style={fontStyle}
      >
        {/* Cabeçalho Institucional Oficial */}
        <div className="border-b-2 border-black pb-2.5 mb-2 text-center">
          <div className="flex items-center justify-between pb-1 text-[10px] text-slate-700 font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E06D24] inline-block"></span>
              <span>Instituto Hermes</span>
            </div>
            <span>Hospital Palmas Medical Center • Kora Saúde</span>
            <span>Palmas - TO</span>
          </div>

          <h1 className="text-base sm:text-lg font-black uppercase text-black tracking-wide my-1">
            CARDÁPIO ROTATIVO REFEITÓRIO – DEZEMBRO 2026
          </h1>
          <h2 className="text-xs font-bold uppercase text-slate-800 my-0">
            SERVIÇO DE NUTRIÇÃO E DIETÉTICA • ALIMENTAÇÃO COLETIVA
          </h2>
          <p className="text-[11px] text-black font-normal my-0">
            Cardápio Rotativo Mensal do Refeitório dos Colaboradores (01/12/2026 a 01/01/2027)
          </p>
        </div>

        {/* Identificação Normatizada da Tabela / Quadro (ABNT NBR 14724) */}
        <div className="flex items-baseline justify-between mb-1.5 pt-1">
          <div className="text-[11px] text-black">
            <span className="font-bold">Quadro 1</span>
            <span className="font-normal"> – Programação Nutricional e Cardápio Rotativo do Refeitório (Dezembro de 2026 / Ano Novo)</span>
          </div>
          <div className="text-[10px] text-black font-semibold">
            Palmas, TO
          </div>
        </div>

        {/* Tabela do Cardápio Estruturada Conforme ABNT */}
        <div className="overflow-x-auto">
          <table
            className="w-full border-collapse border border-black text-black text-[10px] leading-tight"
            style={{
              borderCollapse: 'collapse',
              border: '1.5px solid #000000',
              ...fontStyle
            }}
          >
            <thead>
              <tr className="bg-slate-800 text-white font-bold uppercase text-center border-b-2 border-black">
                <th className="border border-black px-2 py-2 w-[78px] text-center">Data</th>
                <th className="border border-black px-2 py-2 w-[96px] text-center">Semana</th>
                <th className="border border-black px-2.5 py-2 text-left w-[250px]">Prato Principal</th>
                <th className="border border-black px-2 py-2 text-left w-[155px]">Acompanhamento</th>
                <th className="border border-black px-2 py-2 text-left w-[185px]">Guarnição</th>
                <th className="border border-black px-2 py-2 text-left w-[185px]">Salada</th>
                <th className="border border-black px-2 py-2 text-center w-[125px]">Sobremesa</th>
                <th className="border border-black px-1.5 py-2 text-center w-[76px]">Destaque</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.data}
                  className="transition-colors hover:brightness-95 border-b border-black"
                  style={{
                    backgroundColor: item.corHex,
                    color: '#000000'
                  }}
                >
                  <td className="border border-black px-2 py-1.5 font-bold text-center whitespace-nowrap">
                    {item.data}
                  </td>
                  <td className="border border-black px-2 py-1.5 font-medium text-center whitespace-nowrap">
                    {item.diaSemana}
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold text-left whitespace-pre-line leading-snug">
                    {item.pratoPrincipal}
                  </td>
                  <td className="border border-black px-2 py-1.5 font-normal text-left whitespace-pre-line">
                    {item.acompanhamento}
                  </td>
                  <td className="border border-black px-2 py-1.5 font-normal text-left whitespace-pre-line leading-snug">
                    {item.guarnicao}
                  </td>
                  <td className="border border-black px-2 py-1.5 font-normal text-left whitespace-pre-line leading-snug">
                    {item.salada}
                  </td>
                  <td className="border border-black px-2 py-1.5 font-semibold text-center whitespace-pre-line leading-snug">
                    {item.sobremesa}
                  </td>
                  <td className="border border-black px-1 py-1.5 text-center font-bold text-[8.5px] uppercase">
                    {item.feriado ? (
                      <span className="inline-block px-1.5 py-0.5 bg-black text-white font-bold rounded-xs tracking-wider">
                        {item.feriado}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Rodapé Técnico Normatizado Conforme ABNT */}
        <div className="mt-2 pt-2 border-t border-black text-[9.5px] text-black leading-relaxed space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-normal">
            <div>
              <span className="font-bold">Fonte: </span>
              <span>Instituto Hermes / Serviço de Nutrição e Dietética (SND) • Alimentação Coletiva Hospitalar, Dezembro de 2026.</span>
            </div>
            <div className="font-bold text-right">
              Página 1 de 1
            </div>
          </div>

          <div className="text-[9px] text-slate-800">
            <span className="font-bold">Notas: </span>
            <span>
              1. Cardápio sujeito a alterações eventuais por indisponibilidade de insumos no mercado local.{' '}
              2. Cardápios festivos destacados em dourado nos dias 24/12 (Véspera de Natal), 25/12 (Natal), 31/12 (Virada de Ano) e 01/01/2027 (Ano Novo).{' '}
              3. Elaborado por Responsável Técnica Nutricionista (CRN-TO).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
