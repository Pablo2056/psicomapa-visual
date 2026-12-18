import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import {
  BookOpen,
  Check,
  Eye,
  GitCompareArrows,
  Layers,
  Lightbulb,
  Quote,
  ShieldCheck,
  Shuffle,
  X,
} from "lucide-react";

import {
  BuyButton,
  ImageSlot,
  Microcopy,
  Section,
  SectionHeading,
} from "@/components/landing/parts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "PsicoMapa — Atlas visual de psicopatologia";
const DESCRIPTION =
  "Revise 210 fichas visuais de psicopatologia sem livro denso: critérios, duração e a pista que separa um transtorno do outro, sempre no mesmo mapa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const problems = [
  {
    icon: Layers,
    title: "Centenas de transtornos",
    text: "Critérios, durações e especificadores espalhados por mais de mil páginas.",
  },
  {
    icon: Shuffle,
    title: "Tudo se sobrepõe",
    text: "Bipolar II ou borderline? TAG ou pânico? Os mesmos sintomas em todo lugar.",
  },
  {
    icon: BookOpen,
    title: "Parede de texto",
    text: "Você relê o capítulo três vezes e esquece na semana da prova.",
  },
];

const cardParts = [
  { icon: Quote, title: "Em uma frase", text: "o transtorno inteiro em uma sentença." },
  {
    icon: Eye,
    title: "Num relance",
    text: "duração, início típico, o que não pode faltar e o que descartar.",
  },
  {
    icon: GitCompareArrows,
    title: "Não confunda com…",
    text: "os parecidos e a pista que separa um do outro.",
  },
  {
    icon: Lightbulb,
    title: "Gancho de memória e mini-caso",
    text: "para fixar e praticar o reconhecimento.",
  },
];

const highlights = [
  { value: "210", label: "fichas visuais" },
  { value: "21", label: "capítulos" },
  { value: "8", label: "bônus incluídos" },
];

const bonuses = [
  {
    title: "Diagnóstico Diferencial Visual",
    text: "40 comparações lado a lado dos transtornos que mais se confundem, com a pista que separa cada par.",
  },
  {
    title: "Exame do Estado Mental",
    text: "Os 11 domínios do exame em mapas visuais, para não esquecer nenhuma parte na avaliação.",
  },
  {
    title: "Psicofarmacologia Rápida",
    text: "14 classes de medicamentos organizadas visualmente, sem dosagem: para reconhecer e revisar.",
  },
  {
    title: "50 Casos Clínicos",
    text: "50 vinhetas para treinar o reconhecimento, com o raciocínio comentado passo a passo.",
  },
  {
    title: "Revisão Expressa",
    text: "Os 210 temas resumidos em 21 páginas, uma por capítulo, para a véspera da prova.",
  },
  {
    title: "Modelos em Branco",
    text: "6 modelos em branco no mesmo formato das fichas, para montar os seus resumos.",
  },
  {
    title: "Psico em Cena",
    text: "30 filmes e séries comentados para enxergar os transtornos em personagens.",
  },
  {
    title: "Um Caso Completo",
    text: "Um caso inteiro em 14 páginas: da queixa ao raciocínio diagnóstico, usando o mapa.",
  },
];

const forYou = [
  "Estuda psicologia, medicina, enfermagem ou áreas da saúde mental",
  "Trava ao diferenciar transtornos parecidos",
  "Quer revisar na véspera sem reler o livro",
  "Está em estágio e quer saber o que perguntar",
];

const notForYou = [
  "Procura um livro físico ou um curso em vídeo",
  "Quer diagnóstico ou tratamento para um caso real",
  "Espera dosagem ou orientação de prescrição",
];

const priceItems = [
  "PsicoMapa — 210 fichas visuais em 21 capítulos",
  "8 bônus — diagnóstico diferencial, exame do estado mental, psicofarmacologia, 50 casos, revisão expressa, modelos em branco, Psico em Cena e um caso completo",
  "Acesso digital imediato após a confirmação do pagamento",
];

const faqs = [
  {
    q: "É um livro físico?",
    a: "Não. O PsicoMapa é 100% digital (PDF). Você recebe o acesso logo após a confirmação do pagamento e pode imprimir qualquer página.",
  },
  {
    q: "Funciona no celular ou tablet?",
    a: "Sim. Os PDFs abrem em qualquer celular, tablet ou computador. Muita gente estuda no tablet e imprime só as fichas em que trava.",
  },
  {
    q: "É alinhado ao DSM-5-TR?",
    a: "Sim. Cada ficha é organizada a partir dos critérios, durações e especificadores do DSM-5-TR, em linguagem simples, resumindo e parafraseando, sem reproduzir o manual. Conceitos exclusivos da CID-11, como o TEPT complexo, vêm sinalizados.",
  },
  {
    q: "É para psicologia ou para medicina?",
    a: "Para os dois: estudantes de psicologia, medicina, rodízio de psiquiatria, enfermagem, aconselhamento e serviço social.",
  },
  {
    q: "Como recebo o material?",
    a: "Após a confirmação do pagamento, você recebe os arquivos digitais para baixar e guardar. Sem aplicativo para instalar.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 7 dias de garantia. Se não for para você, peça o reembolso pelo canal informado no e-mail de entrega.",
  },
];

const cardClass = "rounded-3xl border border-border bg-card p-7 shadow-soft";

function Index() {
  return (
    <div className="overflow-x-clip">
      <main>
        {/* 1. TOPO */}
        <section className="bg-gradient-hero px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20">
          <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div className="text-center lg:text-left">
              <p className="enter inline-flex items-center rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary shadow-soft">
                Atlas visual de psicopatologia
              </p>
              <p
                className="enter mt-6 text-6xl font-extrabold leading-none tracking-tighter text-primary sm:text-8xl"
                style={{ "--enter-delay": "80ms" } as CSSProperties}
              >
                PsicoMapa
              </p>
              <h1
                className="enter mt-6 text-pretty text-2xl font-bold leading-snug tracking-tight sm:text-3xl"
                style={{ "--enter-delay": "160ms" } as CSSProperties}
              >
                Revise 210 fichas visuais de psicopatologia sem livro denso: critérios, duração e
                a pista que separa um transtorno do outro, sempre no mesmo mapa.
              </h1>

              <ImageSlot
                label="MOCKUP DO PRODUTO"
                className="enter mt-10 aspect-[4/3] w-full lg:hidden"
              />

              <div
                className="enter mt-10"
                style={{ "--enter-delay": "240ms" } as CSSProperties}
              >
                <BuyButton>Quero o PsicoMapa agora</BuyButton>
                <Microcopy
                  className="mt-5 text-foreground/80"
                  items={["Acesso imediato", "Pagamento único", "Garantia de 7 dias"]}
                />
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  PDF digital, para celular, tablet, computador ou imprimir. Nada é enviado pelos
                  correios.
                </p>
              </div>
            </div>

            <ImageSlot
              label="MOCKUP DO PRODUTO"
              className="enter hidden aspect-[4/5] w-full lg:flex"
            />
          </div>
        </section>

        {/* 2. PROBLEMA */}
        <Section>
          <SectionHeading
            title="Psicopatologia parece impossível. Não é você."
            text="É o jeito que ensinam: centenas de transtornos em texto corrido, tudo se sobrepondo."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {problems.map(({ icon: Icon, title, text }) => (
              <li key={title} className={`reveal ${cardClass}`}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* 3. COMO RESOLVE */}
        <Section className="bg-secondary/50">
          <SectionHeading
            title="Um mapa só, 210 vezes."
            text="Cada transtorno ganha uma ficha visual, sempre no mesmo formato. Seu olho sabe onde olhar."
          />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <ul className="grid gap-4">
              {cardParts.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <p className="min-w-0 leading-relaxed text-muted-foreground">
                    <strong className="block text-lg font-bold text-foreground">{title}</strong>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
            <ImageSlot label="FICHA DE EXEMPLO" className="reveal aspect-[3/4] w-full bg-card" />
          </div>
        </Section>

        {/* 4. O QUE VEM DENTRO */}
        <Section>
          <SectionHeading
            title="Tudo organizado, pronto para revisar."
            text="Organizado a partir dos critérios do DSM-5-TR, em linguagem simples."
          />
          <dl className="reveal mt-12 grid grid-cols-3 gap-3 sm:gap-5">
            {highlights.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse rounded-3xl bg-gradient-primary px-2 py-6 text-center text-primary-foreground shadow-soft sm:py-8"
              >
                <dt className="mt-1 text-xs font-semibold leading-tight opacity-90 sm:text-base">
                  {label}
                </dt>
                <dd className="text-4xl font-extrabold tracking-tight sm:text-6xl">{value}</dd>
              </div>
            ))}
          </dl>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {bonuses.map(({ title, text }, i) => (
              <li
                key={title}
                className="reveal grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-3xl border border-border bg-card p-5 shadow-soft"
              >
                <ImageSlot
                  label={`CAPA BÔNUS ${i + 1}`}
                  className="aspect-[3/4] w-24 shrink-0 rounded-2xl p-2 text-[0.65rem] sm:w-28"
                />
                <div className="min-w-0">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-secondary text-sm font-extrabold text-primary">
                    {i + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* 5. PARA QUEM É */}
        <Section className="bg-secondary/50">
          <SectionHeading
            title="Feito para quem estuda e atende."
            text="Estudantes e profissionais de psicologia e saúde mental que querem revisar critérios diagnósticos de forma rápida e visual."
          />
          <ImageSlot
            label="ESTUDANTE COM TABLET"
            className="reveal mx-auto mt-12 aspect-[4/3] w-full max-w-3xl bg-card sm:aspect-[16/9]"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className={`reveal ${cardClass}`}>
              <h3 className="text-2xl font-extrabold tracking-tight text-primary">
                É para você se…
              </h3>
              <ul className="mt-5 grid gap-4">
                {forYou.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check aria-hidden className="size-4" strokeWidth={3} />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl border border-border bg-card/60 p-7">
              <h3 className="text-2xl font-extrabold tracking-tight text-muted-foreground">
                Não é para você se…
              </h3>
              <ul className="mt-5 grid gap-4">
                {notForYou.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
                      <X aria-hidden className="size-4" strokeWidth={3} />
                    </span>
                    <span className="leading-relaxed text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 6. PREÇO */}
        <Section id="preco">
          <SectionHeading title="Um preço só, sem mensalidade." />
          <div className="reveal mx-auto mt-12 max-w-xl rounded-[2rem] border-2 border-primary/15 bg-card p-7 shadow-soft sm:p-10">
            <ul className="grid gap-4">
              {priceItems.map((item) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-border pt-8 text-center">
              <p className="text-lg font-semibold text-muted-foreground">
                De <s>R$ 97,90</s>
              </p>
              <p className="mt-1 text-lg font-semibold">por apenas</p>
              <p className="text-6xl font-extrabold tracking-tighter text-primary sm:text-7xl">
                R$ 37,90
              </p>
              <BuyButton className="mt-8 sm:w-full">Quero o PsicoMapa agora</BuyButton>
              <Microcopy
                className="mt-5 text-muted-foreground"
                items={["Pix e cartão", "Pagamento único", "Acesso imediato"]}
              />
            </div>
          </div>
        </Section>

        {/* 7. GARANTIA */}
        <Section className="pt-0 sm:pt-0">
          <div className="reveal mx-auto grid max-w-3xl gap-5 rounded-[2rem] bg-secondary p-8 text-center sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-10 sm:text-left">
            <span className="mx-auto flex size-20 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft">
              <ShieldCheck aria-hidden className="size-10" />
            </span>
            <div className="min-w-0">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Garantia de 7 dias
              </h2>
              <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
                Baixe, estude e imprima. Se em 7 dias você achar que o PsicoMapa não é para você,
                peça o reembolso pelo canal informado no e-mail de entrega e devolvemos seu
                investimento.
              </p>
            </div>
          </div>
        </Section>

        {/* 8. PERGUNTAS FREQUENTES */}
        <Section className="pt-0 sm:pt-0">
          <SectionHeading title="Perguntas frequentes" />
          <Accordion type="single" collapsible className="mx-auto mt-10 grid max-w-3xl gap-3">
            {faqs.map(({ q, a }) => (
              <AccordionItem
                key={q}
                value={q}
                className="rounded-3xl border border-border bg-card px-6 shadow-soft last:border-b"
              >
                <AccordionTrigger className="gap-4 py-5 text-left text-lg font-bold hover:no-underline [&>svg]:size-5 [&>svg]:text-primary">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        {/* 9. CHAMADA FINAL */}
        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="reveal mx-auto max-w-5xl rounded-[2rem] bg-gradient-primary px-6 py-16 text-center text-primary-foreground shadow-soft sm:px-12 sm:py-24">
            <h2 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
              Comece a enxergar o mapa.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed opacity-90 sm:text-xl">
              210 fichas visuais + 8 bônus, por R$ 37,90, com garantia de 7 dias.
            </p>
            <BuyButton className="mt-10">Sim, quero as 210 fichas</BuyButton>
            <Microcopy
              className="mt-5 opacity-90"
              items={["Acesso imediato", "Pagamento único", "Garantia de 7 dias"]}
            />
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-border px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-3xl gap-4 text-center text-sm leading-relaxed text-muted-foreground">
          <p className="text-base font-bold text-foreground">
            PsicoMapa — Atlas Visual de Psicopatologia.
          </p>
          <p>Material educacional de estudo em PDF.</p>
          <p>
            Este material é educacional e não substitui avaliação, diagnóstico ou tratamento por
            profissional habilitado. Não reproduz o DSM-5-TR e não tem afiliação com a American
            Psychiatric Association. Conteúdo sobre medicamentos é apenas para reconhecimento e
            revisão, sem dosagem e sem orientação de prescrição.
          </p>
          <p>Suporte: canal informado no e-mail de entrega.</p>
          <p>Copyright © 2026 PsicoMapa. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
