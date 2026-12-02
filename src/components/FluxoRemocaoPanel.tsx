import React, { useMemo, useState } from 'react';
import {
  Ambulance,
  Baby,
  Building2,
  Check,
  Copy,
  AlertTriangle,
  ShieldCheck,
  UserCheck,
  ArrowRightLeft,
  Info
} from 'lucide-react';

interface FluxoRemocaoPanelProps {
  planDisplayName: string;
  context: 'ps' | 'internacao';
  query?: string;
}

const CARE_MED_PLANS = ['Servir', 'Geap', 'Cassi', 'Best Sênior', 'Particular'];
const LISS_CARE_PLANS = ['Bradesco', 'Geap', 'Postal Saúde', 'Cassi', 'TRE', 'Servir', 'Unimed', 'Particular'];

function normalizePlan(str: string): string {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
}

const FULL_PROTOCOL_COPY_TEXT = `FLUXO DE REMOÇÃO – AMBULÂNCIA

1. Do HPM para a UI ou UTI Adulto HST / Outros Hospitais e Clínicas:
Acionar Care Med:
- Convênios: Servir, Geap, Cassi, Best Sênior e Particular.
- Regra: Para os convênios credenciados com a Care Med e particular, acionar somente ela.
- A autorização e o faturamento são por conta da Care Med.

Acionar Liss Care:
- Convênios: Bradesco, Geap, Postal Saúde, Cassi, TRE, Servir, Unimed e Particular.
- Regra: A autorização e o faturamento são por conta da Liss Care.

2. Pacientes do HPM para a UTI Neo:
- Acionar unicamente a Care Med através do contrato com o HPM.

3. Pacientes SUS entre o HPM e HST ou outras clínicas:
- Colher autorização prévia do João ou da Priscila e acionar a Care Med.

4. Convênios Não Previstos:
- Acionar o convênio do paciente para aquisição do serviço ou informar ao paciente que não existe empresa credenciada em Palmas, ficando sob sua responsabilidade custear a remoção de forma particular.
- Sugestão: Oferecer os serviços da Care Med.`;

export const FluxoRemocaoPanel: React.FC<FluxoRemocaoPanelProps> = ({
  planDisplayName,
  context,
  query = ''
}) => {
  const [copied, setCopied] = useState(false);

  const planGuidance = useMemo(() => {
    const n = normalizePlan(planDisplayName);

    const isCareMed =
      n.includes('SERVIR') ||
      n.includes('GEAP') ||
      n.includes('CASSI') ||
      n.includes('BEST SENIOR') ||
      n.includes('BESTSENIOR') ||
      n.includes('PARTICULAR');

    const isLissOnly =
      !isCareMed &&
      (n.includes('BRADESCO') ||
        n.includes('POSTAL') ||
        n.includes('TRE') ||
        n.includes('UNIMED'));

    const isSus = n === 'SUS' || n.includes('SISTEMA UNICO DE SAUDE');

    if (isSus) {
      return {
        tone: 'amber' as const,
        badge: 'FLUXO SUS • AUTORIZAÇÃO PRÉVIA',
        title: `Diretriz para ${planDisplayName}: Autorização Prévia + Care Med`,
        description:
          'Para pacientes SUS entre o HPM e HST ou outras clínicas, colher autorização prévia do João ou da Priscila e acionar a Care Med.'
      };
    }

    if (isCareMed) {
      return {
        tone: 'teal' as const,
        badge: 'ACIONAR SOMENTE CARE MED',
        title: `Diretriz para ${planDisplayName}: Acionar Care Med`,
        description:
          'Convênio credenciado com a Care Med (ou Particular). Conforme regra oficial, acionar somente a Care Med — autorização e faturamento são por conta da Care Med. Para UTI Neo, acionar também unicamente a Care Med via contrato HPM.'
      };
    }

    if (isLissOnly) {
      return {
        tone: 'indigo' as const,
        badge: 'ACIONAR LISS CARE',
        title: `Diretriz para ${planDisplayName}: Acionar Liss Care`,
        description:
          'Para remoções do HPM para UI / UTI Adulto HST ou outros hospitais e clínicas, acionar a Liss Care (autorização e faturamento por conta da Liss Care). Exceção: para UTI Neo, acionar unicamente a Care Med pelo contrato com o HPM.'
      };
    }

    return {
      tone: 'rose' as const,
      badge: 'CONVÊNIO NÃO PREVISTO',
      title: `Diretriz para ${planDisplayName}: Acionar Operadora ou Particular`,
      description:
        'Convênio não listado entre os credenciados diretos. Acionar o convênio do paciente para aquisição do serviço ou informar que não existe empresa credenciada em Palmas, ficando sob responsabilidade do paciente custear a remoção particular (sugestão: oferecer a Care Med). Para UTI Neo, acionar unicamente a Care Med via contrato HPM.'
    };
  }, [planDisplayName]);

  const handleCopyProtocol = async () => {
    try {
      await navigator.clipboard.writeText(FULL_PROTOCOL_COPY_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const normalizedQuery = normalizePlan(query);
  const matchesFilter = (text: string) => {
    if (!normalizedQuery) return true;
    return normalizePlan(text).includes(normalizedQuery);
  };

  const showRule1 = matchesFilter(
    'Do HPM para a UI ou UTI Adulto HST Outros Hospitais e Clinicas Care Med Liss Care Servir Geap Cassi Best Senior Particular Bradesco Postal Saude TRE Unimed autorizacao faturamento'
  );
  const showRule2 = matchesFilter(
    'Pacientes do HPM para a UTI Neo Neonatal Care Med contrato HPM unicamente'
  );
  const showRule3 = matchesFilter(
    'Pacientes SUS entre o HPM e HST ou outras clinicas autorizacao previa Joao Priscila Care Med'
  );
  const showRule4 = matchesFilter(
    'Convenios Nao Previstos aquisicao servico empresa credenciada Palmas custear remocao particular sugestao oferecer Care Med'
  );

  const toneStyles = {
    teal: {
      wrapper: 'bg-teal-50/90 border-teal-200 text-teal-950',
      badge: 'bg-[#0E7B86] text-white',
      icon: 'bg-teal-100 text-[#0E7B86] border-teal-200'
    },
    indigo: {
      wrapper: 'bg-indigo-50/90 border-indigo-200 text-indigo-950',
      badge: 'bg-indigo-700 text-white',
      icon: 'bg-indigo-100 text-indigo-700 border-indigo-200'
    },
    amber: {
      wrapper: 'bg-amber-50/90 border-amber-200 text-amber-950',
      badge: 'bg-amber-600 text-white',
      icon: 'bg-amber-100 text-amber-700 border-amber-200'
    },
    rose: {
      wrapper: 'bg-rose-50/90 border-rose-200 text-rose-950',
      badge: 'bg-[#A7194D] text-white',
      icon: 'bg-rose-100 text-[#A7194D] border-rose-200'
    }
  }[planGuidance.tone];

  return (
    <div className="space-y-4">
      {/* Cabeçalho Institucional + Orientação Direta para o Plano Selecionado */}
      <div className={`rounded-2xl border p-4 sm:p-5 shadow-2xs ${toneStyles.wrapper}`}>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${toneStyles.icon}`}>
              <Ambulance className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider ${toneStyles.badge}`}>
                  {planGuidance.badge}
                </span>
                <span className="text-xs font-bold opacity-75">
                  {context === 'ps' ? 'POP Pronto-Socorro' : 'POP Internação'} • Fluxo de Remoção – Ambulância
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-black leading-snug m-0">
                {planGuidance.title}
              </h4>
              <p className="text-sm font-medium leading-relaxed opacity-90 m-0">
                {planGuidance.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyProtocol}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-800 border border-slate-200/90 text-xs font-black shadow-2xs transition-all cursor-pointer flex-shrink-0 self-start"
            title="Copiar fluxo completo de remoção"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Fluxo copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#0E7B86]" />
                <span>Copiar Fluxo</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 1. Do HPM para a UI ou UTI Adulto HST / Outros Hospitais e Clínicas */}
      {showRule1 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#0E7B86] text-white font-black text-sm flex items-center justify-center flex-shrink-0">
                1
              </span>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#0E7B86] block">
                  Transferência Adulto / Inter-Hospitalar
                </span>
                <h4 className="text-base sm:text-lg font-black text-slate-900 m-0">
                  Do HPM para a UI ou UTI Adulto HST / Outros Hospitais e Clínicas
                </h4>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
              <ArrowRightLeft className="w-3.5 h-3.5 text-[#0E7B86]" />
              HPM → UI / UTI Adulto HST / Outros
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Bloco Care Med */}
            <div className="rounded-xl border-2 border-teal-200/90 bg-teal-50/40 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#0E7B86]" />
                  <h5 className="text-base font-black text-teal-950 m-0">
                    Acionar Care Med
                  </h5>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-[#0E7B86] text-white text-[10px] font-black uppercase tracking-wide">
                  Prioridade Exclusiva
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-teal-800 block mb-1.5">
                  Convênios Credenciados:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CARE_MED_PLANS.map(plan => {
                    const isCurrent = normalizePlan(planDisplayName).includes(normalizePlan(plan));
                    return (
                      <span
                        key={plan}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                          isCurrent
                            ? 'bg-[#0E7B86] text-white border-[#0E7B86] shadow-2xs'
                            : 'bg-white text-teal-950 border-teal-200'
                        }`}
                      >
                        {plan}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-1 text-sm text-slate-800">
                <div className="p-3 rounded-xl bg-white border border-teal-200/80">
                  <strong className="text-[#0E7B86] font-black">Regra:</strong>{' '}
                  Para os convênios credenciados com a Care Med e particular, acionar <strong>somente ela</strong>.
                </div>
                <div className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-teal-950 px-1">
                  <Info className="w-4 h-4 text-[#0E7B86] flex-shrink-0 mt-0.5" />
                  <span>A autorização e o faturamento são por conta da Care Med.</span>
                </div>
              </div>
            </div>

            {/* Bloco Liss Care */}
            <div className="rounded-xl border-2 border-indigo-200/90 bg-indigo-50/40 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-700" />
                  <h5 className="text-base font-black text-indigo-950 m-0">
                    Acionar Liss Care
                  </h5>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-indigo-700 text-white text-[10px] font-black uppercase tracking-wide">
                  Credenciada
                </span>
              </div>

              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-indigo-800 block mb-1.5">
                  Convênios:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {LISS_CARE_PLANS.map(plan => {
                    const isCurrent = normalizePlan(planDisplayName).includes(normalizePlan(plan));
                    return (
                      <span
                        key={plan}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                          isCurrent
                            ? 'bg-indigo-700 text-white border-indigo-700 shadow-2xs'
                            : 'bg-white text-indigo-950 border-indigo-200'
                        }`}
                      >
                        {plan}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-1 text-sm text-slate-800">
                <div className="p-3 rounded-xl bg-white border border-indigo-200/80">
                  <strong className="text-indigo-700 font-black">Regra:</strong>{' '}
                  A autorização e o faturamento são por conta da Liss Care.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Regras 2, 3 e 4 em Grid Responsivo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 2. Pacientes do HPM para a UTI Neo */}
        {showRule2 && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-xl bg-sky-700 text-white font-black text-sm flex items-center justify-center">
                  2
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-black uppercase">
                  <Baby className="w-3.5 h-3.5" />
                  UTI Neonatal
                </span>
              </div>
              <h4 className="text-base font-black text-slate-900 m-0 leading-snug">
                Pacientes do HPM para a UTI Neo
              </h4>
              <p className="text-sm text-slate-700 font-semibold leading-relaxed m-0">
                Acionar <strong className="text-sky-900">unicamente a Care Med</strong> através do contrato com o HPM.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-xs font-bold text-sky-800">
              Empresa única autorizada: Care Med (Contrato HPM)
            </div>
          </div>
        )}

        {/* 3. Pacientes SUS entre o HPM e HST ou outras clínicas */}
        {showRule3 && (
          <div className="bg-white rounded-2xl border border-amber-200/90 p-5 shadow-xs flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-xl bg-amber-600 text-white font-black text-sm flex items-center justify-center">
                  3
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-black uppercase">
                  <UserCheck className="w-3.5 h-3.5" />
                  Pacientes SUS
                </span>
              </div>
              <h4 className="text-base font-black text-slate-900 m-0 leading-snug">
                Pacientes SUS entre o HPM e HST ou outras clínicas
              </h4>
              <p className="text-sm text-slate-700 font-semibold leading-relaxed m-0">
                Colher <strong className="text-amber-900">autorização prévia do João ou da Priscila</strong> e acionar a <strong className="text-amber-900">Care Med</strong>.
              </p>
            </div>
            <div className="pt-3 border-t border-amber-100 text-xs font-bold text-amber-800">
              Obrigatório: Autorização prévia (João ou Priscila)
            </div>
          </div>
        )}

        {/* 4. Convênios Não Previstos */}
        {showRule4 && (
          <div className="bg-white rounded-2xl border border-rose-200/90 p-5 shadow-xs flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#A7194D] text-white font-black text-sm flex items-center justify-center">
                  4
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-50 text-[#A7194D] border border-rose-200 text-[11px] font-black uppercase">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Não Previstos
                </span>
              </div>
              <h4 className="text-base font-black text-slate-900 m-0 leading-snug">
                Convênios Não Previstos
              </h4>
              <p className="text-sm text-slate-700 font-semibold leading-relaxed m-0">
                Acionar o convênio do paciente para aquisição do serviço ou informar ao paciente que não existe empresa credenciada em Palmas, ficando sob sua responsabilidade custear a remoção de forma particular.
              </p>
            </div>
            <div className="pt-3 border-t border-rose-100 text-xs font-bold text-[#A7194D]">
              Sugestão: Oferecer os serviços da Care Med.
            </div>
          </div>
        )}
      </div>

      {!showRule1 && !showRule2 && !showRule3 && !showRule4 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm font-semibold text-slate-500">
          Nenhum item do Fluxo de Remoção corresponde ao filtro &quot;{query}&quot;.
        </div>
      )}
    </div>
  );
};
