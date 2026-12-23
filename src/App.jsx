import { useState } from 'react'
import { medica, zap, locais, mapaEmbed, mapaLink, areas, sinais, levar, perguntas } from './dados.js'

const h2 = 'font-display text-3xl font-semibold leading-tight text-mar md:text-4xl'
const olho = 'mb-3 text-xs font-bold uppercase tracking-[0.2em] text-terra'
const links = [['#areas', 'Atuação'], ['#consultorio', 'Consultório'], ['#sinais', 'Sinais de atenção'], ['#consulta', 'A consulta'], ['#locais', 'Onde atende'], ['#duvidas', 'Dúvidas']]
const registro = [medica.crm, medica.rqe].filter(Boolean).join(' · ') || 'CRM e RQE: preencher antes de publicar'
const fora = { target: '_blank', rel: 'noreferrer' }

function Retrato() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="forma absolute inset-0 translate-x-4 translate-y-4 border border-terra/40" aria-hidden="true" />
      <div className="forma relative aspect-[4/5] overflow-hidden bg-menta">
        {medica.foto ? <img src={medica.foto} alt={medica.nome} className="h-full w-full object-cover" /> : (
          <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label="Ilustração de um arco e blocos de brincar">
            <circle cx="200" cy="190" r="34" fill="#E9C77B" />
            <g fill="none" strokeWidth="7" strokeLinecap="round" stroke="#12394A"><path d="M80 340a120 120 0 01240 0" /><path d="M108 340a92 92 0 01184 0" opacity=".55" /><path d="M136 340a64 64 0 01128 0" stroke="#B65F45" /></g>
            <path d="M60 396H340" stroke="#12394A" strokeWidth="2" />
            <rect x="146" y="346" width="50" height="50" rx="6" fill="#12394A" />
            <rect x="204" y="346" width="50" height="50" rx="6" fill="#B65F45" />
          </svg>
        )}
      </div>
    </div>
  )
}

const icones = [
  'M12 21v-8M12 13C12 8 8 6 4 6c0 5 3 7 8 7zM12 11c0-5 3-8 8-8 0 6-3 8-8 8z',
  'M12 12c-2-3-3-4-5-4a4 4 0 000 8c2 0 3-1 5-4zm0 0c2 3 3 4 5 4a4 4 0 000-8c-2 0-3 1-5 4z',
  'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01',
]

function Agendar() {
  const [f, setF] = useState({ nome: '', idade: '', cidade: locais[0].cidade, periodo: 'Manhã' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  function enviar(e) {
    e.preventDefault()
    window.open(zap(`Olá! Meu nome é ${f.nome} e gostaria de agendar uma consulta com a ${medica.nome} em ${f.cidade}. Idade da criança: ${f.idade}. Período preferido: ${f.periodo.toLowerCase()}.`), '_blank', 'noopener')
  }
  return (
    <form onSubmit={enviar} className="rounded-2xl bg-white p-6 text-tinta shadow-xl md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Nome do responsável<input className="campo" required maxLength="60" autoComplete="name" value={f.nome} onChange={set('nome')} /></label>
        <label>Idade da criança<input className="campo" required maxLength="20" placeholder="ex.: 3 anos" value={f.idade} onChange={set('idade')} /></label>
        <label>Cidade<select className="campo" value={f.cidade} onChange={set('cidade')}>{locais.map((l) => <option key={l.cidade}>{l.cidade}</option>)}</select></label>
        <label>Período preferido<select className="campo" value={f.periodo} onChange={set('periodo')}><option>Manhã</option><option>Tarde</option></select></label>
      </div>
      <button className="btn-terra mt-6 w-full">Enviar pelo WhatsApp</button>
      <p className="mt-3 text-sm text-tinta/70">Abre o WhatsApp com a mensagem pronta. Não envie laudos ou diagnósticos neste primeiro contato.</p>
    </form>
  )
}

export default function App() {
  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-mar/10 bg-areia/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3" aria-label="Principal">
          <a href="#inicio" className="flex items-center gap-3 leading-tight">{medica.avatar && <img src={medica.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />}<span><span className="block font-display text-lg font-semibold text-mar md:text-xl">{medica.nome}</span><span className="text-xs font-bold uppercase tracking-widest text-mar/60">{medica.titulo}</span></span></a>
          <div className="hidden gap-6 text-sm font-bold lg:flex">{links.map(([h, r]) => <a key={h} href={h} className="hover:text-mar hover:underline">{r}</a>)}</div>
          <a className="btn !px-4 !py-2" href="#agendar">Agendar</a>
        </nav>
        <div className="flex flex-wrap justify-center gap-x-4 px-5 pb-2 text-xs font-bold lg:hidden">{links.map(([h, r]) => <a key={h} href={h}>{r}</a>)}</div>
      </header>

      <main>
        <section id="inicio" className="overflow-hidden bg-areia">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.15fr_.85fr] md:py-24">
            <div>
              <p className={olho}>Neuropediatria · Rio de Janeiro e Bahia</p>
              <h1 className="font-display text-4xl font-semibold leading-[1.12] text-mar lg:text-[3.5rem]">Cada criança se desenvolve do <em className="text-terra">seu jeito</em></h1>
              <p className="my-6 max-w-xl text-lg">Neuropediatria com atenção ao desenvolvimento infantil, ao autismo e ao TDAH, com escuta e orientação para a família.</p>
              <div className="flex flex-wrap gap-3"><a className="btn-terra" href="#agendar">Agendar consulta</a><a className="btn-linha" href="#sinais">Quando procurar?</a></div>
              <p className="mt-8 text-sm font-bold text-mar/70">{medica.nome} · Médica · {registro}</p>
            </div>
            <Retrato />
          </div>
        </section>

        <section id="areas" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className={olho}>Atuação</p><h2 className={h2}>Como a neuropediatria pode ajudar</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {areas.map((a, i) => (
              <article key={a.titulo} className="cartao flex flex-col p-7">
                <svg viewBox="0 0 24 24" className="mb-5 h-9 w-9 text-terra" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icones[i]} /></svg>
                <h3 className="font-display text-xl font-semibold text-mar">{a.titulo}</h3><p className="mt-3 flex-1 text-tinta/80">{a.texto}</p>
                <a className="mt-6 border-t border-mar/10 pt-4 text-sm font-bold text-mar hover:text-terra" href={zap(`Olá! Gostaria de saber sobre consulta: ${a.titulo}.`)} {...fora}>Tirar dúvida →</a>
              </article>
            ))}
          </div>
        </section>

        {medica.consultorio && (
          <section id="consultorio" className="bg-areia">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
              <img src={medica.consultorio} alt="Consultório com brinquedos, cozinha infantil, livros e tapete do sistema solar" loading="lazy" className="w-full rounded-2xl shadow-lg" />
              <div><p className={olho}>O consultório</p><h2 className={h2}>Um espaço pensado para a criança</h2>
                <p className="mt-4 text-lg">Brinquedos, livros e faz de conta ajudam a criança a se sentir à vontade, e brincando ela também mostra como se comunica e interage.</p>
                <a className="btn mt-6" href="#agendar">Agendar consulta</a></div>
            </div>
          </section>
        )}

        <section id="sinais" className="bg-menta">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <div><p className={olho}>Sinais de atenção</p><h2 className={h2}>Quando vale a pena procurar avaliação?</h2>
              <p className="mt-4 text-lg">Um sinal isolado não significa diagnóstico. Se algo preocupa você, converse com um especialista, sem esperar “passar sozinho”.</p></div>
            <ul className="cartao divide-y divide-mar/10 px-6">{sinais.map((s) => <li key={s} className="flex items-start gap-4 py-4"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terra" />{s}</li>)}</ul>
          </div>
        </section>

        <section id="consulta" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className={olho}>A consulta</p><h2 className={h2}>Do agendamento ao acompanhamento</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[['Agendamento', 'Envie a mensagem pelo WhatsApp e combine a cidade e o horário.'], ['Avaliação', 'Conversa sobre a história da criança e observação do desenvolvimento.'], ['Orientação', 'Explicação dos próximos passos e, quando indicado, exames, terapias e retornos.']].map(([t, d], i) => (
              <li key={t} className="border-t border-mar/20 pt-5"><span className="font-display text-sm text-terra">0{i + 1}</span><h3 className="mt-2 font-display text-xl font-semibold text-mar">{t}</h3><p className="mt-2 text-tinta/80">{d}</p></li>
            ))}
          </ol>
          <div className="mt-12 rounded-xl bg-menta p-7"><h3 className="font-display text-xl font-semibold text-mar">O que levar</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">{levar.map((l) => <li key={l} className="flex gap-3"><span aria-hidden="true" className="font-bold text-terra">✓</span>{l}</li>)}</ul></div>
        </section>

        <section id="locais" className="bg-areia">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <p className={olho}>Onde atende</p><h2 className={h2}>Três cidades, dois estados</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {locais.map((l) => (
                <article key={l.cidade} className="cartao flex flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-mar">{l.cidade} <span className="text-base text-mar/60">{l.uf}</span></h3>
                  <p className="mt-2 flex-1">{l.endereco || 'Consulte o local e as datas de atendimento pelo WhatsApp.'}</p>
                  <a className="mt-4 font-bold text-mar underline" href={zap(`Olá! Gostaria de agendar uma consulta em ${l.cidade}.`)} {...fora}>Agendar nesta cidade</a>
                </article>
              ))}
            </div>
            <iframe title="Mapa do consultório em Campos" src={mapaEmbed} loading="lazy" className="mt-8 h-72 w-full rounded-xl border-0" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn-linha mt-4" href={mapaLink} {...fora}>Abrir no Google Maps</a>
          </div>
        </section>

        <section id="duvidas" className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className={olho}>Dúvidas frequentes</p><h2 className={h2}>Antes da consulta</h2>
          <div className="mt-8 grid gap-3">{perguntas.map(([p, r]) => <details key={p} className="rounded-xl border border-mar/10 bg-white p-5"><summary className="cursor-pointer font-bold text-mar">{p}</summary><p className="mt-3">{r}</p></details>)}</div>
        </section>

        <section id="agendar" className="bg-mar text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <div><h2 className="font-display text-4xl font-semibold leading-tight">Vamos conversar sobre o seu filho?</h2>
              <p className="mt-4 text-lg text-white/90">Preencha os dados e envie. A equipe responde com os horários disponíveis.</p>
              <p className="mt-6 font-bold">WhatsApp: <a className="underline" href={zap()} {...fora}>{medica.telefone}</a><br />Instagram: <a className="underline" href={medica.instagram} {...fora}>@drahellenice</a></p></div>
            <Agendar />
          </div>
        </section>
      </main>

      <footer className="bg-tinta px-5 pb-24 pt-8 text-center text-sm text-white/85">
        <p className="font-bold">{medica.nome} · Médica · {registro}</p>
        <p className="mt-2">Conteúdo informativo. Não substitui a consulta médica. Em caso de urgência, ligue 192 (SAMU) ou vá ao pronto-socorro.</p>
      </footer>
      <a href={zap()} {...fora} className="btn-terra fixed bottom-4 right-4 z-20 shadow-xl">WhatsApp</a>
    </div>
  )
}
