import React, { useState, useMemo } from 'react';
import {
  CreditCard,
  Calculator,
  ShieldCheck,
  Image as ImageIcon,
  X,
  Copy,
  Check,
  ArrowRight,
  RotateCcw,
  User,
  Hash
} from 'lucide-react';

export interface InstallmentBracket {
  id: string;
  valorLabel: string;
  pagamentoLabel: string;
  aprovacao: string;
  min: number;
  max: number;
  maxInstallments: number;
}

export const PARCELAMENTO_INTERNACOES_DATA: InstallmentBracket[] = [
  {
    id: 'faixa-1',
    valorLabel: 'De R$ 0,01 até R$ 300,00',
    pagamentoLabel: '1x no crédito ou à vista (débito ou espécie)',
    aprovacao: 'Tesouraria Operacional',
    min: 0.01,
    max: 300.0,
    maxInstallments: 1
  },
  {
    id: 'faixa-2',
    valorLabel: 'De R$ 300,01 até R$ 700,00',
    pagamentoLabel: 'Até 3x',
    aprovacao: 'Tesouraria Operacional',
    min: 300.01,
    max: 700.0,
    maxInstallments: 3
  },
  {
    id: 'faixa-3',
    valorLabel: 'De R$ 700,01 até R$ 1.000,00',
    pagamentoLabel: 'Até 4x',
    aprovacao: 'Tesouraria Operacional',
    min: 700.01,
    max: 1000.0,
    maxInstallments: 4
  },
  {
    id: 'faixa-4',
    valorLabel: 'De R$ 1.000,01 até R$ 5.000,00',
    pagamentoLabel: 'Até 6x',
    aprovacao: 'Tesouraria Operacional',
    min: 1000.01,
    max: 5000.0,
    maxInstallments: 6
  },
  {
    id: 'faixa-5',
    valorLabel: 'De R$ 5.000,01 até R$ 7.000,00',
    pagamentoLabel: 'Até 7x',
    aprovacao: 'Tesouraria Operacional',
    min: 5000.01,
    max: 7000.0,
    maxInstallments: 7
  },
  {
    id: 'faixa-6',
    valorLabel: 'De R$ 7.000,01 até R$ 9.000,00',
    pagamentoLabel: 'Até 8x',
    aprovacao: 'Tesouraria Operacional',
    min: 7000.01,
    max: 9000.0,
    maxInstallments: 8
  },
  {
    id: 'faixa-7',
    valorLabel: 'De R$ 9.000,01 até R$ 10.000,00',
    pagamentoLabel: 'Até 9x',
    aprovacao: 'Tesouraria Operacional',
    min: 9000.01,
    max: 10000.0,
    maxInstallments: 9
  },
  {
    id: 'faixa-8',
    valorLabel: 'De R$ 10.000,01 até R$ 15.000,00',
    pagamentoLabel: 'Até 10x',
    aprovacao: 'Tesouraria Operacional',
    min: 10000.01,
    max: 15000.0,
    maxInstallments: 10
  },
  {
    id: 'faixa-9',
    valorLabel: 'Acima de R$ 15.000,01',
    pagamentoLabel: 'Até 12x',
    aprovacao: 'Tesouraria Operacional',
    min: 15000.01,
    max: Infinity,
    maxInstallments: 12
  }
];

interface ParcelamentoInternacoesPanelProps {
  cartTotal?: number;
  patientName?: string;
  onPatientNameChange?: (value: string) => void;
  attendanceNumber?: string;
  onAttendanceNumberChange?: (value: string) => void;
}

const formatCurrencyBRL = (val: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(val);

const parseCurrencyInput = (raw: string): number => {
  const cleaned = raw.trim().replace(/[^\d.,]/g, '');
  if (!cleaned) return 0;

  // Handle Brazilian format (e.g. 12.500,50 or 12500,50) and dot decimals (12500.50)
  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  let normalized = cleaned;
  if (hasComma && hasDot) {
    // Dot as thousand separator, comma as decimal separator
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (hasComma) {
    normalized = cleaned.replace(',', '.');
  } else if (hasDot) {
    const parts = cleaned.split('.');
    // If multiple dots or exactly 3 digits after last dot, treat as thousand separator
    if (parts.length > 2 || parts[parts.length - 1].length === 3) {
      normalized = cleaned.replace(/\./g, '');
    }
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export const ParcelamentoInternacoesPanel: React.FC<ParcelamentoInternacoesPanelProps> = ({
  cartTotal = 0,
  patientName: controlledPatientName,
  onPatientNameChange,
  attendanceNumber: controlledAttendanceNumber,
  onAttendanceNumberChange
}) => {
  const [amountInput, setAmountInput] = useState<string>('');
  const [localPatientName, setLocalPatientName] = useState<string>('');
  const [localAttendanceNumber, setLocalAttendanceNumber] = useState<string>('');
  const [isOriginalImageOpen, setIsOriginalImageOpen] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const patientName = controlledPatientName !== undefined ? controlledPatientName : localPatientName;
  const setPatientName = (val: string) => {
    if (onPatientNameChange) onPatientNameChange(val);
    else setLocalPatientName(val);
  };

  const attendanceNumber = controlledAttendanceNumber !== undefined ? controlledAttendanceNumber : localAttendanceNumber;
  const setAttendanceNumber = (val: string) => {
    if (onAttendanceNumberChange) onAttendanceNumberChange(val);
    else setLocalAttendanceNumber(val);
  };

  const numericAmount = useMemo(() => parseCurrencyInput(amountInput), [amountInput]);

  const matchedBracket = useMemo<InstallmentBracket | null>(() => {
    if (numericAmount <= 0) return null;
    return (
      PARCELAMENTO_INTERNACOES_DATA.find(
        (b) => numericAmount >= b.min && numericAmount <= b.max
      ) ||
      (numericAmount > 15000 ? PARCELAMENTO_INTERNACOES_DATA[PARCELAMENTO_INTERNACOES_DATA.length - 1] : PARCELAMENTO_INTERNACOES_DATA[0])
    );
  }, [numericAmount]);

  const handleUseCartTotal = () => {
    if (cartTotal > 0) {
      setAmountInput(
        cartTotal.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })
      );
    }
  };

  const handleCopySimulation = () => {
    if (!matchedBracket || numericAmount <= 0) return;

    const installmentVal = numericAmount / matchedBracket.maxInstallments;
    const summaryLines = ['*HOSPITAL PALMAS MEDICAL – PARCELAMENTO INTERNAÇÕES*'];
    if (patientName.trim()) summaryLines.push(`Paciente: ${patientName.trim()}`);
    if (attendanceNumber.trim()) summaryLines.push(`Atendimento: ${attendanceNumber.trim()}`);
    summaryLines.push(
      `Valor simulado: ${formatCurrencyBRL(numericAmount)}`,
      `Faixa: ${matchedBracket.valorLabel}`,
      `Condição de pagamento: ${matchedBracket.pagamentoLabel}`,
      matchedBracket.maxInstallments > 1
        ? `Parcela máxima (${matchedBracket.maxInstallments}x): ${formatCurrencyBRL(installmentVal)}`
        : `Pagamento único: ${formatCurrencyBRL(numericAmount)}`,
      `Aprovação: ${matchedBracket.aprovacao}`
    );

    navigator.clipboard.writeText(summaryLines.join('\n'));
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Quick Installment Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF7F8] border border-[#C4E5E8] text-[#0E7B86] flex items-center justify-center flex-shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 m-0">
                Simulador de Parcelamento de Internações
              </h3>
              <p className="text-xs text-slate-500 font-medium m-0">
                Informe o valor total da internação para identificar automaticamente a faixa e o número máximo de parcelas.
              </p>
            </div>
          </div>

          {cartTotal > 0 && (
            <button
              type="button"
              onClick={handleUseCartTotal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF2F6] hover:bg-[#FCE3EC] text-[#B01B52] border border-[#F7D0DF] text-xs font-black transition-colors cursor-pointer self-start sm:self-center whitespace-nowrap"
            >
              <span>Usar orçamento atual ({formatCurrencyBRL(cartTotal)})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Patient Registration Strip (Nome + Atendimento) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label
              htmlFor="parcelamento-paciente-input"
              className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1.5"
            >
              <User className="w-3.5 h-3.5 text-[#0E7B86]" />
              <span>Nome do Paciente</span>
            </label>
            <input
              id="parcelamento-paciente-input"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Ex.: Maria Aparecida da Silva"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-[#0E7B86] focus:bg-white outline-none transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="parcelamento-atendimento-input"
              className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1.5"
            >
              <Hash className="w-3.5 h-3.5 text-[#0E7B86]" />
              <span>Nº do Atendimento</span>
            </label>
            <input
              id="parcelamento-atendimento-input"
              type="text"
              value={attendanceNumber}
              onChange={(e) => setAttendanceNumber(e.target.value)}
              placeholder="Ex.: 123456"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-slate-900 focus:ring-2 focus:ring-[#0E7B86] focus:bg-white outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Input Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-2">
            <label
              htmlFor="parcelamento-valor-input"
              className="text-xs font-black uppercase tracking-wider text-slate-500"
            >
              Valor da Internação (R$)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">
                R$
              </span>
              <input
                id="parcelamento-valor-input"
                type="text"
                inputMode="decimal"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="Ex: 8.500,00"
                className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base font-mono font-black text-slate-900 focus:ring-2 focus:ring-[#0E7B86] focus:bg-white outline-none transition-all"
              />
              {amountInput && (
                <button
                  type="button"
                  onClick={() => setAmountInput('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
                  title="Limpar valor"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-7">
            {matchedBracket ? (
              <div className="h-full bg-[#EBF7F8]/70 border border-[#C4E5E8] rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    {(patientName.trim() || attendanceNumber.trim()) && (
                      <div className="flex items-center gap-2 flex-wrap text-xs font-bold text-slate-700 pb-0.5">
                        {patientName.trim() && (
                          <span className="bg-white border border-[#C4E5E8] px-2 py-0.5 rounded-md text-slate-900">
                            Paciente: {patientName.trim()}
                          </span>
                        )}
                        {attendanceNumber.trim() && (
                          <span className="bg-white border border-[#C4E5E8] px-2 py-0.5 rounded-md font-mono text-[#0E7B86]">
                            Atend.: {attendanceNumber.trim()}
                          </span>
                        )}
                      </div>
                    )}
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#0E7B86] block">
                      Condição Liberada • {matchedBracket.valorLabel}
                    </span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-xl sm:text-2xl font-black text-slate-900">
                        {matchedBracket.pagamentoLabel}
                      </span>
                      {matchedBracket.maxInstallments > 1 && (
                        <span className="text-sm font-mono font-black text-[#0E7B86]">
                          ({matchedBracket.maxInstallments}x de{' '}
                          {formatCurrencyBRL(numericAmount / matchedBracket.maxInstallments)})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <div className="text-left">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block leading-none">
                          Aprovação
                        </span>
                        <span className="text-xs font-black text-slate-800 leading-tight">
                          {matchedBracket.aprovacao}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySimulation}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0E7B86] hover:bg-[#095962] text-white text-xs font-bold transition-colors cursor-pointer"
                      title="Copiar resumo do parcelamento"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {matchedBracket.maxInstallments > 1 && (
                  <div className="pt-2.5 border-t border-[#C4E5E8]/80 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-600 mr-1">
                      Opções:
                    </span>
                    {Array.from({ length: matchedBracket.maxInstallments }, (_, i) => i + 1).map(
                      (parcelas) => (
                        <span
                          key={parcelas}
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                            parcelas === matchedBracket.maxInstallments
                              ? 'bg-[#0E7B86] text-white border-[#0E7B86]'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {parcelas}x {formatCurrencyBRL(numericAmount / parcelas)}
                        </span>
                      )
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4 flex items-center justify-center text-center">
                <p className="text-xs sm:text-sm font-medium text-slate-500 m-0">
                  Digite um valor ao lado para simular as parcelas e destacar a faixa correspondente na tabela abaixo.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Official Installment Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs">
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#095962] to-[#0E7B86] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-[#EBF7F8]" />
            <div>
              <h3 className="text-sm sm:text-base font-black uppercase tracking-wider m-0">
                Política de Parcelamento – Internações
              </h3>
              <p className="text-xs text-white/80 font-medium m-0">
                Regras oficiais por faixa de valor e alçada de aprovação
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full border border-white/20">
              {PARCELAMENTO_INTERNACOES_DATA.length} faixas
            </span>
            <button
              type="button"
              onClick={() => setIsOriginalImageOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/25 transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Tabela Original</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 text-xs sm:text-sm font-black">
                <th className="py-3.5 px-5 font-black text-center w-[38%] border-r border-slate-200/80">
                  Valor
                </th>
                <th className="py-3.5 px-5 font-black text-center w-[38%] border-r border-slate-200/80">
                  Pagamento
                </th>
                <th className="py-3.5 px-5 font-black text-center w-[24%]">
                  Aprovação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {PARCELAMENTO_INTERNACOES_DATA.map((bracket, idx) => {
                const isMatched = matchedBracket?.id === bracket.id;

                return (
                  <tr
                    key={bracket.id}
                    className={`transition-colors ${
                      isMatched
                        ? 'bg-[#EBF7F8] ring-1 ring-inset ring-[#0E7B86]/40'
                        : idx % 2 === 0
                        ? 'bg-white hover:bg-slate-50/80'
                        : 'bg-slate-50/40 hover:bg-slate-100/60'
                    }`}
                  >
                    <td className="py-3.5 px-5 text-center border-r border-slate-200/80">
                      <div className="inline-flex items-center justify-center gap-2 flex-wrap">
                        <span
                          className={`font-bold text-sm sm:text-base ${
                            isMatched ? 'text-[#095962]' : 'text-slate-900'
                          }`}
                        >
                          {bracket.valorLabel}
                        </span>
                        {isMatched && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-[#0E7B86] text-white px-2 py-0.5 rounded-full">
                            Faixa aplicável
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-center border-r border-slate-200/80">
                      <span
                        className={`inline-block font-extrabold text-sm sm:text-base ${
                          isMatched
                            ? 'text-[#0E7B86]'
                            : bracket.maxInstallments >= 10
                            ? 'text-[#B01B52]'
                            : 'text-slate-800'
                        }`}
                      >
                        {bracket.pagamentoLabel}
                      </span>
                    </td>

                    {idx === 0 && (
                      <td
                        rowSpan={PARCELAMENTO_INTERNACOES_DATA.length}
                        className="py-6 px-5 text-center align-middle bg-slate-50/70"
                      >
                        <div className="inline-flex flex-col items-center justify-center gap-2.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                          <div className="w-11 h-11 rounded-xl bg-[#EBF7F8] border border-[#C4E5E8] text-[#0E7B86] flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-sm sm:text-base font-black text-slate-900 block">
                              Tesouraria Operacional
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500 block">
                              Alçada válida para todas as faixas
                            </span>
                          </div>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lightbox Modal for Original Image */}
      {isOriginalImageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setIsOriginalImageOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-gradient-to-r from-[#095962] to-[#0E7B86] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                <span className="text-sm font-black uppercase tracking-wider">
                  Tabela Original – Parcelamento Internações
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOriginalImageOpen(false)}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                title="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-slate-900 flex items-center justify-center max-h-[80vh] overflow-auto">
              <img
                src="/assets/aistudio/PARCELAMENTOS_2cd71149.jpeg"
                alt="Tabela original de parcelamento de internações"
                className="max-w-full max-h-[72vh] object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
