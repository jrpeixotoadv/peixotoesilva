import React from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Network,
  Landmark,
  FileText,
  CheckCircle2,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Building2,
  Target,
  Lock,
  Layers3,
  BadgeCheck,
  Clock3,
  Menu,
  CircleDot,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Soluções", href: "/solucoes" },
  { label: "SRL", href: "/srl" },
  { label: "Insights", href: "/insights" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

const solutionPages = [
  {
    slug: "expansao",
    title: "Estruturação de Expansão",
    subtitle:
      "Desenhamos as regras do jogo para transformar tração em modelo replicável — por franquia ou licenciamento — com marca protegida e estrutura pronta para escala.",
    moment: "Empresas com produto validado e alguma tração, mas que ainda precisam transformar crescimento em processo e padrão.",
  },
  {
    slug: "franquia",
    title: "Formatação Jurídica de Franquia",
    subtitle:
      "Estruturamos franquias com regra do jogo, padrão e governança de rede — com marca protegida e instrumentos integrados para escalar com segurança.",
    moment: "Negócios que querem transformar operação, padrão e know-how em rede escalável sem perder controle.",
  },
  {
    slug: "licenciamento",
    title: "Licenciamento para Escala",
    subtitle:
      "Licenciamento pode ser o caminho mais leve e rápido — desde que exista padrão, proteção de marca e governança mínima para controlar a execução.",
    moment: "Empresas que enxergam no licenciamento um caminho mais leve, mas não querem fragilizar marca nem execução.",
  },
  {
    slug: "joint-venture-socio-operador",
    title: "Joint Venture e Sócio Operador",
    subtitle:
      "Estruturamos crescimento com parceiro: poderes, incentivos e responsabilidades claras — para reduzir atrito e deixar a empresa pronta para escala e negociação.",
    moment: "Quando o crescimento depende de parceiro, operador local ou estrutura compartilhada de decisão.",
  },
  {
    slug: "protecao-de-marca-para-expansao",
    title: "Proteção de Marca e Know-how para Expansão",
    subtitle:
      "Escala sem proteção de ativo vira risco reputacional e perda de valor. Estruturamos proteção de marca, padrão e know-how para expansão e captação.",
    moment: "Empresas que já perceberam que marca e know-how são ativos centrais, mas ainda vulneráveis na escala.",
  },
  {
    slug: "governanca-para-capitacao",
    title: "Governança para Captação e Crescimento",
    subtitle:
      "Organizamos regra do jogo, matriz de decisão e instrumentos societários antes de entrar sócio/investidor — reduzindo atrito e aumentando execução.",
    moment: "Quando a empresa vai abrir espaço para capital, operador estratégico ou reorganização de poder.",
  },
  {
    slug: "acordo-de-socios",
    title: "Acordo de Sócios e Regra do Jogo",
    subtitle:
      "Estruturamos decisão, poderes e saída antes do conflito — para crescimento, captação e execução com menos atrito.",
    moment: "Sociedades que precisam amadurecer governança antes de crescer, captar ou incorporar novos atores.",
  },
  {
    slug: "vesting-e-incentivos",
    title: "Vesting e Incentivos para Pessoas-Chave",
    subtitle:
      "Desenhamos incentivos com governança: critérios, gatilhos e proteção contra passivo — para reter execução sem perder controle.",
    moment: "Empresas que querem premiar execução e atrair pessoas-chave sem criar passivos ou promessas vagas.",
  },
  {
    slug: "reorganizacao-societaria",
    title: "Reorganização Societária para Escala",
    subtitle:
      "Ajustamos estrutura societária para crescimento: governança, direitos, participação e instrumentos para suportar expansão e captação com menos atrito.",
    moment: "Quando a estrutura societária atual já não acompanha o estágio do negócio e passa a limitar decisões.",
  },
  {
    slug: "preparacao-para-investimento",
    title: "Preparação para Investimento",
    subtitle:
      "Organizamos governança, marca, instrumentos e riscos para negociar com mais clareza e menos atrito — deixando a empresa pronta para diligência e crescimento.",
    moment: "Negócios que querem chegar mais organizados em processo de investimento, diligência ou parceria estratégica.",
  },
];

const guides = [
  {
    slug: "estruturacao-para-escala",
    title: "Estruturação para Escala",
    summary: "O que precisa existir antes de crescer com volume, padrão e menor atrito decisório.",
  },
  {
    slug: "srl-prontidao-para-capitacao-e-escala",
    title: "SRL: prontidão para captação e escala",
    summary: "Como diagnosticar gargalos antes de trazer capital, parceiro ou expansão em rede.",
  },
  { slug: "franquia", title: "Guia de Franquia", summary: "Quando franquear, o que estruturar e quais riscos aparecem quando a base está mal desenhada." },
  { slug: "licenciamento", title: "Guia de Licenciamento", summary: "Como licenciar mantendo padrão, proteção de marca e governança mínima." },
  { slug: "governanca-societaria", title: "Guia de Governança Societária", summary: "Regras do jogo, decisão e alocação de poder antes do conflito." },
  { slug: "vesting", title: "Guia de Vesting", summary: "Incentivos para pessoas-chave com critérios, gatilhos e proteção." },
  { slug: "protecao-de-marca", title: "Guia de Proteção de Marca", summary: "Marca e know-how como ativos críticos da expansão." },
  { slug: "empresa-investivel", title: "Guia de Empresa Investível", summary: "O que torna a empresa mais clara, diligenciável e pronta para capital." },
];

const posts = [
  {
    slug: "checklist-empresa-pronta-para-franquear-ou-licenciar",
    title: "Checklist: empresa pronta para franquear ou licenciar",
    excerpt: "Os elementos mínimos que precisam estar coerentes antes de transformar tração em modelo replicável.",
    category: "Expansão",
    date: "12 fev 2026",
    readTime: "6 min",
  },
  {
    slug: "regras-do-jogo-entre-socios",
    title: "Regras do jogo entre sócios: o que precisa existir antes do capital",
    excerpt: "Antes de entrar sócio ou investidor, a empresa precisa ter clareza de poder, decisão, responsabilidade e saída.",
    category: "Governança",
    date: "03 fev 2026",
    readTime: "7 min",
  },
  {
    slug: "marca-e-know-how-antes-de-replicar",
    title: "Marca e know-how: o que proteger antes de replicar",
    excerpt: "Crescimento sem proteção de ativo vira risco reputacional, perda de valor e ruído de execução.",
    category: "Marca",
    date: "24 jan 2026",
    readTime: "5 min",
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F1EA] text-[#1E2430] selection:bg-[#B89A63]/20 selection:text-[#1E2430]">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-[#DDD4C7] bg-white text-[#1D3B35] shadow-sm">
        <span className="text-sm font-semibold tracking-[0.2em]">PS</span>
      </div>
      <div className="leading-tight">
        <div className="font-serif text-[1.02rem] tracking-[0.02em] text-[#1E2430]">Peixoto e Silva</div>
        <div className="text-[0.7rem] uppercase tracking-[0.22em] text-[#5F6773]">Business &amp; Franchising Law</div>
      </div>
    </Link>
  );
}

function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDD4C7]/80 bg-[#F5F1EA]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "text-sm transition-colors hover:text-[#1D3B35]",
                location.pathname === item.href ? "text-[#1D3B35]" : "text-[#5F6773]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild className="rounded-full bg-[#1D3B35] px-5 text-white hover:bg-[#15302b]">
            <Link to="/srl">Aplicar SRL</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full border-[#DDD4C7] bg-white">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[92vw] border-l-[#DDD4C7] bg-[#FAF7F2] px-0">
              <div className="px-6 py-6">
                <Logo />
              </div>
              <div className="flex flex-col px-6">
                {navItems.map((item) => (
                  <Link key={item.href} to={item.href} className="border-b border-[#DDD4C7] py-4 text-base text-[#1E2430]">
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-6 rounded-full bg-[#1D3B35] text-white hover:bg-[#15302b]">
                  <Link to="/srl">Aplicar SRL</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#DDD4C7] bg-[#1E2430] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-5">
            <LogoInverse />
          </div>
          <p className="max-w-md text-sm leading-7 text-white/70">
            Boutique jurídica estratégica voltada à estruturação para escala: expansão por franquia/licenciamento,
            governança para captação, proteção de marca e arquitetura jurídico-empresarial para crescimento.
          </p>
        </div>

        <FooterColumn title="Navegação" links={navItems} />
        <FooterColumn
          title="Soluções"
          links={[
            { label: "Expansão", href: "/solucoes/expansao" },
            { label: "Franquia", href: "/solucoes/franquia" },
            { label: "Licenciamento", href: "/solucoes/licenciamento" },
            { label: "Governança para Captação", href: "/solucoes/governanca-para-capitacao" },
          ]}
        />

        <div>
          <h4 className="mb-4 text-sm uppercase tracking-[0.18em] text-white/50">Contato</h4>
          <div className="space-y-3 text-sm text-white/75">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> contato@peixotoesilva.com.br
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +55 (48) 99999-9999
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Florianópolis/SC · Atendimento Brasil
            </div>
          </div>
          <div className="mt-5">
            <Link to="/privacidade" className="text-sm text-[#D8C19A] hover:text-white">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/45 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Peixoto e Silva — Business &amp; Franchising Law. Todos os direitos reservados.</p>
          <p>Estruturação para Escala · Diagnóstico SRL · Governança antes do crescimento</p>
        </div>
      </div>
    </footer>
  );
}

function LogoInverse() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-white/5 text-[#D8C19A]">
        <span className="text-sm font-semibold tracking-[0.2em]">PS</span>
      </div>
      <div className="leading-tight">
        <div className="font-serif text-[1.02rem] tracking-[0.02em] text-white">Peixoto e Silva</div>
        <div className="text-[0.7rem] uppercase tracking-[0.22em] text-white/50">Business &amp; Franchising Law</div>
      </div>
    </div>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="mb-4 text-sm uppercase tracking-[0.18em] text-white/50">{title}</h4>
      <div className="space-y-3">
        {links.map((link) => (
          <Link key={link.href} to={link.href} className="block text-sm text-white/75 transition hover:text-white">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

function SectionTitle({ eyebrow, title, text, centered = false }: { eyebrow?: string; title: string; text?: string; centered?: boolean }) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      {eyebrow && <div className="mb-4 text-xs uppercase tracking-[0.24em] text-[#B89A63]">{eyebrow}</div>}
      <h2 className="font-serif text-3xl leading-tight text-[#1E2430] sm:text-4xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-8 text-[#5F6773] sm:text-lg">{text}</p>}
    </div>
  );
}

function HeroScorecard() {
  const items = [
    ["Governança", 82],
    ["Modelo Replicável", 74],
    ["Marca / Know-how", 68],
    ["Incentivos", 71],
    ["Instrumentos", 77],
    ["Investibilidade", 65],
  ];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-[#DDD4C7] bg-white p-5 shadow-[0_24px_60px_rgba(30,36,48,0.08)] sm:p-7">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,154,99,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(29,59,53,0.08),transparent_30%)]" />
      <div className="relative">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-[#5F6773]">Diagnóstico SRL</div>
            <div className="mt-2 font-serif text-2xl text-[#1E2430]">SRL Score</div>
          </div>
          <div className="rounded-2xl bg-[#1D3B35] px-4 py-3 text-right text-white">
            <div className="text-[0.7rem] uppercase tracking-[0.18em] text-white/70">Score Geral</div>
            <div className="font-serif text-3xl">73</div>
          </div>
        </div>
        <div className="space-y-4">
          {items.map(([label, value]) => (
            <div key={String(label)}>
              <div className="mb-2 flex items-center justify-between text-sm text-[#5F6773]">
                <span>{label}</span>
                <span className="font-medium text-[#1E2430]">{value}</span>
              </div>
              <div className="h-2 rounded-full bg-[#EAE1D4]">
                <div className="h-2 rounded-full bg-gradient-to-r from-[#1D3B35] to-[#B89A63]" style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            "Prioridade 30 dias: matriz de decisão",
            "Prioridade 60 dias: proteção de marca",
            "Prioridade 90 dias: instrumentos integrados",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-[#DDD4C7] bg-[#FAF7F2] p-4 text-sm leading-6 text-[#1E2430]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Homepage() {
  return (
    <SiteShell>
      <section className="overflow-hidden border-b border-[#DDD4C7] bg-[linear-gradient(180deg,#FAF7F2_0%,#F5F1EA_100%)]">
        <Container className="grid gap-14 py-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:py-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <Badge className="rounded-full border-[#DDD4C7] bg-white px-4 py-1 text-[#1D3B35] hover:bg-white">
              Boutique jurídica para crescimento com estrutura
            </Badge>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.02] text-[#1E2430] sm:text-6xl lg:text-[4.35rem]">
              Estruturação para Escala
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5F6773]">
              Desenhamos as regras do jogo para sua empresa crescer com segurança: expandir por franquia/licenciamento e organizar sociedade antes de entrar sócio/investidor — com proteção de marca e pronta para captação de investimento e escala.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full bg-[#1D3B35] px-7 text-white hover:bg-[#15302b]">
                <Link to="/srl">Aplicar SRL (Diagnóstico de Prontidão para Captação e Escala)</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-[#DDD4C7] bg-white px-7 text-[#1E2430] hover:bg-[#FAF7F2]">
                <Link to="/metodologia">Ver o método</Link>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#1D3B35]">
              <Link to="/solucoes/expansao" className="inline-flex items-center gap-2 hover:opacity-80">
                Quero expandir <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/solucoes/governanca-para-capitacao" className="inline-flex items-center gap-2 hover:opacity-80">
                Vou trazer sócio/investidor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#5F6773]">
              Diagnóstico objetivo e confidencial. Você recebe um mapa de prioridades (30/60/90) para organizar decisão e execução.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <HeroScorecard />
          </motion.div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="max-w-4xl">
            <SectionTitle
              eyebrow="Tese"
              title="O risco raramente está no contrato."
              text="Quando uma empresa decide escalar — ou se preparar para receber sócios e investimento — o risco costuma estar na ausência de desenho: papéis mal definidos, incentivos desalinhados, brechas de governança, fragilidade de marca e decisões que não se sustentam com volume. É aqui que atuamos: desenhando a arquitetura jurídico-empresarial que reduz improviso e sustenta expansão."
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-[#DDD4C7] bg-white py-20">
        <Container>
          <SectionTitle
            title="Empresa pronta para captação e escala não nasce no feeling."
            text="Ela nasce quando existe regra do jogo, clareza de decisão e instrumentos coerentes entre si. É isso que reduz atrito em negociação, evita conflito na expansão e transforma crescimento em processo — não em improviso."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <IconCard icon={Landmark} title="Regra do jogo" text="Decisão clara, papéis definidos e responsabilidade sem ruído." />
            <IconCard icon={Network} title="Modelo replicável" text="Expansão por franquia/licenciamento com padrão e governança." />
            <IconCard icon={ShieldCheck} title="Ativo protegido" text="Marca e know-how protegidos para não perder valor na escala." />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionTitle title="Onde você está hoje?" />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <MomentCard
              title="Quero expandir (franquia/licenciamento)"
              text="Transformar o negócio em modelo replicável, com padrão, governança e marca protegida para escalar sem perder controle."
              href="/solucoes/expansao"
              cta="Ver Estruturação de Expansão"
            />
            <MomentCard
              title="Vou trazer sócio/investidor"
              text="Organizar regras de decisão, incentivos e instrumentos societários para reduzir atrito e deixar a empresa pronta para capital."
              href="/solucoes/governanca-para-capitacao"
              cta="Ver Governança para Captação"
              accent="plum"
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-[#DDD4C7] bg-[#1E2430] py-20 text-white">
        <Container>
          <SectionTitle
            eyebrow="Método"
            title="Da decisão à execução — com entregáveis claros."
            text="Clareza antes do movimento. Estrutura antes do volume. Instrumentos antes do conflito."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["SRL / Diagnóstico de Prontidão", "Score por dimensões + vulnerabilidades + prioridades.", BarChart3],
              ["Desenho do Modelo", "Franquia, licenciamento, JV ou híbrido — e/ou arquitetura societária para capital.", Layers3],
              ["Governança e Incentivos", "Matriz de decisão, papéis, responsabilidades, entrada/saída.", Target],
              ["Instrumentos Integrados + Plano 30/60/90", "Contratos e instrumentos coerentes entre si + roadmap de implementação.", FileText],
            ].map(([title, desc, Icon]) => {
              const LucideIcon = Icon as typeof BarChart3;
              return (
                <Card key={String(title)} className="rounded-[1.7rem] border-white/10 bg-white/5 text-white backdrop-blur-sm">
                  <CardHeader>
                    <LucideIcon className="h-5 w-5 text-[#D8C19A]" />
                    <CardTitle className="pt-5 font-serif text-2xl text-white">{String(title)}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-7 text-white/75">{String(desc)}</CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-8 text-sm uppercase tracking-[0.18em] text-[#D8C19A]">Clareza → Regras → Instrumentos → Execução.</div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionTitle
            title="O que você leva"
            text="Você não recebe ‘um contrato’. Você recebe uma estrutura completa: modelo de crescimento desenhado, regras do jogo claras, marca protegida e instrumentos integrados — com um plano de implementação para deixar a empresa pronta para escalar e negociar capital com menos atrito."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {[
              ["Modelo de expansão desenhado", Network],
              ["Governança + matriz de decisões", Landmark],
              ["Proteção de marca e know-how", ShieldCheck],
              ["Instrumentos jurídicos integrados", FileText],
              ["Plano 30/60/90", CheckCircle2],
            ].map(([label, Icon]) => {
              const LucideIcon = Icon as typeof Network;
              return (
                <Card key={String(label)} className="rounded-[1.5rem] border-[#DDD4C7] bg-white shadow-sm">
                  <CardContent className="p-6">
                    <LucideIcon className="h-5 w-5 text-[#1D3B35]" />
                    <div className="mt-4 text-base leading-7 text-[#1E2430]">{String(label)}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-[#DDD4C7] bg-white py-20">
        <Container>
          <SectionTitle
            title="Base de atuação"
            text="Mais de 15 anos em direito empresarial e expansão de negócios, com atendimento a centenas de empresas em diferentes estágios. Atuação em franquias e modelos replicáveis, investimentos, joint ventures, estruturas societárias, acordos de sócios, vesting e licenciamento."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <MetricCard number="15+" label="anos de atuação em direito empresarial" />
            <MetricCard number="300+" label="empresas atendidas ao longo da trajetória" />
            <MetricCard number="2 frentes" label="expansão e governança para captação" />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              title="Para decidir melhor antes de escalar"
              text="Conteúdo para fundadores, operadores e empresas que querem crescer com menos improviso e mais clareza estrutural."
            />
            <Button asChild variant="outline" className="w-fit rounded-full border-[#DDD4C7] bg-white text-[#1E2430] hover:bg-[#FAF7F2]">
              <Link to="/insights">Ver todos os insights</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <InsightCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-[#DDD4C7] bg-[#1D3B35] px-6 py-10 text-white shadow-[0_24px_60px_rgba(30,36,48,0.12)] sm:px-10 sm:py-14">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_auto] lg:items-center">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-[#D8C19A]">Diagnóstico de prontidão</div>
                <h3 className="mt-4 max-w-3xl font-serif text-3xl sm:text-4xl">Quer saber se sua empresa está pronta para captação e escala?</h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
                  Aplique o SRL e receba um diagnóstico com score e prioridades.
                </p>
              </div>
              <Button asChild size="lg" className="rounded-full bg-[#D8C19A] px-7 text-[#1E2430] hover:bg-[#ceb37f]">
                <Link to="/srl">Aplicar SRL</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function IconCard({ icon: Icon, title, text }: { icon: typeof ShieldCheck; title: string; text: string }) {
  return (
    <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-[#FAF7F2] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <CardHeader>
        <Icon className="h-5 w-5 text-[#1D3B35]" />
        <CardTitle className="pt-5 font-serif text-2xl text-[#1E2430]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-base leading-7 text-[#5F6773]">{text}</p>
      </CardContent>
    </Card>
  );
}

function MomentCard({ title, text, href, cta, accent = "forest" }: { title: string; text: string; href: string; cta: string; accent?: "forest" | "plum" }) {
  const tone = accent === "forest" ? "from-[#1D3B35] to-[#294942] text-white" : "from-[#42364A] to-[#5C4A67] text-white";

  return (
    <Link
      to={href}
      className={cn(
        "group overflow-hidden rounded-[2rem] border border-[#DDD4C7] bg-gradient-to-br p-8 shadow-[0_24px_60px_rgba(30,36,48,0.08)] transition hover:-translate-y-1",
        tone
      )}
    >
      <div className="text-xs uppercase tracking-[0.22em] text-white/60">Momento de negócio</div>
      <h3 className="mt-5 max-w-xl font-serif text-3xl leading-tight">{title}</h3>
      <p className="mt-5 max-w-xl text-base leading-8 text-white/75">{text}</p>
      <div className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-[#D8C19A]">
        {cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

function MetricCard({ number, label }: { number: string; label: string }) {
  return (
    <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-[#FAF7F2] shadow-sm">
      <CardContent className="p-8">
        <div className="font-serif text-4xl text-[#1E2430]">{number}</div>
        <p className="mt-4 text-base leading-7 text-[#5F6773]">{label}</p>
      </CardContent>
    </Card>
  );
}

function InsightCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <Card className="group overflow-hidden rounded-[1.7rem] border-[#DDD4C7] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="h-48 bg-[linear-gradient(135deg,rgba(29,59,53,0.96),rgba(66,54,74,0.88)),radial-gradient(circle_at_top_right,rgba(216,193,154,0.32),transparent_35%)] p-6 text-white">
        <Badge className="rounded-full border-white/10 bg-white/10 text-white hover:bg-white/10">{post.category}</Badge>
        <div className="mt-16 max-w-xs font-serif text-2xl leading-tight">{post.title}</div>
      </div>
      <CardContent className="p-6">
        <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-[#5F6773]">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <p className="text-base leading-7 text-[#5F6773]">{post.excerpt}</p>
        <Link to={`/insights/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm text-[#1D3B35]">
          Ler insight <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
  primaryCta = { href: "/srl", label: "Aplicar SRL" },
  secondaryCta,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
}) {
  return (
    <section className="border-b border-[#DDD4C7] bg-[linear-gradient(180deg,#FAF7F2_0%,#F5F1EA_100%)] py-16 sm:py-20">
      <Container>
        <div className="max-w-4xl">
          {eyebrow && <div className="mb-4 text-xs uppercase tracking-[0.24em] text-[#B89A63]">{eyebrow}</div>}
          <h1 className="font-serif text-4xl leading-tight text-[#1E2430] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5F6773]">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {primaryCta && (
              <Button asChild size="lg" className="rounded-full bg-[#1D3B35] px-7 text-white hover:bg-[#15302b]">
                <Link to={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button asChild size="lg" variant="outline" className="rounded-full border-[#DDD4C7] bg-white px-7 text-[#1E2430] hover:bg-[#FAF7F2]">
                <Link to={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ComoFuncionaPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Processo"
        title="Como funciona"
        text="Uma jornada objetiva para transformar intenção de crescimento em desenho, governança, instrumentos integrados e plano de execução."
        secondaryCta={{ href: "/srl", label: "Aplicar SRL" }}
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-4">
            {[
              ["1. Diagnóstico SRL", "Mapeamos vulnerabilidades, coerência estrutural e prioridades de curto prazo.", BarChart3],
              ["2. Desenho do modelo", "Definimos a arquitetura mais adequada para expansão, sociedade ou capital.", Layers3],
              ["3. Governança e incentivos", "Organizamos decisão, papéis, gatilhos, entrada e saída.", Landmark],
              ["4. Instrumentos + implementação", "Amarramos os instrumentos e entregamos um plano 30/60/90 para execução.", FileText],
            ].map(([title, text, Icon]) => (
              <IconCard key={String(title)} icon={Icon as typeof ShieldCheck} title={String(title)} text={String(text)} />
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-[#DDD4C7] bg-white py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-[#FAF7F2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-3xl text-[#1E2430]">O que está incluído</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-[#5F6773]">
              {[
                "Diagnóstico com score por dimensões",
                "Leitura de vulnerabilidades e riscos de desenho",
                "Arquitetura de expansão ou governança para captação",
                "Matriz de decisão, papéis e responsabilidades",
                "Instrumentos jurídicos coerentes entre si",
                "Roadmap 30/60/90 para execução",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-[#1D3B35]" />
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-3xl text-[#1E2430]">O que é — e o que não é</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-[#5F6773] leading-7">
              <p>
                <strong className="text-[#1E2430]">É</strong> um trabalho de desenho e coerência estrutural para crescimento com segurança.
              </p>
              <p>
                <strong className="text-[#1E2430]">Não é</strong> simples emissão isolada de documentos sem arquitetura de negócio.
              </p>
              <p>
                <strong className="text-[#1E2430]">É</strong> governança, proteção de ativo, regra do jogo e instrumentos integrados.
              </p>
              <p>
                <strong className="text-[#1E2430]">Não é</strong> promessa genérica de expansão sem base operacional e decisória.
              </p>
            </CardContent>
          </Card>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <SectionTitle title="Perguntas frequentes" />
          <FAQBlock items={faqItems.slice(0, 5)} />
          <div className="mt-10">
            <CTAInline />
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function SRLPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Diagnóstico"
        title="SRL — Diagnóstico de Prontidão para Captação e Escala"
        text="Uma leitura objetiva da maturidade estrutural da sua empresa para crescer por expansão, atrair capital ou reorganizar a regra do jogo antes de trazer sócio/investidor."
      />
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionTitle title="O que você recebe" text="Um diagnóstico premium, confidencial e acionável — com score, leitura de vulnerabilidades e mapa de prioridades para decisão e implementação." />
            <div className="mt-8 grid gap-4">
              {[
                "Score por dimensões críticas",
                "Leitura de riscos de desenho e governança",
                "Mapa de prioridades 30/60/90",
                "Direcionamento sobre expansão, sociedade ou preparação para investimento",
                "Base para tomada de decisão com menor atrito",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#DDD4C7] bg-white p-4 text-[#1E2430]">
                  <BadgeCheck className="mt-0.5 h-5 w-5 text-[#1D3B35]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-[1.7rem] border border-[#DDD4C7] bg-[#FAF7F2] p-6">
              <div className="mb-3 text-xs uppercase tracking-[0.18em] text-[#B89A63]">Dimensões medidas</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Governança",
                  "Modelo replicável",
                  "Marca e know-how",
                  "Incentivos",
                  "Instrumentos",
                  "Investibilidade",
                ].map((item) => (
                  <div key={item} className="rounded-xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E2430]">
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-[#5F6773]">
                Seu envio é tratado de forma confidencial e utilizado exclusivamente para análise inicial de aderência e contexto.
              </p>
            </div>
          </div>
          <Card className="rounded-[2rem] border-[#DDD4C7] bg-white p-2 shadow-[0_24px_60px_rgba(30,36,48,0.08)]">
            <CardContent className="rounded-[1.6rem] bg-[#FAF7F2] p-6 sm:p-8">
              <div className="mb-6">
                <div className="text-xs uppercase tracking-[0.18em] text-[#B89A63]">Aplicação inicial</div>
                <h3 className="mt-3 font-serif text-3xl text-[#1E2430]">Aplicar SRL</h3>
              </div>
              <form className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-[#1E2430]">Nome</label>
                  <Input className="h-12 rounded-2xl border-[#DDD4C7] bg-white" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-[#1E2430]">E-mail</label>
                  <Input type="email" className="h-12 rounded-2xl border-[#DDD4C7] bg-white" placeholder="voce@empresa.com.br" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-[#1E2430]">Momento atual</label>
                  <div className="grid gap-3">
                    {[
                      "Quero expandir (franquia/licenciamento)",
                      "Vou trazer sócio/investidor",
                      "Ambos",
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-3 rounded-2xl border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E2430]">
                        <input type="radio" name="momento" className="accent-[#1D3B35]" />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
                <Button className="h-12 w-full rounded-full bg-[#1D3B35] text-white hover:bg-[#15302b]">Enviar aplicação</Button>
                <p className="text-xs leading-6 text-[#5F6773]">Diagnóstico inicial sujeito à análise de aderência. O envio das informações não gera contratação automática.</p>
              </form>
            </CardContent>
          </Card>
        </Container>
      </section>
    </SiteShell>
  );
}

function SolucoesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Soluções"
        title="Arquitetura jurídica para crescimento com estrutura"
        text="Duas trilhas principais — expansão e governança para captação — apoiadas por soluções complementares para proteger marca, organizar incentivo, alinhar sócios e preparar a empresa para escalar com menos atrito."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <MomentCard title="Expansão" text="Franquia, licenciamento, proteção de marca, padronização e governança para replicar com controle." href="/solucoes/expansao" cta="Explorar soluções de expansão" />
            <MomentCard title="Governança para Captação" text="Acordo de sócios, vesting, reorganização societária e preparação para investimento com coerência estrutural." href="/solucoes/governanca-para-capitacao" cta="Explorar governança para captação" accent="plum" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {solutionPages.slice(1).map((item) => (
              <SolutionTile key={item.slug} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function SolutionTile({ item }: { item: (typeof solutionPages)[number] }) {
  return (
    <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <CardHeader>
        <CardTitle className="font-serif text-2xl leading-tight text-[#1E2430]">{item.title}</CardTitle>
        <CardDescription className="pt-3 text-base leading-7 text-[#5F6773]">{item.subtitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <Link to={`/solucoes/${item.slug}`} className="inline-flex items-center gap-2 text-sm text-[#1D3B35]">
          Ver solução <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}

function SobrePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Posicionamento"
        title="Uma boutique jurídica orientada por estrutura, decisão e escala"
        text="Peixoto e Silva existe para atuar antes do ruído: no desenho da arquitetura jurídico-empresarial que sustenta crescimento, expansão e entrada de capital com mais clareza, proteção e coerência."
      />
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-[#DDD4C7] bg-[linear-gradient(145deg,#1D3B35,#2B4A44)] p-8 text-white shadow-[0_24px_60px_rgba(30,36,48,0.08)]">
            <div className="text-xs uppercase tracking-[0.2em] text-[#D8C19A]">Abordagem</div>
            <h3 className="mt-4 font-serif text-3xl">Direito empresarial com leitura de arquitetura de negócio</h3>
            <p className="mt-4 text-base leading-8 text-white/75">
              O foco não está em “entregar papel”. Está em desenhar a regra do jogo que precisa existir antes da expansão, do investimento, da entrada de novos sócios ou da multiplicação de unidades, marcas e operadores.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-3xl text-[#1E2430]">Por que o escritório existe</h3>
              <p className="mt-4 text-base leading-8 text-[#5F6773]">
                Porque crescer sem estrutura cobra preço: conflito societário, incentivo desalinhado, ativo vulnerável, expansão inconsistente e negociação travada. O escritório nasce para atuar nessa camada estratégica, onde a arquitetura jurídica protege o valor do negócio e viabiliza a escala com menos improviso.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              <MetricCard number="15+" label="anos de prática em direito empresarial" />
              <MetricCard number="300+" label="empresas atendidas" />
              <MetricCard number="Premium" label="estilo de atuação estratégico e sóbrio" />
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function ContatoPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contato"
        title="Converse com o escritório"
        text="Se sua empresa está em momento de expansão, reorganização societária ou preparação para investimento, podemos iniciar pelo SRL ou por um contato direto."
      />
      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <Card className="rounded-[2rem] border-[#DDD4C7] bg-white shadow-sm">
            <CardContent className="p-8">
              <h3 className="font-serif text-3xl text-[#1E2430]">Fale conosco</h3>
              <form className="mt-8 grid gap-4">
                <Input className="h-12 rounded-2xl border-[#DDD4C7]" placeholder="Nome" />
                <Input type="email" className="h-12 rounded-2xl border-[#DDD4C7]" placeholder="E-mail" />
                <Input className="h-12 rounded-2xl border-[#DDD4C7]" placeholder="Empresa" />
                <Textarea className="min-h-[140px] rounded-2xl border-[#DDD4C7]" placeholder="Conte brevemente o momento do seu negócio" />
                <Button className="h-12 rounded-full bg-[#1D3B35] text-white hover:bg-[#15302b]">Enviar mensagem</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <IconCard icon={Phone as typeof ShieldCheck} title="WhatsApp" text="+55 (48) 99999-9999" />
            <IconCard icon={Mail as typeof ShieldCheck} title="E-mail" text="contato@peixotoesilva.com.br" />
            <IconCard icon={MapPin as typeof ShieldCheck} title="Atendimento" text="Florianópolis/SC · atuação nacional" />
            <CTAInline />
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function FAQPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="FAQ"
        title="Perguntas frequentes"
        text="Respostas objetivas para temas recorrentes sobre SRL, expansão, licenciamento, governança, captação, cronograma e confidencialidade."
      />
      <section className="py-20">
        <Container>
          <FAQBlock items={faqItems} />
        </Container>
      </section>
    </SiteShell>
  );
}

const faqItems = [
  {
    q: "O que é o SRL?",
    a: "É o Diagnóstico de Prontidão para Captação e Escala: uma leitura inicial da maturidade estrutural da empresa para crescer com menos atrito, seja por expansão, reorganização societária ou preparação para investimento.",
  },
  {
    q: "Qual a diferença entre franquia e licenciamento?",
    a: "Ambos podem apoiar crescimento, mas partem de lógicas distintas de replicação, controle, padrão, governança e transferência de know-how. O desenho adequado depende do estágio do negócio, da operação e do nível de controle desejado.",
  },
  {
    q: "Quando vale estruturar antes de trazer sócio ou investidor?",
    a: "Antes da entrada de capital ou de um novo ator estratégico. É nesse momento que papéis, alçadas, incentivos, saída, proteção de ativo e matriz decisória precisam estar claros.",
  },
  {
    q: "Quanto tempo leva o trabalho?",
    a: "Depende da complexidade, da maturidade da empresa e do escopo. O SRL ajuda justamente a organizar prioridade e a definir a trilha mais adequada de execução.",
  },
  {
    q: "O trabalho inclui apenas documentos?",
    a: "Não. O foco central está na coerência da arquitetura jurídico-empresarial. Os instrumentos são consequência do desenho, e não o ponto de partida isolado.",
  },
  {
    q: "As informações são confidenciais?",
    a: "Sim. O contato inicial e o envio de informações para o SRL são tratados de forma confidencial dentro dos limites jurídicos aplicáveis e da política de privacidade do site.",
  },
];

function FAQBlock({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="mt-8 space-y-4">
      {items.map((item, index) => (
        <AccordionItem key={item.q} value={`item-${index}`} className="rounded-[1.4rem] border border-[#DDD4C7] bg-white px-5 shadow-sm">
          <AccordionTrigger className="text-left text-base text-[#1E2430] hover:no-underline">{item.q}</AccordionTrigger>
          <AccordionContent className="pb-5 text-base leading-7 text-[#5F6773]">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function MetodologiaPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Metodologia"
        title="Clareza, regra do jogo e instrumentos coerentes"
        text="Nossa metodologia organiza crescimento em camadas: diagnóstico, desenho, governança, proteção de ativo, instrumentos integrados e plano de implementação."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["1. Leitura estratégica", "Entendemos o momento, a intenção de crescimento e as fricções já presentes.", Sparkles],
              ["2. Arquitetura", "Escolhemos a lógica estrutural mais aderente ao negócio e ao estágio atual.", Building2],
              ["3. Amarração jurídica", "Integramos governança, proteção de ativo e instrumentos.", Lock],
              ["4. Execução", "Transformamos desenho em plano de implementação objetivo.", CheckCircle2],
            ].map(([title, text, Icon]) => (
              <IconCard key={String(title)} icon={Icon as typeof ShieldCheck} title={String(title)} text={String(text)} />
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function PrivacidadePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Privacidade"
        title="Política de Privacidade"
        text="Esta página-modelo apresenta a estrutura de política de privacidade para uso em ambiente de captação de leads, contato comercial e envio de aplicação SRL. Recomenda-se revisão final com dados operacionais reais do site."
        primaryCta={undefined}
      />
      <section className="py-20">
        <Container className="max-w-4xl">
          <div className="rounded-[2rem] border border-[#DDD4C7] bg-white p-8 shadow-sm">
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl text-[#1E2430]">1. Coleta de dados</h2>
                <p className="mt-4 text-base leading-8 text-[#5F6773]">Coletamos dados fornecidos voluntariamente em formulários de contato, inscrição no SRL e eventual navegação no site.</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#1E2430]">2. Finalidade</h2>
                <p className="mt-4 text-base leading-8 text-[#5F6773]">Os dados são utilizados para contato inicial, análise de aderência do diagnóstico, comunicação institucional e melhoria da experiência do site.</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#1E2430]">3. Compartilhamento</h2>
                <p className="mt-4 text-base leading-8 text-[#5F6773]">Os dados não são comercializados. Eventual compartilhamento ocorre apenas quando necessário para operação técnica, segurança ou cumprimento legal.</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#1E2430]">4. Direitos do titular</h2>
                <p className="mt-4 text-base leading-8 text-[#5F6773]">O titular pode solicitar informações sobre tratamento, atualização, correção ou eliminação de dados, na forma da legislação aplicável.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function InsightsHubPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Insights"
        title="Conteúdo para fundadores e empresas que querem escalar com estrutura"
        text="Uma arquitetura editorial pronta para SEO, autoridade e conversão: guias de referência, artigos analíticos e ligações internas para soluções e SRL."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionTitle title="Artigos em destaque" />
              <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {posts.map((post) => (
                  <InsightCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
            <Card className="rounded-[1.8rem] border-[#DDD4C7] bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-3xl text-[#1E2430]">Guias pilares</CardTitle>
                <CardDescription className="text-base leading-7 text-[#5F6773]">Templates escaláveis para posicionamento orgânico e autoridade temática.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {guides.map((guide) => (
                  <Link key={guide.slug} to={`/guias/${guide.slug}`} className="block rounded-2xl border border-[#DDD4C7] bg-[#FAF7F2] p-4 transition hover:bg-white">
                    <div className="font-medium text-[#1E2430]">{guide.title}</div>
                    <div className="mt-2 text-sm leading-6 text-[#5F6773]">{guide.summary}</div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function GuideTemplatePage() {
  const { slug = "estruturacao-para-escala" } = useParams();
  const guide = guides.find((g) => g.slug === slug) ?? guides[0];
  const toc = ["Visão geral", "O que precisa existir", "Riscos de improviso", "Checklist prático", "Perguntas frequentes"];

  return (
    <SiteShell>
      <PageHero eyebrow="Guia" title={guide.title} text={guide.summary} secondaryCta={{ href: "/srl", label: "Aplicar SRL" }} />
      <section className="py-20">
        <Container className="grid gap-10 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="xl:sticky xl:top-28 xl:h-fit">
            <Card className="rounded-[1.6rem] border-[#DDD4C7] bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-[#1E2430]">Neste guia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {toc.map((item) => (
                  <a key={item} href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")}`} className="block text-sm text-[#5F6773] hover:text-[#1D3B35]">
                    {item}
                  </a>
                ))}
              </CardContent>
            </Card>
          </aside>
          <article className="space-y-10">
            {toc.map((section, i) => {
              const id = section.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
              return (
                <section key={section} id={id} className="rounded-[1.8rem] border border-[#DDD4C7] bg-white p-8 shadow-sm">
                  <h2 className="font-serif text-3xl text-[#1E2430]">{section}</h2>
                  <p className="mt-4 text-base leading-8 text-[#5F6773]">
                    Este é um template editorial pronto para SEO e expansão de conteúdo. Ele acomoda blocos H2/H3, narrativa estratégica, caixas de destaque, checklist prático, links internos para soluções e chamadas para o SRL ao longo da leitura.
                  </p>
                  {i === 1 && (
                    <div className="mt-6 rounded-[1.4rem] border border-[#DDD4C7] bg-[#FAF7F2] p-5">
                      <div className="text-xs uppercase tracking-[0.18em] text-[#B89A63]">Callout</div>
                      <p className="mt-3 text-base leading-7 text-[#1E2430]">Empresas prontas para escalar não dependem apenas de intenção de crescimento; dependem de coerência entre modelo, governança, ativo e instrumentos.</p>
                    </div>
                  )}
                  {i === 3 && (
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {["Papéis definidos", "Marca protegida", "Modelo replicável", "Matriz de decisão", "Incentivos alinhados", "Instrumentos coerentes"].map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-2xl border border-[#DDD4C7] bg-[#FAF7F2] p-4 text-sm text-[#1E2430]">
                          <CheckCircle2 className="h-4 w-4 text-[#1D3B35]" /> {item}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
            <Card className="rounded-[1.8rem] border-[#DDD4C7] bg-[#1D3B35] text-white shadow-sm">
              <CardContent className="p-8">
                <h3 className="font-serif text-3xl">Quer transformar leitura em decisão?</h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">Aplique o SRL para receber uma leitura objetiva da prontidão da sua empresa para captação e escala.</p>
                <Button asChild className="mt-6 rounded-full bg-[#D8C19A] text-[#1E2430] hover:bg-[#ceb37f]">
                  <Link to="/srl">Aplicar SRL</Link>
                </Button>
              </CardContent>
            </Card>
            <div className="grid gap-6 lg:grid-cols-2">
              <RelatedList title="Soluções relacionadas" items={solutionPages.slice(0, 4).map((s) => ({ label: s.title, href: `/solucoes/${s.slug}` }))} />
              <RelatedList title="Conteúdos relacionados" items={posts.map((p) => ({ label: p.title, href: `/insights/${p.slug}` }))} />
            </div>
          </article>
        </Container>
      </section>
    </SiteShell>
  );
}

function RelatedList({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <Card className="rounded-[1.7rem] border-[#DDD4C7] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="font-serif text-2xl text-[#1E2430]">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <Link key={item.href} to={item.href} className="block rounded-2xl border border-[#DDD4C7] bg-[#FAF7F2] px-4 py-3 text-[#1E2430] transition hover:bg-white">
            {item.label}
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}

function ArticleTemplatePage() {
  const { slug = posts[0].slug } = useParams();
  const post = posts.find((p) => p.slug === slug) ?? posts[0];

  return (
    <SiteShell>
      <PageHero eyebrow={post.category} title={post.title} text={post.excerpt} secondaryCta={{ href: "/srl", label: "Aplicar SRL" }} />
      <section className="py-16">
        <Container className="max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-[#5F6773]">
            <span>Peixoto e Silva</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime} de leitura</span>
          </div>
          <article className="space-y-8 rounded-[2rem] border border-[#DDD4C7] bg-white p-8 shadow-sm">
            <p className="text-lg leading-8 text-[#5F6773]">Este template foi desenhado para suportar um sistema editorial escalável, com corpo limpo, boa leitura, hierarquia sem ruído e módulos de conversão discretos para o SRL ao longo do conteúdo.</p>
            <h2 className="font-serif text-3xl text-[#1E2430]">Uma leitura estratégica, não apenas técnica</h2>
            <p className="leading-8 text-[#5F6773]">O artigo pode aprofundar contexto, erro recorrente, critérios de decisão, impactos práticos e encaminhamento estrutural. A proposta editorial não é parecer jurídico travestido de blog post, e sim conteúdo que ajuda o leitor a decidir melhor.</p>
            <div className="rounded-[1.5rem] border border-[#DDD4C7] bg-[#FAF7F2] p-6">
              <div className="font-serif text-2xl text-[#1E2430]">“Escalar sem regra do jogo gera mais atrito do que crescimento.”</div>
            </div>
            <CTAInline />
            <h3 className="font-serif text-2xl text-[#1E2430]">Estrutura sugerida</h3>
            <p className="leading-8 text-[#5F6773]">Introdução editorial, problema, implicações, critérios de decisão, checklist breve, encaminhamento e links para soluções relacionadas. Ao final, uma chamada objetiva para o SRL fecha o circuito de conversão.</p>
            <CTAInline />
          </article>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.filter((p) => p.slug !== post.slug).map((item) => (
              <InsightCard key={item.slug} post={item} />
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function CTAInline() {
  return (
    <div className="rounded-[1.6rem] border border-[#DDD4C7] bg-[linear-gradient(135deg,#FAF7F2,#FFFFFF)] p-6 shadow-sm">
      <div className="text-xs uppercase tracking-[0.18em] text-[#B89A63]">Diagnóstico</div>
      <h3 className="mt-3 font-serif text-2xl text-[#1E2430]">Aplicar SRL</h3>
      <p className="mt-3 max-w-2xl text-base leading-7 text-[#5F6773]">Receba uma leitura objetiva da prontidão da sua empresa para captação e escala, com score por dimensões e prioridades 30/60/90.</p>
      <Button asChild className="mt-5 rounded-full bg-[#1D3B35] text-white hover:bg-[#15302b]">
        <Link to="/srl">Quero aplicar o SRL</Link>
      </Button>
    </div>
  );
}

function SolutionTemplatePage() {
  const { slug = "expansao" } = useParams();
  const current = solutionPages.find((p) => p.slug === slug) ?? solutionPages[0];

  return (
    <SiteShell>
      <PageHero eyebrow="Solução" title={current.title} text={current.subtitle} secondaryCta={{ href: "/srl", label: "Aplicar SRL" }} />
      <section className="py-20">
        <Container className="space-y-10">
          <Card className="rounded-[1.8rem] border-[#DDD4C7] bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-3xl text-[#1E2430]">Momento típico de negócio</CardTitle>
            </CardHeader>
            <CardContent className="text-base leading-8 text-[#5F6773]">{current.moment}</CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-3">
            <IconCard icon={Target as typeof ShieldCheck} title="3 decisões críticas" text="Modelo, alocação de poder e proteção de ativo precisam fazer sentido entre si." />
            <IconCard icon={Briefcase as typeof ShieldCheck} title="O que entregamos" text="Desenho estrutural, governança, instrumentos integrados e roadmap de execução." />
            <IconCard icon={Clock3 as typeof ShieldCheck} title="Recorte de processo" text="Diagnóstico, desenho, amarração e priorização em ciclos de implementação." />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-[1.8rem] border-[#DDD4C7] bg-[#FAF7F2] shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-3xl text-[#1E2430]">O que normalmente precisa ser decidido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-[#5F6773]">
                {["Quem decide o quê e com qual alçada", "Como proteger marca, padrão e execução", "Quais instrumentos precisam conversar entre si"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CircleDot className="mt-1 h-4 w-4 text-[#1D3B35]" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="rounded-[1.8rem] border-[#DDD4C7] bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-3xl text-[#1E2430]">FAQ da solução</CardTitle>
              </CardHeader>
              <CardContent>
                <FAQBlock items={faqItems.slice(0, 3)} />
              </CardContent>
            </Card>
          </div>

          <CTAInline />
        </Container>
      </section>
    </SiteShell>
  );
}

function NotFoundPage() {
  return (
    <SiteShell>
      <section className="py-28">
        <Container className="text-center">
          <div className="text-xs uppercase tracking-[0.24em] text-[#B89A63]">404</div>
          <h1 className="mt-4 font-serif text-5xl text-[#1E2430]">Página não encontrada</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#5F6773]">A rota não foi localizada, mas a estrutura do site está pronta para expansão com conteúdo, soluções e páginas editoriais.</p>
          <Button asChild className="mt-8 rounded-full bg-[#1D3B35] text-white hover:bg-[#15302b]">
            <Link to="/">Voltar ao início</Link>
          </Button>
        </Container>
      </section>
    </SiteShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/como-funciona" element={<ComoFuncionaPage />} />
        <Route path="/srl" element={<SRLPage />} />
        <Route path="/solucoes" element={<SolucoesPage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/contato" element={<ContatoPage />} />
        <Route path="/insights" element={<InsightsHubPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/metodologia" element={<MetodologiaPage />} />
        <Route path="/privacidade" element={<PrivacidadePage />} />

        <Route path="/solucoes/:slug" element={<SolutionTemplatePage />} />
        <Route path="/guias/:slug" element={<GuideTemplatePage />} />
        <Route path="/insights/:slug" element={<ArticleTemplatePage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
