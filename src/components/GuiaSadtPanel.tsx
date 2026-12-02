import React, { useMemo, useState } from 'react';
import {
  Printer,
  FileText,
  Edit3,
  Eye,
  RotateCcw,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Copy,
  Sparkles,
  User,
  Stethoscope,
  Building2,
  ClipboardList,
  Calculator
} from 'lucide-react';

interface GuiaSadtPanelProps {
  planDisplayName: string;
  context: 'ps' | 'internacao';
}

interface ProcSolicitadoRow {
  tabela: string;
  codigo: string;
  descricao: string;
  qtdeSolic: string;
  qtdeAut: string;
}

interface ProcExecutadoRow {
  data: string;
  horaInicial: string;
  horaFinal: string;
  tabela: string;
  codigo: string;
  descricao: string;
  qtde: string;
  via: string;
  tec: string;
  fator: string;
  valorUnitario: string;
  valorTotal: string;
}

interface ProfissionalExecutanteRow {
  seqRef: string;
  grauPart: string;
  codigoCpf: string;
  nome: string;
  conselho: string;
  numeroConselho: string;
  uf: string;
  cbo: string;
}

interface GuiaSadtFormData {
  // Cabeçalho / Autorização
  registroAns: string;
  numeroGuiaPrestador: string;
  numeroGuiaPrincipal: string;
  dataAutorizacao: string;
  senha: string;
  dataValidadeSenha: string;
  numeroGuiaOperadora: string;
  // Dados do Beneficiário
  numeroCarteira: string;
  validadeCarteira: string;
  nomeSocial: string;
  atendimentoRn: string;
  nomeBeneficiario: string;
  // Dados do Solicitante
  codigoOperadoraSolicitante: string;
  nomeContratadoSolicitante: string;
  nomeProfissionalSolicitante: string;
  conselhoProfissional: string;
  numeroConselho: string;
  ufConselho: string;
  codigoCbo: string;
  // Dados da Solicitação
  caraterAtendimento: string;
  dataSolicitacao: string;
  indicacaoClinica: string;
  coberturaEspecial: string;
  procedimentosSolicitados: ProcSolicitadoRow[];
  // Dados do Contratado Executante
  codigoOperadoraExecutante: string;
  nomeContratadoExecutante: string;
  codigoCnes: string;
  // Dados do Atendimento
  tipoAtendimento: string;
  indicacaoAcidente: string;
  tipoConsulta: string;
  motivoEncerramento: string;
  regimeAtendimento: string;
  saudeOcupacional: string;
  // Execução
  procedimentosExecutados: ProcExecutadoRow[];
  // Profissionais Executantes
  profissionaisExecutantes: ProfissionalExecutanteRow[];
  // Observação e Totais
  observacao: string;
  totalProcedimentos: string;
  totalTaxasAlugueis: string;
  totalMateriais: string;
  totalOpme: string;
  totalMedicamentos: string;
  totalGasesMedicinais: string;
  totalGeral: string;
}

function getTodayBR(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getNowTimeBR(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function emptySolicRow(): ProcSolicitadoRow {
  return { tabela: '', codigo: '', descricao: '', qtdeSolic: '', qtdeAut: '' };
}

function emptyExecRow(): ProcExecutadoRow {
  return {
    data: '',
    horaInicial: '',
    horaFinal: '',
    tabela: '',
    codigo: '',
    descricao: '',
    qtde: '',
    via: '',
    tec: '',
    fator: '',
    valorUnitario: '',
    valorTotal: ''
  };
}

function emptyProfRow(): ProfissionalExecutanteRow {
  return {
    seqRef: '',
    grauPart: '',
    codigoCpf: '',
    nome: '',
    conselho: '',
    numeroConselho: '',
    uf: '',
    cbo: ''
  };
}

function createInitialFormData(context: 'ps' | 'internacao', blank = false): GuiaSadtFormData {
  const today = blank ? '' : getTodayBR();
  const nowTime = blank ? '' : getNowTimeBR();

  const solicitados: ProcSolicitadoRow[] = [
    blank
      ? emptySolicRow()
      : context === 'ps'
      ? {
          tabela: '22',
          codigo: '10101039',
          descricao: 'CONSULTA EM PRONTO SOCORRO',
          qtdeSolic: '01',
          qtdeAut: ''
        }
      : {
          tabela: '22',
          codigo: '',
          descricao: '',
          qtdeSolic: '01',
          qtdeAut: ''
        },
    emptySolicRow(),
    emptySolicRow(),
    emptySolicRow(),
    emptySolicRow()
  ];

  const executados: ProcExecutadoRow[] = [
    blank
      ? emptyExecRow()
      : context === 'ps'
      ? {
          data: today,
          horaInicial: nowTime,
          horaFinal: '',
          tabela: '22',
          codigo: '10101039',
          descricao: 'CONSULTA EM PRONTO SOCORRO',
          qtde: '01',
          via: '',
          tec: '',
          fator: '',
          valorUnitario: '',
          valorTotal: ''
        }
      : emptyExecRow(),
    emptyExecRow(),
    emptyExecRow(),
    emptyExecRow(),
    emptyExecRow()
  ];

  return {
    registroAns: '',
    numeroGuiaPrestador: '',
    numeroGuiaPrincipal: '',
    dataAutorizacao: '',
    senha: '',
    dataValidadeSenha: '',
    numeroGuiaOperadora: '',
    numeroCarteira: '',
    validadeCarteira: '',
    nomeSocial: '',
    atendimentoRn: blank ? '' : 'N',
    nomeBeneficiario: '',
    codigoOperadoraSolicitante: blank ? '' : '12955953000192',
    nomeContratadoSolicitante: blank ? '' : 'HOSPITAL PALMAS MEDICAL LTDA',
    nomeProfissionalSolicitante: '',
    conselhoProfissional: blank ? '' : 'CRM',
    numeroConselho: '',
    ufConselho: blank ? '' : 'TO',
    codigoCbo: blank ? '' : '225125',
    caraterAtendimento: blank ? '' : 'U',
    dataSolicitacao: today,
    indicacaoClinica: '',
    coberturaEspecial: '',
    procedimentosSolicitados: solicitados,
    codigoOperadoraExecutante: blank ? '' : '12955953000192',
    nomeContratadoExecutante: blank ? '' : 'HOSPITAL PALMAS MEDICAL LTDA',
    codigoCnes: '',
    tipoAtendimento: blank ? '' : '04',
    indicacaoAcidente: blank ? '' : '9',
    tipoConsulta: blank ? '' : '1',
    motivoEncerramento: '',
    regimeAtendimento: blank ? '' : '01',
    saudeOcupacional: '',
    procedimentosExecutados: executados,
    profissionaisExecutantes: [emptyProfRow(), emptyProfRow(), emptyProfRow(), emptyProfRow()],
    observacao: blank
      ? ''
      : 'Atendimento ABRAMGE — Elegibilidade consultada no portal da administradora (não emite autorização prévia para consulta PS).',
    totalProcedimentos: '',
    totalTaxasAlugueis: '',
    totalMateriais: '',
    totalOpme: '',
    totalMedicamentos: '',
    totalGasesMedicinais: '',
    totalGeral: ''
  };
}

function parseBRL(val: string): number {
  if (!val) return 0;
  const cleaned = val.replace(/^R\$\s*/i, '').replace(/\./g, '').replace(',', '.').trim();
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function formatBRLNoSymbol(n: number): string {
  if (!n) return '';
  return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Sub-componente: Folha Oficial TISS SP/SADT (A4 Paisagem)
const GuiaSadtDocumentSheet: React.FC<{ data: GuiaSadtFormData; planDisplayName: string }> = ({
  data,
  planDisplayName
}) => {
  return (
    <div className="sadt-sheet bg-white text-black font-sans select-text">
      {/* Cabeçalho Oficial */}
      <div className="grid grid-cols-12 items-center border-b border-black pb-1 mb-1">
        <div className="col-span-3 flex items-center gap-1.5">
          <div className="border border-black px-1.5 py-0.5 text-[8px] font-black leading-tight uppercase">
            HOSPITAL PALMAS MEDICAL
            <span className="block text-[6.5px] font-semibold normal-case text-slate-700">
              Kora Saúde • {planDisplayName}
            </span>
          </div>
        </div>
        <div className="col-span-6 text-center">
          <div className="text-[10.5px] font-black uppercase tracking-tight leading-tight">
            GUIA DE SERVIÇO PROFISSIONAL / SERVIÇO AUXILIAR DE
            <br />
            DIAGNÓSTICO E TERAPIA - SP/SADT
          </div>
        </div>
        <div className="col-span-3 flex flex-col items-end">
          <div className="w-full border border-black px-1.5 py-0.5">
            <div className="text-[6.5px] font-bold leading-none">2 - Nº Guia no Prestador</div>
            <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">
              {data.numeroGuiaPrestador}
            </div>
          </div>
        </div>
      </div>

      {/* Linha 1: Registro ANS + Nº Guia Principal */}
      <div className="grid grid-cols-12 gap-1 mb-1">
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">1 - Registro ANS</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.registroAns}</div>
        </div>
        <div className="col-span-5 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">3 - Número da Guia Principal</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.numeroGuiaPrincipal}</div>
        </div>
        <div className="col-span-5" />
      </div>

      {/* Linha 2: Data Autorização, Senha, Validade Senha, Nº Guia Operadora */}
      <div className="grid grid-cols-12 gap-1 mb-1">
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">4 - Data da Autorização</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">
            {data.dataAutorizacao || '__/__/____'}
          </div>
        </div>
        <div className="col-span-4 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">5 - Senha</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.senha}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">6 - Data de Validade da Senha</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">
            {data.dataValidadeSenha || '__/__/____'}
          </div>
        </div>
        <div className="col-span-4 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">7 - Número da Guia Atribuído pela Operadora</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.numeroGuiaOperadora}</div>
        </div>
      </div>

      {/* SEÇÃO: Dados do Beneficiário */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados do Beneficiário
      </div>
      <div className="grid grid-cols-12 gap-1 mb-0.5">
        <div className="col-span-3 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">8 - Número da Carteira</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.numeroCarteira}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">9 - Validade da Carteira</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">
            {data.validadeCarteira || '__/__/____'}
          </div>
        </div>
        <div className="col-span-5 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">89 - Nome Social</div>
          <div className="text-[9px] font-bold min-h-[12px] mt-0.5 uppercase">{data.nomeSocial}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">12 - Atendimento a RN</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[12px] mt-0.5">{data.atendimentoRn}</div>
        </div>
      </div>
      <div className="border border-black px-1 py-0.5 mb-1">
        <div className="text-[6.5px] font-bold leading-none">10 - Nome</div>
        <div className="text-[9.5px] font-bold min-h-[13px] mt-0.5 uppercase">{data.nomeBeneficiario}</div>
      </div>

      {/* SEÇÃO: Dados do Solicitante */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados do Solicitante
      </div>
      <div className="grid grid-cols-12 gap-1 mb-0.5">
        <div className="col-span-3 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">13 - Código na Operadora</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.codigoOperadoraSolicitante}</div>
        </div>
        <div className="col-span-9 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">14 - Nome do Contratado</div>
          <div className="text-[9px] font-bold min-h-[12px] mt-0.5 uppercase">{data.nomeContratadoSolicitante}</div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-1 mb-1">
        <div className="col-span-4 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">15 - Nome do Profissional Solicitante</div>
          <div className="text-[9px] font-bold min-h-[12px] mt-0.5 uppercase">{data.nomeProfissionalSolicitante}</div>
        </div>
        <div className="col-span-1 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">16 - Conselho</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5 uppercase">{data.conselhoProfissional}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">17 - Número no Conselho</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.numeroConselho}</div>
        </div>
        <div className="col-span-1 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">18 - UF</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5 uppercase">{data.ufConselho}</div>
        </div>
        <div className="col-span-1 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">19 - Código CBO</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.codigoCbo}</div>
        </div>
        <div className="col-span-3 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">20 - Assinatura do Profissional Solicitante</div>
          <div className="min-h-[12px] mt-0.5" />
        </div>
      </div>

      {/* SEÇÃO: Dados da Solicitação / Procedimentos ou Itens Assistenciais Solicitados */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados da Solicitação / Procedimentos ou Itens Assistenciais Solicitados
      </div>
      <div className="grid grid-cols-12 gap-1 mb-0.5">
        <div className="col-span-1 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">21 - Caráter</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[12px] mt-0.5 uppercase">{data.caraterAtendimento}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">22 - Data da Solicitação</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">
            {data.dataSolicitacao || '__/__/____'}
          </div>
        </div>
        <div className="col-span-7 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">23 - Indicação Clínica</div>
          <div className="text-[8.5px] font-semibold min-h-[12px] mt-0.5">{data.indicacaoClinica}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">90 - Indicador Cobertura Especial</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[12px] mt-0.5">{data.coberturaEspecial}</div>
        </div>
      </div>

      {/* Tabela de Procedimentos Solicitados (5 linhas) */}
      <table className="w-full border-collapse border border-black text-[7.5px] mb-1">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-black px-1 py-0.5 text-left w-[7%]">24-Tabela</th>
            <th className="border border-black px-1 py-0.5 text-left w-[16%]">25-Código do Procedimento ou Item Assistencial</th>
            <th className="border border-black px-1 py-0.5 text-left w-[61%]">26 - Descrição</th>
            <th className="border border-black px-1 py-0.5 text-center w-[8%]">27-Qtde. Solic.</th>
            <th className="border border-black px-1 py-0.5 text-center w-[8%]">28-Qtde. Aut.</th>
          </tr>
        </thead>
        <tbody>
          {data.procedimentosSolicitados.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-black px-1 py-0.5 font-mono font-bold h-[15px]">
                <span className="text-[6.5px] text-slate-600 mr-0.5">{idx + 1}-</span>
                {row.tabela}
              </td>
              <td className="border border-black px-1 py-0.5 font-mono font-bold">{row.codigo}</td>
              <td className="border border-black px-1 py-0.5 font-semibold uppercase">{row.descricao}</td>
              <td className="border border-black px-1 py-0.5 font-mono font-bold text-center">{row.qtdeSolic}</td>
              <td className="border border-black px-1 py-0.5 font-mono font-bold text-center">{row.qtdeAut}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SEÇÃO: Dados do Contratado Executante */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados do Contratado Executante
      </div>
      <div className="grid grid-cols-12 gap-1 mb-1">
        <div className="col-span-3 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">29 - Código na Operadora</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.codigoOperadoraExecutante}</div>
        </div>
        <div className="col-span-7 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">30 - Nome do Contratado</div>
          <div className="text-[9px] font-bold min-h-[12px] mt-0.5 uppercase">{data.nomeContratadoExecutante}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">31 - Código CNES</div>
          <div className="text-[9px] font-mono font-bold min-h-[12px] mt-0.5">{data.codigoCnes}</div>
        </div>
      </div>

      {/* SEÇÃO: Dados do Atendimento */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados do Atendimento
      </div>
      <div className="grid grid-cols-12 gap-1 mb-1">
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">32 - Tipo de Atendimento</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.tipoAtendimento}</div>
        </div>
        <div className="col-span-3 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">33 - Indicação de Acidente (acidente ou doença relacionada)</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.indicacaoAcidente}</div>
        </div>
        <div className="col-span-1 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">34 - Tipo Consulta</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.tipoConsulta}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">35 - Motivo de Encerramento</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.motivoEncerramento}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">91 - Regime de Atendimento</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.regimeAtendimento}</div>
        </div>
        <div className="col-span-2 border border-black px-1 py-0.5">
          <div className="text-[6px] font-bold leading-none">92 - Saúde Ocupacional</div>
          <div className="text-[9px] font-mono font-bold text-center min-h-[11px] mt-0.5">{data.saudeOcupacional}</div>
        </div>
      </div>

      {/* SEÇÃO: Dados da Execução / Procedimentos e Exames Realizados */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Dados da Execução / Procedimentos e Exames Realizados
      </div>
      <table className="w-full border-collapse border border-black text-[7px] mb-1">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-black px-1 py-0.5 text-left w-[9%]">36-Data</th>
            <th className="border border-black px-1 py-0.5 text-center w-[5.5%]">37-Hora Ini.</th>
            <th className="border border-black px-1 py-0.5 text-center w-[5.5%]">38-Hora Fin.</th>
            <th className="border border-black px-1 py-0.5 text-center w-[4.5%]">39-Tab.</th>
            <th className="border border-black px-1 py-0.5 text-left w-[10.5%]">40-Código Proced.</th>
            <th className="border border-black px-1 py-0.5 text-left w-[30%]">41-Descrição</th>
            <th className="border border-black px-1 py-0.5 text-center w-[4.5%]">42-Qtde.</th>
            <th className="border border-black px-1 py-0.5 text-center w-[3.5%]">43-Via</th>
            <th className="border border-black px-1 py-0.5 text-center w-[3.5%]">44-Tec.</th>
            <th className="border border-black px-1 py-0.5 text-center w-[5.5%]">45-Fator</th>
            <th className="border border-black px-1 py-0.5 text-right w-[9%]">46-Valor Unit.(R$)</th>
            <th className="border border-black px-1 py-0.5 text-right w-[9%]">47-Valor Total(R$)</th>
          </tr>
        </thead>
        <tbody>
          {data.procedimentosExecutados.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-black px-1 py-0.5 font-mono font-bold h-[14px]">
                <span className="text-[6px] text-slate-600 mr-0.5">{idx + 1}-</span>
                {row.data}
              </td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center">{row.horaInicial}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center">{row.horaFinal}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center font-bold">{row.tabela}</td>
              <td className="border border-black px-1 py-0.5 font-mono font-bold">{row.codigo}</td>
              <td className="border border-black px-1 py-0.5 font-semibold uppercase">{row.descricao}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center font-bold">{row.qtde}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center">{row.via}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center">{row.tec}</td>
              <td className="border border-black px-0.5 py-0.5 font-mono text-center">{row.fator}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-right">{row.valorUnitario}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-right font-bold">{row.valorTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SEÇÃO: Identificação do(s) Profissional(is) Executante(s) */}
      <div className="bg-slate-300 border border-black px-1.5 py-0.5 text-[7.5px] font-black uppercase leading-none mb-0.5">
        Identificação do(s) Profissional(is) Executante(s)
      </div>
      <table className="w-full border-collapse border border-black text-[7px] mb-1">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-black px-1 py-0.5 text-center w-[6%]">48-Seq.Ref</th>
            <th className="border border-black px-1 py-0.5 text-center w-[7%]">49-Grau Part.</th>
            <th className="border border-black px-1 py-0.5 text-left w-[17%]">50-Código na Operadora/CPF</th>
            <th className="border border-black px-1 py-0.5 text-left w-[36%]">51-Nome do Profissional</th>
            <th className="border border-black px-1 py-0.5 text-center w-[8%]">52-Conselho</th>
            <th className="border border-black px-1 py-0.5 text-left w-[12%]">53-Número no Conselho</th>
            <th className="border border-black px-1 py-0.5 text-center w-[5%]">54-UF</th>
            <th className="border border-black px-1 py-0.5 text-center w-[9%]">55-Código CBO</th>
          </tr>
        </thead>
        <tbody>
          {data.profissionaisExecutantes.map((prof, idx) => (
            <tr key={idx}>
              <td className="border border-black px-1 py-0.5 font-mono text-center h-[13px]">{prof.seqRef}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-center">{prof.grauPart}</td>
              <td className="border border-black px-1 py-0.5 font-mono">{prof.codigoCpf}</td>
              <td className="border border-black px-1 py-0.5 font-semibold uppercase">{prof.nome}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-center uppercase">{prof.conselho}</td>
              <td className="border border-black px-1 py-0.5 font-mono">{prof.numeroConselho}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-center uppercase">{prof.uf}</td>
              <td className="border border-black px-1 py-0.5 font-mono text-center">{prof.cbo}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SEÇÃO: 56-Data de Realização de Procedimentos em Série / 57-Assinatura */}
      <div className="border border-black mb-1">
        <div className="bg-slate-200 border-b border-black px-1.5 py-0.5 text-[6.5px] font-bold leading-none">
          56 - Data de Realização de Procedimentos em Série &nbsp;&nbsp;&nbsp;&nbsp; 57 - Assinatura do Beneficiário ou Responsável
        </div>
        <div className="grid grid-cols-5 gap-x-2 gap-y-1 p-1 text-[6.5px] font-mono">
          {[1, 3, 5, 7, 9, 2, 4, 6, 8, 10].map(num => (
            <div key={num} className="flex items-end gap-1">
              <span className="font-bold">{num}-</span>
              <span className="whitespace-nowrap">__|__|____</span>
              <span className="flex-1 border-b border-black mb-0.5" />
            </div>
          ))}
        </div>
      </div>

      {/* SEÇÃO: 58-Observação / Justificativa */}
      <div className="border border-black mb-1">
        <div className="bg-slate-200 border-b border-black px-1.5 py-0.5 text-[6.5px] font-bold leading-none">
          58 - Observação / Justificativa
        </div>
        <div className="px-1.5 py-1 text-[8px] font-medium min-h-[24px] leading-snug whitespace-pre-wrap">
          {data.observacao}
        </div>
      </div>

      {/* SEÇÃO: Totais (59 a 65) */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {[
          { label: '59 - Total de Procedimentos (R$)', value: data.totalProcedimentos },
          { label: '60 - Total de Taxas e Aluguéis (R$)', value: data.totalTaxasAlugueis },
          { label: '61 - Total de Materiais (R$)', value: data.totalMateriais },
          { label: '62 - Total de OPME (R$)', value: data.totalOpme },
          { label: '63 - Total de Medicamentos (R$)', value: data.totalMedicamentos },
          { label: '64 - Total de Gases Medicinais (R$)', value: data.totalGasesMedicinais },
          { label: '65 - Total Geral (R$)', value: data.totalGeral }
        ].map((tot, idx) => (
          <div key={idx} className="border border-black px-1 py-0.5">
            <div className="text-[5.8px] font-bold leading-tight">{tot.label}</div>
            <div className="text-[8.5px] font-mono font-bold text-right min-h-[12px] mt-0.5">
              {tot.value}
            </div>
          </div>
        ))}
      </div>

      {/* SEÇÃO: Assinaturas (66, 67, 68) */}
      <div className="grid grid-cols-3 gap-1 mb-1">
        <div className="border border-black px-1.5 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">66 - Assinatura do Responsável pela Autorização</div>
          <div className="min-h-[20px]" />
        </div>
        <div className="border border-black px-1.5 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">67 - Assinatura do Beneficiário ou Responsável</div>
          <div className="min-h-[20px]" />
        </div>
        <div className="border border-black px-1.5 py-0.5">
          <div className="text-[6.5px] font-bold leading-none">68 - Assinatura do Contratado</div>
          <div className="min-h-[20px]" />
        </div>
      </div>

      {/* Rodapé Oficial TISS */}
      <div className="flex items-center justify-between text-[7.5px] font-semibold pt-0.5">
        <span>Padrão TISS - Componente de Conteúdo e Estrutura - Novembro/2022</span>
        <span className="font-mono font-bold">423</span>
      </div>
    </div>
  );
};

export const GuiaSadtPanel: React.FC<GuiaSadtPanelProps> = ({ planDisplayName, context }) => {
  const [innerTab, setInnerTab] = useState<'preencher' | 'visualizar'>('preencher');
  const [formData, setFormData] = useState<GuiaSadtFormData>(() => createInitialFormData(context, false));
  const [printBlankMode, setPrintBlankMode] = useState<boolean>(false);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const blankFormData = useMemo(() => createInitialFormData(context, true), [context]);

  const updateField = <K extends keyof GuiaSadtFormData>(field: K, value: GuiaSadtFormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateSolicRow = (idx: number, field: keyof ProcSolicitadoRow, value: string) => {
    setFormData(prev => {
      const next = [...prev.procedimentosSolicitados];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, procedimentosSolicitados: next };
    });
  };

  const updateExecRow = (idx: number, field: keyof ProcExecutadoRow, value: string) => {
    setFormData(prev => {
      const next = [...prev.procedimentosExecutados];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, procedimentosExecutados: next };
    });
  };

  const updateProfRow = (idx: number, field: keyof ProfissionalExecutanteRow, value: string) => {
    setFormData(prev => {
      const next = [...prev.profissionaisExecutantes];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, profissionaisExecutantes: next };
    });
  };

  const handleCopySolicitadosParaExecucao = () => {
    const today = getTodayBR();
    const nowTime = getNowTimeBR();
    setFormData(prev => ({
      ...prev,
      procedimentosExecutados: prev.procedimentosSolicitados.map((sol, idx) => {
        const existing = prev.procedimentosExecutados[idx] || emptyExecRow();
        if (!sol.codigo && !sol.descricao) return existing;
        return {
          ...existing,
          data: existing.data || prev.dataSolicitacao || today,
          horaInicial: existing.horaInicial || nowTime,
          tabela: sol.tabela || '22',
          codigo: sol.codigo,
          descricao: sol.descricao,
          qtde: sol.qtdeAut || sol.qtdeSolic || '01'
        };
      })
    }));
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 1800);
  };

  const handleRecalcTotalGeral = () => {
    const sumExec = formData.procedimentosExecutados.reduce((acc, r) => acc + parseBRL(r.valorTotal), 0);
    const totalProc = sumExec > 0 ? formatBRLNoSymbol(sumExec) : formData.totalProcedimentos;
    const total =
      parseBRL(totalProc) +
      parseBRL(formData.totalTaxasAlugueis) +
      parseBRL(formData.totalMateriais) +
      parseBRL(formData.totalOpme) +
      parseBRL(formData.totalMedicamentos) +
      parseBRL(formData.totalGasesMedicinais);
    setFormData(prev => ({
      ...prev,
      totalProcedimentos: totalProc,
      totalGeral: total > 0 ? formatBRLNoSymbol(total) : ''
    }));
  };

  const handleApplyPsPreset = () => {
    setFormData(prev => ({
      ...prev,
      caraterAtendimento: 'U',
      dataSolicitacao: getTodayBR(),
      tipoAtendimento: '04',
      indicacaoAcidente: '9',
      tipoConsulta: '1',
      regimeAtendimento: '01',
      procedimentosSolicitados: [
        {
          tabela: '22',
          codigo: '10101039',
          descricao: 'CONSULTA EM PRONTO SOCORRO',
          qtdeSolic: '01',
          qtdeAut: ''
        },
        ...prev.procedimentosSolicitados.slice(1)
      ],
      procedimentosExecutados: [
        {
          ...prev.procedimentosExecutados[0],
          data: getTodayBR(),
          horaInicial: getNowTimeBR(),
          tabela: '22',
          codigo: '10101039',
          descricao: 'CONSULTA EM PRONTO SOCORRO',
          qtde: '01'
        },
        ...prev.procedimentosExecutados.slice(1)
      ]
    }));
  };

  const handleClearPatient = () => {
    setFormData(createInitialFormData(context, false));
  };

  const handlePrintFilled = () => {
    setPrintBlankMode(false);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handlePrintBlank = () => {
    setPrintBlankMode(true);
    setTimeout(() => {
      window.print();
      setTimeout(() => setPrintBlankMode(false), 500);
    }, 100);
  };

  const isAbramge = planDisplayName.toUpperCase().includes('ABRAMGE');

  return (
    <div className="space-y-4">
      {/* CSS Exclusivo de Impressão A4 Paisagem para a Guia SP/SADT */}
      <style>{`
        @media screen {
          .guia-sadt-print-only {
            display: none !important;
          }
        }
        @media print {
          @page {
            size: A4 landscape !important;
            margin: 5mm 6mm !important;
          }
          body * {
            visibility: hidden !important;
          }
          .guia-sadt-print-only,
          .guia-sadt-print-only * {
            visibility: visible !important;
          }
          .guia-sadt-print-only {
            display: block !important;
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 285mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .guia-sadt-print-only table,
          .guia-sadt-print-only tr,
          .guia-sadt-print-only th,
          .guia-sadt-print-only td {
            border-color: #000000 !important;
          }
        }
      `}</style>

      {/* Folha Oculta na Tela / Exclusiva para Impressão A4 Paisagem */}
      <div className="guia-sadt-print-only">
        <GuiaSadtDocumentSheet
          data={printBlankMode ? blankFormData : formData}
          planDisplayName={planDisplayName}
        />
      </div>

      {/* Barra Superior de Navegação Interna & Ações da Guia SADT */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0E7B86]/10 border border-[#0E7B86]/25 text-[#0E7B86] flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#0E7B86] text-white text-[10px] font-black uppercase tracking-wider">
                  Padrão TISS • SP/SADT
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {planDisplayName} • {context === 'ps' ? 'Pronto-Socorro' : 'Internação'}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-black text-slate-900 m-0 mt-1">
                Guia de Serviço Profissional / SADT — Preenchimento e Impressão
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-medium m-0 mt-0.5">
                {isAbramge
                  ? 'Conforme POP ABRAMGE (Obs 4): preencher a Guia TISS SP/SADT com o código 10101039 (Consulta em Pronto Socorro) e colher assinatura do beneficiário.'
                  : 'Preencha os dados do paciente e dos procedimentos na aba abaixo e imprima diretamente no formato oficial A4 Paisagem.'}
              </p>
            </div>
          </div>

          {/* Botões de Impressão e PDF Original */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintFilled}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E7B86] hover:bg-[#095962] text-white text-xs sm:text-sm font-black shadow-xs transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Guia SADT</span>
            </button>

            <button
              type="button"
              onClick={handlePrintBlank}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold transition-all cursor-pointer"
              title="Imprimir Guia TISS SP/SADT em branco para preenchimento manual"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>Imprimir em Branco</span>
            </button>

            <a
              href="/assets/aistudio/Guia_SADT_Consulta_em_Pronto_Socorro_5105e643.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0E7B86] border border-[#0E7B86]/30 text-xs sm:text-sm font-bold transition-all"
              title="Abrir PDF original da Guia SP/SADT"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>PDF Guia</span>
            </a>

            {isAbramge && (
              <a
                href="/assets/aistudio/ABRAMGE_POP__1__fc007380.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#A7194D] border border-rose-200 text-xs sm:text-sm font-bold transition-all"
                title="Abrir PDF original do POP ABRAMGE"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>POP ABRAMGE PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* Sub-Abas Internas do Documento: Preencher Dados vs Prévia do Documento */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="inline-flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setInnerTab('preencher')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all cursor-pointer ${
                innerTab === 'preencher'
                  ? 'bg-white text-[#0E7B86] shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>Preencher Dados do Paciente</span>
            </button>

            <button
              type="button"
              onClick={() => setInnerTab('visualizar')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-black transition-all cursor-pointer ${
                innerTab === 'visualizar'
                  ? 'bg-white text-[#0E7B86] shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Visualizar Documento (Prévia A4)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleApplyPsPreset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-[#0E7B86] border border-teal-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Padrão Consulta PS (10101039)</span>
            </button>

            <button
              type="button"
              onClick={handleClearPatient}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-[#A7194D] border border-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Novo Paciente / Limpar</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SUB-ABA 1: FORMULÁRIO PARA PREENCHER OS DADOS DO PACIENTE E GUIA  */}
      {/* ================================================================= */}
      {innerTab === 'preencher' && (
        <div className="space-y-4 print:hidden">
          {/* Bloco 1: Dados do Beneficiário (Prioridade no balcão) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <User className="w-4 h-4 text-[#0E7B86]" />
              <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                1. Dados do Beneficiário (Paciente)
              </h5>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
              <div className="md:col-span-6">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  10 - Nome Completo do Paciente *
                </label>
                <input
                  type="text"
                  value={formData.nomeBeneficiario}
                  onChange={e => updateField('nomeBeneficiario', e.target.value)}
                  placeholder="Digite o nome completo conforme documento"
                  className="w-full px-3.5 py-2.5 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  8 - Número da Carteira *
                </label>
                <input
                  type="text"
                  value={formData.numeroCarteira}
                  onChange={e => updateField('numeroCarteira', e.target.value)}
                  placeholder="Nº da carteirinha"
                  className="w-full px-3.5 py-2.5 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  9 - Validade da Carteira
                </label>
                <input
                  type="text"
                  value={formData.validadeCarteira}
                  onChange={e => updateField('validadeCarteira', e.target.value)}
                  placeholder="DD/MM/AAAA"
                  className="w-full px-3.5 py-2.5 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                />
              </div>

              <div className="md:col-span-8">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  89 - Nome Social (Opcional)
                </label>
                <input
                  type="text"
                  value={formData.nomeSocial}
                  onChange={e => updateField('nomeSocial', e.target.value)}
                  placeholder="Se aplicável"
                  className="w-full px-3.5 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  12 - Atendimento a RN (Recém-Nascido)
                </label>
                <select
                  value={formData.atendimentoRn}
                  onChange={e => updateField('atendimentoRn', e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                >
                  <option value="N">N - Não</option>
                  <option value="S">S - Sim</option>
                  <option value="">Em branco</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bloco 2: Dados da Guia & Autorização */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <ClipboardList className="w-4 h-4 text-[#0E7B86]" />
              <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                2. Identificação da Guia &amp; Autorização (Campos 1 a 7)
              </h5>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  1 - Registro ANS
                </label>
                <input
                  type="text"
                  value={formData.registroAns}
                  onChange={e => updateField('registroAns', e.target.value)}
                  placeholder="6 dígitos"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  2 - Nº Guia no Prestador
                </label>
                <input
                  type="text"
                  value={formData.numeroGuiaPrestador}
                  onChange={e => updateField('numeroGuiaPrestador', e.target.value)}
                  placeholder="Nº atendimento / Tasy"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  3 - Nº Guia Principal
                </label>
                <input
                  type="text"
                  value={formData.numeroGuiaPrincipal}
                  onChange={e => updateField('numeroGuiaPrincipal', e.target.value)}
                  placeholder="Opcional"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  7 - Nº Guia Operadora
                </label>
                <input
                  type="text"
                  value={formData.numeroGuiaOperadora}
                  onChange={e => updateField('numeroGuiaOperadora', e.target.value)}
                  placeholder="Se informado"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  4 - Data da Autorização
                </label>
                <input
                  type="text"
                  value={formData.dataAutorizacao}
                  onChange={e => updateField('dataAutorizacao', e.target.value)}
                  placeholder="DD/MM/AAAA"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  5 - Senha / Protocolo de Elegibilidade
                </label>
                <input
                  type="text"
                  value={formData.senha}
                  onChange={e => updateField('senha', e.target.value)}
                  placeholder="Nº da senha ou protocolo de elegibilidade"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  6 - Data Validade Senha
                </label>
                <input
                  type="text"
                  value={formData.dataValidadeSenha}
                  onChange={e => updateField('dataValidadeSenha', e.target.value)}
                  placeholder="DD/MM/AAAA"
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Bloco 3: Dados do Solicitante & Atendimento */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Stethoscope className="w-4 h-4 text-[#0E7B86]" />
                <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                  3. Dados do Solicitante (Campos 13 a 19)
                </h5>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    13 - Código / CNPJ
                  </label>
                  <input
                    type="text"
                    value={formData.codigoOperadoraSolicitante}
                    onChange={e => updateField('codigoOperadoraSolicitante', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-7">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    14 - Nome do Contratado
                  </label>
                  <input
                    type="text"
                    value={formData.nomeContratadoSolicitante}
                    onChange={e => updateField('nomeContratadoSolicitante', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-12">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    15 - Nome do Profissional Solicitante (Médico)
                  </label>
                  <input
                    type="text"
                    value={formData.nomeProfissionalSolicitante}
                    onChange={e => updateField('nomeProfissionalSolicitante', e.target.value)}
                    placeholder="Nome do médico plantonista / solicitante"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    16 - Conselho
                  </label>
                  <input
                    type="text"
                    value={formData.conselhoProfissional}
                    onChange={e => updateField('conselhoProfissional', e.target.value)}
                    placeholder="CRM"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-bold uppercase"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    17 - Nº no Conselho
                  </label>
                  <input
                    type="text"
                    value={formData.numeroConselho}
                    onChange={e => updateField('numeroConselho', e.target.value)}
                    placeholder="Nº CRM"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-bold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    18 - UF
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    value={formData.ufConselho}
                    onChange={e => updateField('ufConselho', e.target.value.toUpperCase())}
                    placeholder="TO"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-bold uppercase"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    19 - CBO
                  </label>
                  <input
                    type="text"
                    value={formData.codigoCbo}
                    onChange={e => updateField('codigoCbo', e.target.value)}
                    placeholder="225125"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Building2 className="w-4 h-4 text-[#0E7B86]" />
                <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                  4. Executante &amp; Dados do Atendimento (Campos 21 a 35)
                </h5>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    29 - Cód. Executante
                  </label>
                  <input
                    type="text"
                    value={formData.codigoOperadoraExecutante}
                    onChange={e => updateField('codigoOperadoraExecutante', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    30 - Contratado Executante
                  </label>
                  <input
                    type="text"
                    value={formData.nomeContratadoExecutante}
                    onChange={e => updateField('nomeContratadoExecutante', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    31 - CNES
                  </label>
                  <input
                    type="text"
                    value={formData.codigoCnes}
                    onChange={e => updateField('codigoCnes', e.target.value)}
                    placeholder="7 dígitos"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    21 - Caráter
                  </label>
                  <select
                    value={formData.caraterAtendimento}
                    onChange={e => updateField('caraterAtendimento', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold"
                  >
                    <option value="U">U - Urgência/Emergência</option>
                    <option value="E">E - Eletivo</option>
                    <option value="">Em branco</option>
                  </select>
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    22 - Data Solicitação
                  </label>
                  <input
                    type="text"
                    value={formData.dataSolicitacao}
                    onChange={e => updateField('dataSolicitacao', e.target.value)}
                    placeholder="DD/MM/AAAA"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    32 - Tipo Atendimento
                  </label>
                  <select
                    value={formData.tipoAtendimento}
                    onChange={e => updateField('tipoAtendimento', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold"
                  >
                    <option value="04">04 - Consulta</option>
                    <option value="05">05 - Exame</option>
                    <option value="03">03 - Outras Terapias</option>
                    <option value="07">07 - Internação</option>
                    <option value="">Em branco</option>
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    33 - Ind. Acidente
                  </label>
                  <select
                    value={formData.indicacaoAcidente}
                    onChange={e => updateField('indicacaoAcidente', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold"
                  >
                    <option value="9">9 - Não Acidente</option>
                    <option value="0">0 - Trabalho</option>
                    <option value="1">1 - Trânsito</option>
                    <option value="2">2 - Outros</option>
                    <option value="">Em branco</option>
                  </select>
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    34 - Tipo Consulta
                  </label>
                  <select
                    value={formData.tipoConsulta}
                    onChange={e => updateField('tipoConsulta', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold"
                  >
                    <option value="1">1 - Primeira</option>
                    <option value="2">2 - Retorno</option>
                    <option value="3">3 - Pré-Natal</option>
                    <option value="4">4 - Por Encaminhamento</option>
                    <option value="">Em branco</option>
                  </select>
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    91 - Regime Atend.
                  </label>
                  <select
                    value={formData.regimeAtendimento}
                    onChange={e => updateField('regimeAtendimento', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-bold"
                  >
                    <option value="01">01 - Ambulatorial</option>
                    <option value="02">02 - Domiciliar</option>
                    <option value="03">03 - Internação</option>
                    <option value="04">04 - Pronto-Socorro</option>
                    <option value="">Em branco</option>
                  </select>
                </div>

                <div className="sm:col-span-12">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    23 - Indicação Clínica
                  </label>
                  <input
                    type="text"
                    value={formData.indicacaoClinica}
                    onChange={e => updateField('indicacaoClinica', e.target.value)}
                    placeholder="Queixa principal / CID / justificativa clínica"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bloco 4: Procedimentos Solicitados (5 linhas) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                5. Procedimentos ou Itens Assistenciais Solicitados (Campos 24 a 28)
              </h5>
              <button
                type="button"
                onClick={handleCopySolicitadosParaExecucao}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E7B86]/10 hover:bg-[#0E7B86]/20 text-[#0E7B86] text-xs font-black transition-colors cursor-pointer"
              >
                {copiedNotice ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copiado para Execução!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Replicar para Quadro de Execução</span>
                  </>
                )}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-black uppercase">
                    <th className="py-2 px-2 w-10">#</th>
                    <th className="py-2 px-2 w-20">24-Tab.</th>
                    <th className="py-2 px-2 w-36">25-Código TUSS</th>
                    <th className="py-2 px-2">26-Descrição do Procedimento</th>
                    <th className="py-2 px-2 w-24">27-Qt. Sol.</th>
                    <th className="py-2 px-2 w-24">28-Qt. Aut.</th>
                    <th className="py-2 px-2 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {formData.procedimentosSolicitados.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-1.5 px-2 font-mono font-bold text-slate-400">{idx + 1}</td>
                      <td className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row.tabela}
                          onChange={e => updateSolicRow(idx, 'tabela', e.target.value)}
                          placeholder="22"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono font-bold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row.codigo}
                          onChange={e => updateSolicRow(idx, 'codigo', e.target.value)}
                          placeholder="10101039"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono font-bold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row.descricao}
                          onChange={e => updateSolicRow(idx, 'descricao', e.target.value)}
                          placeholder="Descrição do procedimento / exame"
                          className="w-full px-2.5 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-semibold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row.qtdeSolic}
                          onChange={e => updateSolicRow(idx, 'qtdeSolic', e.target.value)}
                          placeholder="01"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-center font-bold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row.qtdeAut}
                          onChange={e => updateSolicRow(idx, 'qtdeAut', e.target.value)}
                          placeholder="01"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-center font-bold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1 text-center">
                        {(row.codigo || row.descricao) && (
                          <button
                            type="button"
                            onClick={() => {
                              setFormData(prev => {
                                const next = [...prev.procedimentosSolicitados];
                                next[idx] = emptySolicRow();
                                return { ...prev, procedimentosSolicitados: next };
                              });
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Limpar linha"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bloco 5: Execução / Procedimentos Realizados (5 linhas) */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                6. Dados da Execução / Procedimentos Realizados (Campos 36 a 47)
              </h5>
              <span className="text-xs font-semibold text-slate-500">
                Preencha se desejar os valores e horários impressos na guia
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-black uppercase">
                    <th className="py-2 px-1.5 w-28">36-Data</th>
                    <th className="py-2 px-1.5 w-20">37-H.Ini</th>
                    <th className="py-2 px-1.5 w-20">38-H.Fin</th>
                    <th className="py-2 px-1.5 w-14">39-Tab</th>
                    <th className="py-2 px-1.5 w-28">40-Código</th>
                    <th className="py-2 px-1.5">41-Descrição</th>
                    <th className="py-2 px-1.5 w-14">42-Qt</th>
                    <th className="py-2 px-1.5 w-24">46-Vlr Unit</th>
                    <th className="py-2 px-1.5 w-24">47-Vlr Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {formData.procedimentosExecutados.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.data}
                          onChange={e => updateExecRow(idx, 'data', e.target.value)}
                          placeholder="DD/MM/AAAA"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.horaInicial}
                          onChange={e => updateExecRow(idx, 'horaInicial', e.target.value)}
                          placeholder="HH:MM"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.horaFinal}
                          onChange={e => updateExecRow(idx, 'horaFinal', e.target.value)}
                          placeholder="HH:MM"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.tabela}
                          onChange={e => updateExecRow(idx, 'tabela', e.target.value)}
                          placeholder="22"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.codigo}
                          onChange={e => updateExecRow(idx, 'codigo', e.target.value)}
                          placeholder="Código"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono font-bold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.descricao}
                          onChange={e => updateExecRow(idx, 'descricao', e.target.value)}
                          placeholder="Descrição"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-semibold text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.qtde}
                          onChange={e => updateExecRow(idx, 'qtde', e.target.value)}
                          placeholder="01"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-center text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.valorUnitario}
                          onChange={e => updateExecRow(idx, 'valorUnitario', e.target.value)}
                          placeholder="0,00"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-right text-xs"
                        />
                      </td>
                      <td className="py-1.5 px-1">
                        <input
                          type="text"
                          value={row.valorTotal}
                          onChange={e => updateExecRow(idx, 'valorTotal', e.target.value)}
                          placeholder="0,00"
                          className="w-full px-2 py-1.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg font-mono text-right font-bold text-xs"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bloco 6: Profissional Executante, Observação e Totais */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                  7. Profissional Executante &amp; Observações (Campos 48 a 58)
                </h5>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <div className="sm:col-span-6">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    51 - Nome do Profissional Executante
                  </label>
                  <input
                    type="text"
                    value={formData.profissionaisExecutantes[0].nome}
                    onChange={e => updateProfRow(0, 'nome', e.target.value)}
                    placeholder="Nome do profissional executante"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-semibold"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    50 - Cód./CPF
                  </label>
                  <input
                    type="text"
                    value={formData.profissionaisExecutantes[0].codigoCpf}
                    onChange={e => updateProfRow(0, 'codigoCpf', e.target.value)}
                    placeholder="CPF / Código"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    53 - Nº Conselho
                  </label>
                  <input
                    type="text"
                    value={formData.profissionaisExecutantes[0].numeroConselho}
                    onChange={e => updateProfRow(0, 'numeroConselho', e.target.value)}
                    placeholder="CRM"
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono"
                  />
                </div>

                <div className="sm:col-span-12 pt-1">
                  <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                    58 - Observação / Justificativa
                  </label>
                  <textarea
                    rows={3}
                    value={formData.observacao}
                    onChange={e => updateField('observacao', e.target.value)}
                    placeholder="Observações, justificativa clínica ou protocolo de elegibilidade"
                    className="w-full px-3.5 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0E7B86]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h5 className="text-sm font-black text-slate-900 uppercase tracking-wide m-0">
                  8. Totais da Guia (Campos 59 a 65 — Opcional)
                </h5>
                <button
                  type="button"
                  onClick={handleRecalcTotalGeral}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-[#0E7B86] text-xs font-bold cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Somar Total Geral</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { key: 'totalProcedimentos' as const, label: '59 - Procedimentos' },
                  { key: 'totalTaxasAlugueis' as const, label: '60 - Taxas/Aluguéis' },
                  { key: 'totalMateriais' as const, label: '61 - Materiais' },
                  { key: 'totalOpme' as const, label: '62 - OPME' },
                  { key: 'totalMedicamentos' as const, label: '63 - Medicamentos' },
                  { key: 'totalGasesMedicinais' as const, label: '64 - Gases Med.' }
                ].map(item => (
                  <div key={item.key}>
                    <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                      {item.label}
                    </label>
                    <input
                      type="text"
                      value={formData[item.key]}
                      onChange={e => updateField(item.key, e.target.value)}
                      placeholder="0,00"
                      className="w-full px-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-sm font-mono text-right"
                    />
                  </div>
                ))}
                <div className="col-span-2 sm:col-span-3">
                  <label className="block text-[11px] font-black text-[#0E7B86] uppercase mb-1">
                    65 - Total Geral (R$)
                  </label>
                  <input
                    type="text"
                    value={formData.totalGeral}
                    onChange={e => updateField('totalGeral', e.target.value)}
                    placeholder="0,00"
                    className="w-full px-3.5 py-2.5 bg-teal-50/50 focus:bg-white border border-[#0E7B86]/40 rounded-xl text-sm font-mono font-black text-right text-[#0E7B86]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Barra Inferior de Ação Rápida */}
          <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-semibold text-slate-200">
              Confira os dados preenchidos na prévia A4 ou imprima diretamente em folha A4 Paisagem.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setInnerTab('visualizar')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Eye className="w-4 h-4 text-teal-400" />
                <span>Visualizar Prévia A4</span>
              </button>
              <button
                type="button"
                onClick={handlePrintFilled}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#0E7B86] hover:bg-[#0b6872] text-white text-xs sm:text-sm font-black shadow-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Guia SADT</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-ABA 2: PRÉVIA FIEL DO DOCUMENTO OFICIAL TISS SP/SADT (A4)     */}
      {/* ================================================================= */}
      {innerTab === 'visualizar' && (
        <div className="space-y-3 print:hidden">
          <div className="bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-teal-950">
            <span>
              Prévia fiel do formulário oficial Padrão TISS SP/SADT (A4 Paisagem). Clique em <strong>Imprimir Guia SADT</strong> para gerar a folha pronta para assinatura.
            </span>
            <button
              type="button"
              onClick={() => setInnerTab('preencher')}
              className="inline-flex items-center gap-1 text-[#0E7B86] hover:underline font-black cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Voltar e Editar Dados</span>
            </button>
          </div>

          <div className="bg-slate-200/80 border border-slate-300 rounded-2xl p-4 sm:p-6 overflow-x-auto">
            <div className="bg-white shadow-lg border border-slate-300 p-5 mx-auto min-w-[980px] max-w-[1120px]">
              <GuiaSadtDocumentSheet data={formData} planDisplayName={planDisplayName} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
