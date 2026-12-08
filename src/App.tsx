import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'

type Phase = 'intro' | 'storm' | 'countdown' | 'birthday' | 'letter'
const message = `Happy birthday Lina Habobtii ❤️✨ Koul 3am w Nti b 1000000 khir w toujours frhana w kyna f my life of course comme tjrs , I wish you all success and all the best in ur life bb 3ndk Blasa spécial bzaff ga3 f glbii w whdha m3ndich kifch nfhmk bsh like dymn kouna fi rhba même si mdabzine wla nza39o ndhkou.... Jamais Cheftk wla gabltk chaya thsb kli mfwte m3ak w mtla9ik w ga3 nbghik habobtii merci 3la ay haja dertiha 3la jali w i'll be with u nchlh même si mnhdrouch bzaff ngoulo wla b3ad bzf 3la b3dna bsah tjrs m3k w9t li tbghi w w9t li thtajini nchlh , enjoy Ur day bb w nchlh tkoune 3jbatk surprise love u 😘❤️`

function App() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [noCount, setNoCount] = useState(0)
  const [count, setCount] = useState(3)
  const [litCandles, setLitCandles] = useState<boolean[]>(Array(20).fill(true))
  const [wishMade, setWishMade] = useState(false)
  const [typed, setTyped] = useState(false)
  const scene = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo('.intro-card', { y: 28, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' })
    gsap.to('.petal', { y: -24, rotation: 16, duration: 3.5, repeat: -1, yoyo: true, stagger: .35, ease: 'sine.inOut' })
    gsap.to('.sparkle', { opacity: .25, scale: .7, duration: 1.8, repeat: -1, yoyo: true, stagger: .3, ease: 'sine.inOut' })
    return () => {
      gsap.killTweensOf('*')
    }
  }, [])

  useEffect(() => {
    if (phase === 'birthday') {
      gsap.fromTo('.birthday-reveal', { opacity: 0, y: 35, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: 1.25, ease: 'power3.out' })
      gsap.fromTo('.cake-wrap', { y: 40, opacity: 0, rotate: -2 }, { y: 0, opacity: 1, rotate: 0, duration: 1.4, delay: .25, ease: 'back.out(1.3)' })
      gsap.fromTo('.reveal-copy > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .15, delay: .45, ease: 'power2.out' })
    }
    if (phase === 'letter') {
      gsap.fromTo('.letter-envelope', { y: 40, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' })
      window.setTimeout(() => setTyped(true), 700)
    }
  }, [phase])

  const yes = () => {
    setPhase('countdown'); setCount(3)
    const tick = (n: number) => {
      if (n > 0) { setCount(n); window.setTimeout(() => tick(n - 1), 1050) }
      else { window.setTimeout(() => setPhase('birthday'), 550) }
    }
    window.setTimeout(() => tick(3), 250)
  }

  const no = () => {
    setNoCount(v => Math.min(v + 1, 3))
    setPhase('storm')
    window.setTimeout(() => {
      gsap.fromTo('.storm-card', { x: -9, rotation: -1 }, { x: 0, rotation: 0, duration: .65, ease: 'elastic.out(1, .35)' })
      gsap.fromTo('.reaction-burst', { scale: .2, opacity: 0, rotation: -35 }, { scale: 1, opacity: 1, rotation: 0, duration: .75, ease: 'back.out(2)' })
      gsap.fromTo('.no-petal', { y: 40, opacity: 0, scale: .3 }, { y: -80, opacity: 0, scale: 1.2, duration: 1.5, stagger: .08, ease: 'power2.out' })
    }, 40)
  }

  const toggleCandle = (index: number) => {
    setLitCandles(current => current.map((lit, i) => i === index ? !lit : lit))
  }
  const candlesOut = litCandles.every(lit => !lit)
  const noText = noCount <= 1 ? '3awdi khammi mli7 😌' : noCount === 2 ? 'Khask lyoum nkhrjlk m tlph ik twhctini 😂' : 'Linaaa! The birthday police are coming. Accept the surprise! 💗'
  const backToQuestion = () => setPhase('intro')

  return (
    <main className={`app-shell phase-${phase}`} ref={scene}>
      <div className="paper-grain" />
      <div className="ambient-glow glow-one" /><div className="ambient-glow glow-two" />
      <div className="top-mark"><span className="mark-flower">✿</span><span>A LITTLE SOMETHING FOR YOU</span><span className="mark-flower">✿</span></div>
      <div className="floating-decor" aria-hidden="true">
        <span className="petal petal-one">✿</span><span className="petal petal-two">✧</span><span className="petal petal-three">❀</span><span className="petal petal-four">✧</span><span className="sparkle sparkle-one">✦</span><span className="sparkle sparkle-two">✧</span><span className="sparkle sparkle-three">✦</span>
      </div>

      {phase === 'intro' && <section className="intro-card">
        <div className="eyebrow"><span /> A MOMENT JUST FOR YOU <span /></div>
        <div className="tiny-bloom">✿</div>
        <p className="script-kicker">For the birthday girl</p>
        <h1>Some days deserve<br/><em>a little magic.</em></h1>
        <p className="intro-message">I have a little surprise for you…</p>
        <div className="ornament-line"><i /><span>♡</span><i /></div>
        <p className="question">Are you ready, Habobtii?</p>
        <div className="button-row">
          <button className="btn btn-primary" onClick={yes}>YES, LET'S GO <ArrowRight size={16}/></button>
          <button className="btn btn-quiet" onClick={no}>NO, NOT YET</button>
        </div>
        <p className="tiny-note">made with a little extra love ♡</p>
      </section>}

      {phase === 'storm' && <section className="intro-card storm-card">
        <div className={`lina-avatar flower-avatar anger-${Math.min(noCount, 3)}`} role="img" aria-label="A cute little flower character getting adorably annoyed">
          <svg className="avatar-portrait flower-portrait" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="petal" cx="35%" cy="28%" r="75%"><stop stopColor="#fff9f4"/><stop offset=".62" stopColor="#ffc9dc"/><stop offset="1" stopColor="#ed91b4"/></radialGradient>
              <radialGradient id="flowerFace" cx="35%" cy="25%" r="80%"><stop stopColor="#fff8df"/><stop offset=".7" stopColor="#ffe8ad"/><stop offset="1" stopColor="#f6cf83"/></radialGradient>
              <linearGradient id="stem" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8dc58d"/><stop offset="1" stopColor="#4f9d72"/></linearGradient>
            </defs>
            <ellipse cx="90" cy="166" rx="48" ry="7" fill="#bd829b" opacity=".13"/>
            <path d="M90 124q-2 20 0 37" fill="none" stroke="url(#stem)" strokeWidth="8" strokeLinecap="round"/>
            <path d="M89 147q-23-18-34-5 13 22 34 15M91 151q20-20 34-9-8 21-34 19" fill="#81bd87" stroke="#579e72" strokeWidth="2"/>
            <g className="flower-petals" fill="url(#petal)" stroke="#e78eae" strokeWidth="1.7">
              <ellipse cx="90" cy="35" rx="18" ry="28"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(45 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(90 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(135 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(180 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(225 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(270 90 90)"/>
              <ellipse cx="90" cy="35" rx="18" ry="28" transform="rotate(315 90 90)"/>
            </g>
            <circle cx="90" cy="90" r="43" fill="url(#flowerFace)" stroke="#e7bd77" strokeWidth="2"/>
            <ellipse cx="67" cy="105" rx="13" ry="7" fill="#f39aaa" opacity=".55"/>
            <ellipse cx="113" cy="105" rx="13" ry="7" fill="#f39aaa" opacity=".55"/>
            <g className="flower-brows" fill="none" stroke="#80586a" strokeWidth="4" strokeLinecap="round">
              <path d="M65 76q9-7 17 0"/>
              <path d="M98 76q9-7 17 0"/>
            </g>
            <g className="flower-eyes" fill="#674c60">
              <ellipse cx="74" cy="88" rx="4.5" ry="7"/>
              <ellipse cx="106" cy="88" rx="4.5" ry="7"/>
              <circle cx="75.5" cy="85.5" r="1.8" fill="#fff"/>
              <circle cx="107.5" cy="85.5" r="1.8" fill="#fff"/>
            </g>
            <path d="M82 105q8 10 16 0" className="flower-mouth" fill="none" stroke="#b86b79" strokeWidth="3.5" strokeLinecap="round"/>
            <path d="M42 55q-8-8-13-1m111 2q9-9 15-2" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8"/>
            <path d="M142 28q9-10 17-3m-8-12q-1 9 7 13m-17 9q8-5 15-1" className="anger-mark" fill="none" stroke="#e85e9b" strokeWidth="5" strokeLinecap="round"/>
            <path d="M39 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff1a8"/>
            <path d="M137 119l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff1a8"/>
          </svg>
        </div>
        <p className="script-kicker">Excuse me?!</p>
        <h1 className="storm-title">{noText}</h1>
        <p className="storm-sub">I prepared all this for you… and that's your answer? 🥺</p>
        <div className="reaction-petals" aria-hidden="true">{Array.from({length:12},(_,i)=><span className="no-petal" key={i}>✿</span>)}</div>
        <div className="button-row">
          <button className="btn btn-primary" onClick={yes}>FINE, I'M READY <ArrowRight size={16}/></button>
          <button className="btn btn-quiet" onClick={no}>STILL NO 🙈</button>
        </div>
        <button className="text-back" onClick={backToQuestion}>← Let me think again</button>
      </section>}

      {phase === 'countdown' && <section className="countdown-stage">
        <div className="countdown-flower">✿</div>
        <p className="script-kicker">Close your eyes, Habobtii</p>
        <h1 className="count-number">{count}</h1>
        <p className="count-caption">{count > 0 ? 'Make a little wish…' : 'Here comes your moment ♡'}</p>
      </section>}

      {phase === 'birthday' && <section className="birthday-reveal">
        <div className="reveal-copy">
          <p className="script-kicker">Today is all about you</p>
          <h1>Happy birthday,<br/><em>Lina</em><span className="heart-dot">♡</span></h1>
          <p className="reveal-sub">May your world always feel as lovely as you make ours.</p>
        </div>
        <div className="cake-wrap">
          <div className="cake-sparkle s1">✦</div><div className="cake-sparkle s2">✧</div><div className="cake-sparkle s3">✦</div>
          <div className="cake-flower flower-left">✿</div><div className="cake-flower flower-right">❀</div>
          <div className="candle-ring">{litCandles.map((lit, i) => <button key={i} className={`candle-button ${lit ? 'is-lit' : 'is-out'}`} style={{'--candle-index': i} as React.CSSProperties} onClick={() => toggleCandle(i)} aria-label={`${lit ? 'Blow out' : 'Relight'} candle ${i+1}`} title={`${lit ? 'Blow out' : 'Relight'} candle ${i+1}`}><span className="candle-stick"/>{lit && <span className="flame"/>}</button>)}</div>
          <div className="cake-top"><span className="cake-berry">●</span><span className="cake-berry">●</span><span className="cake-berry">●</span><span className="cake-berry">●</span><span className="cake-berry">●</span></div>
          <div className="cake-body"><span className="icing-drip d1"/><span className="icing-drip d2"/><span className="icing-drip d3"/><span className="cake-number">20</span><span className="cake-script">sweetest wishes</span></div>
          <div className="cake-plate"/><div className="cake-shadow"/>
        </div>
        <div className="candle-instruction">{candlesOut ? 'You did it! Make your birthday wish, Lina! ✨' : `Tap each flame to blow it out · ${litCandles.filter(Boolean).length} candles still glowing`}</div>
        <div className="birthday-actions">
          <p className="little-wish">{candlesOut ? 'Your wish is on its way ♡' : 'Twenty little lights, twenty wishes'} <span>♡</span></p>
          <button className="btn btn-primary gift-btn" onClick={() => setPhase('letter')}>SEE YOUR GIFT <ArrowDown size={16}/></button>
        </div>
      </section>}

      {phase === 'letter' && <section className="letter-stage">
        <div className="letter-heading"><p className="script-kicker">A few words from my heart</p><h1>For you, <em>Lina.</em></h1></div>
        <div className="letter-envelope">
          <div className="envelope-back"/>
          <article className="letter-card">
            <div className="letter-top"><span>WITH LOVE, ALWAYS</span><span>♡</span></div>
            <div className="letter-bloom">✿</div>
            <p className={`letter-text ${typed ? 'is-visible' : ''}`}>{message}</p>
            <div className="letter-sign">To Lina <span>"Habobtii 🌸❤️"</span></div>
            <div className="letter-footer">YOU ARE A LITTLE PIECE OF SUNSHINE <span>✧</span></div>
          </article>
          <div className="envelope-front"><span>♡</span></div>
        </div>
      </section>}

      <footer className="site-footer"><span>✿</span> A LITTLE WORLD, MADE JUST FOR LINA <span>✿</span></footer>
    </main>
  )
}
export default App
