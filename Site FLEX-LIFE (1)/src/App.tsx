import { FormEvent, useState } from "react";

const navItems = [
  ["Início", "#inicio"],
  ["Sobre nós", "#sobre"],
  ["Produtos", "#produtos"],
  ["Nosso projeto", "#flex-prato"],
  ["Contato", "#contato"],
];

const steps = [
  { title: "Fechado e seguro", text: "Sua refeição protegida no caminho.", position: "0% 0%" },
  { title: "Aberto como prato", text: "Uma mudança simples, sem trocar de recipiente.", position: "100% 0%" },
  { title: "Pronto para servir", text: "Mais conforto para comer onde estiver.", position: "0% 100%" },
  { title: "Cabe na rotina", text: "Compacto para levar em qualquer mochila.", position: "100% 100%" },
];

const products = [
  { name: "Flex Bottle", text: "A garrafa que diminui conforme você bebe.", position: "0% 0%" },
  { name: "Nest Pot", text: "Pote retrátil para uma rotina sem volume.", position: "50% 0%" },
  { name: "Move Kit", text: "Organização modular para tudo ter seu lugar.", position: "100% 0%" },
  { name: "Fold & Cook", text: "Utensílios leves que se dobram para guardar.", position: "0% 100%" },
  { name: "Expand Box", text: "Mais espaço apenas quando você precisa.", position: "50% 100%" },
  { name: "Loop Case", text: "Acessório multifuncional para dias em movimento.", position: "100% 100%" },
];

function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg className={direction === "down" ? "rotate-90" : ""} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2c.7 5.5 4.5 9.3 10 10-5.5.7-9.3 4.5-10 10-.7-5.5-4.5-9.3-10-10 5.5-.7 9.3-4.5 10-10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className={`brand ${light ? "text-white" : "text-[#315545]"}`} aria-label="Flex-Life, início">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span>FLEX<span className="font-light">—LIFE</span></span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <main className="overflow-hidden bg-[#fcfaf6] text-[#426B59]">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="page-width flex h-24 items-center justify-between">
          <Brand />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="nav-link">{label}</a>
            ))}
          </nav>
          <a href="#contato" className="button button-dark hidden lg:inline-flex">
            Fale com a gente <ArrowIcon />
          </a>
          <button
            type="button"
            className="menu-button lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={menuOpen ? "translate-y-[5px] rotate-45" : ""} />
            <span className={menuOpen ? "opacity-0" : ""} />
            <span className={menuOpen ? "-translate-y-[5px] -rotate-45" : ""} />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav lg:hidden" aria-label="Navegação móvel">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="inicio" className="relative min-h-[820px] pt-32">
        <div className="hero-blob" />
        <div className="page-width grid min-h-[680px] items-center gap-12 lg:grid-cols-[.88fr_1.12fr]">
          <div className="relative z-10 pt-12 lg:pt-0">
            <div className="eyebrow"><SparkIcon /> Design que se adapta à vida</div>
            <h1 className="mt-7 max-w-[650px] text-[3.35rem] leading-[.98] tracking-[-.055em] text-[#315545] sm:text-[4.6rem] lg:text-[5.45rem]">
              A flexibilidade que <em className="font-serif font-normal text-[#719886]">transforma</em> o seu dia.
            </h1>
            <p className="mt-7 max-w-[570px] text-lg leading-8 text-[#587365]">
              Criamos soluções inteligentes e multifuncionais para tornar sua rotina mais prática, leve e inovadora.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href="#produtos" className="button button-dark">Conheça nossos produtos <ArrowIcon /></a>
              <a href="#flex-prato" className="text-link">Descubra o Flex-Prato <ArrowIcon direction="down" /></a>
            </div>
            <div className="mt-12 flex items-center gap-8 text-sm text-[#587365]">
              <div><strong className="block text-2xl text-[#315545]">2 em 1</strong> mais função</div>
              <span className="h-10 w-px bg-[#b8cbbf]" />
              <div><strong className="block text-2xl text-[#315545]">−60%</strong> menos volume</div>
              <span className="h-10 w-px bg-[#b8cbbf]" />
              <div><strong className="block text-2xl text-[#315545]">100%</strong> reutilizável</div>
            </div>
          </div>
          <div className="relative z-10 mt-8 lg:mt-0">
            <div className="hero-image-wrap">
              <img src="/images/flex-hero.png" alt="Flex-Prato em suas formas de pote e prato com uma refeição saudável" className="h-full w-full object-cover" />
              <div className="floating-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8E6D5]"><SparkIcon /></span>
                <div><strong className="block text-[#315545]">Flex-Prato</strong><span>Do pote ao prato em segundos</span></div>
              </div>
            </div>
            <div className="absolute -bottom-9 right-3 hidden h-32 w-32 items-center justify-center rounded-full border border-[#426B59]/20 bg-[#f5eddf] text-center text-xs font-semibold uppercase tracking-[.16em] sm:flex">
              feito para<br />acompanhar<br />você
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="section-space bg-white">
        <div className="page-width grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="relative">
            <div className="image-frame">
              <img src="/images/studio-team.png" alt="Equipe Flex-Life desenvolvendo protótipos em estúdio" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-3 rounded-[26px] bg-[#C9E3F5] px-7 py-6 shadow-sm sm:right-8">
              <span className="text-4xl font-medium text-[#315545]">Ideias</span>
              <p className="mt-1 text-sm">que ganham novas formas.</p>
            </div>
          </div>
          <div>
            <div className="section-label">01 — Sobre a Flex-Life</div>
            <h2 className="section-title mt-6">Objetos melhores.<br /><em>Rotinas mais leves.</em></h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#587365]">
              A Flex-Life nasceu com o propósito de transformar objetos do cotidiano em soluções mais inteligentes. Desenvolvemos produtos multifuncionais que unem praticidade, criatividade e design, buscando facilitar a vida das pessoas e otimizar seus espaços.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="mini-value"><span>01</span><strong>Design com propósito</strong></div>
              <div className="mini-value"><span>02</span><strong>Menos excessos</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section id="flex-prato" className="section-space bg-[#315545] text-white">
        <div className="page-width">
          <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <div className="section-label !text-[#C8E6D5]">02 — Nosso principal projeto</div>
              <h2 className="mt-6 text-5xl leading-none tracking-[-.045em] sm:text-7xl">Um só produto.<br /><em className="font-serif font-normal text-[#C8E6D5]">Duas possibilidades.</em></h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/70 lg:pb-2">
              O Flex-Prato combina as funções de pote e prato em um único produto. Armazene, transporte e aproveite sua refeição com mais praticidade — sem levar recipientes separados.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article key={step.title} className="step-card">
                <div className="step-image" style={{ backgroundPosition: step.position }} role="img" aria-label={step.title} />
                <div className="p-6">
                  <span className="text-xs text-[#C8E6D5]">0{index + 1}</span>
                  <h3 className="mt-3 text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{step.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
            {["Economia de espaço", "Fácil transporte", "Design multifuncional", "Refeições mais práticas", "Para estudo e trabalho"].map((benefit) => (
              <div key={benefit} className="flex min-h-24 items-center gap-3 bg-[#315545] p-5 text-sm">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8E6D5] text-[#315545]">✓</span>{benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="section-space">
        <div className="page-width">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="section-label">03 — Universo Flex</div>
              <h2 className="section-title mt-6">Soluções que <em>se movem</em><br />com a sua rotina.</h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-[#587365]">Uma família de objetos pensada para ocupar menos espaço e abrir mais possibilidades.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <article key={product.name} className="product-card group">
                <div className="product-image" style={{ backgroundPosition: product.position }} role="img" aria-label={product.name}>
                  <span className="product-number">0{index + 1}</span>
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div><h3 className="text-xl text-[#315545]">{product.name}</h3><p className="mt-2 text-sm leading-6 text-[#6b8176]">{product.text}</p></div>
                  <span className="product-arrow"><ArrowIcon /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#f1e9dd]">
        <div className="page-width">
          <div className="text-center">
            <div className="section-label justify-center">04 — O jeito Flex-Life</div>
            <h2 className="section-title mt-6">Menos complicação.<br /><em>Mais vida.</em></h2>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Praticidade", "Soluções intuitivas que simplificam sua rotina.", "↗"],
              ["Flexibilidade", "Produtos adaptáveis a diferentes necessidades.", "≈"],
              ["Economia de espaço", "O melhor aproveitamento em qualquer ambiente.", "⌁"],
              ["Inovação", "Criatividade aplicada aos pequenos momentos.", "✦"],
            ].map(([title, text, icon]) => (
              <article key={title} className="value-card">
                <span className="value-icon">{icon}</span>
                <h3 className="mt-8 text-xl text-[#315545]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6b8176]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="section-space bg-[#C9E3F5]">
        <div className="page-width grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <div>
            <div className="section-label">05 — Contato</div>
            <h2 className="section-title mt-6">Vamos transformar o <em>cotidiano juntos?</em></h2>
            <p className="mt-7 max-w-md text-base leading-7 text-[#587365]">Tem uma ideia, quer saber mais sobre nossos produtos ou construir uma parceria? A conversa começa aqui.</p>
            <div className="mt-10 flex gap-3">
              {["in", "ig", "be"].map((social) => <a key={social} href="#" className="social-link" aria-label={social}>{social}</a>)}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Seu nome<input required name="name" type="text" placeholder="Como podemos te chamar?" /></label>
            <label>Seu e-mail<input required name="email" type="email" placeholder="voce@email.com" /></label>
            <label>Mensagem<textarea required name="message" rows={4} placeholder="Conte um pouco sobre sua ideia..." /></label>
            <button className="button button-dark w-full justify-center sm:w-auto" type="submit">Enviar mensagem <ArrowIcon /></button>
            {sent && <p className="text-sm font-medium text-[#315545]" role="status">Mensagem preparada com sucesso. Obrigado pelo contato!</p>}
          </form>
        </div>
      </section>

      <footer className="bg-[#25483a] py-14 text-white">
        <div className="page-width">
          <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div><Brand light /><p className="mt-5 max-w-sm text-sm leading-6 text-white/55">Produtos flexíveis, multifuncionais e inovadores para uma vida mais simples.</p></div>
            <div><h3 className="text-xs uppercase tracking-[.18em] text-[#C8E6D5]">Navegue</h3><div className="mt-5 grid gap-3 text-sm text-white/65">{navItems.slice(0, 4).map(([label, href]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}</div></div>
            <div><h3 className="text-xs uppercase tracking-[.18em] text-[#C8E6D5]">Fale com a gente</h3><a href="mailto:ola@flexlife.com.br" className="mt-5 block text-sm text-white/65 hover:text-white">ola@flexlife.com.br</a></div>
          </div>
          <div className="flex flex-col gap-3 pt-8 text-xs text-white/40 sm:flex-row sm:justify-between"><p>© 2025 FLEX-LIFE. Todos os direitos reservados.</p><p>Design inteligente para viver melhor.</p></div>
        </div>
      </footer>
    </main>
  );
}

export default App;
