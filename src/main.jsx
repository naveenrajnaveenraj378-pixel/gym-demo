import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/inter'
import './style.css'
import './motion.css'
import './details.css'
import { useScrollMotion } from './motion'
import { links, stats, services, benefits, plans, faq, socials, chatURL } from './content'

function Logo() {
  return <a href="#home" className="logo">
    <svg aria-hidden="true" viewBox="0 0 34 32" fill="currentColor">
      <path d="M9 1h25l-2 7H7zM6 12h21l-2 7H12L8 31H0z"/>
    </svg>
    FORGE <span>FITNESS</span>
  </a>
}

const servicePaths = [
  'M2 10v8M6 6v16M10 9v10M10 14h8M18 9v10M22 6v16M26 10v8',
  'M1 15h6l4-10 5 18 4-12 2 4h5',
  'M19 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM4 25v-2a7 7 0 0 1 7-7h6a7 7 0 0 1 7 7v2M16 21h4',
  'M9 12 7 7a3 3 0 0 1 3-4h8a3 3 0 0 1 3 4l-2 5M8 25a9 9 0 1 1 12 0ZM12 16h4'
]

function TrainingBand() {
  return <div className="training-band" aria-hidden="true">
    <div>{['Lift','Move','Recover','Repeat'].map(word=><span key={word}>{word}</span>)}</div>
  </div>
}

function NavLinks({ onChoose }) {
  return links.map(([id,label])=><a key={id} href={'#'+id} onClick={onChoose}>{label}</a>)
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function Header() {
  const [open,setOpen] = useState(false)
  const header = useRef(null)
  const trigger = useRef(null)
  useEffect(()=>{
    if (!open) return
    function close(event) {
      if (event.key==='Escape') {
        setOpen(false)
        trigger.current.focus()
      } else if (event.type==='pointerdown' && !header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown',close)
    document.addEventListener('pointerdown',close)
    return ()=>{
      document.removeEventListener('keydown',close)
      document.removeEventListener('pointerdown',close)
    }
  },[open])
  return <header ref={header} className="flex items-center justify-between" onBlur={e=>{
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <Logo/>
    <nav className="desktop-nav" aria-label="Main"><NavLinks/></nav>
    <div className="flex items-center gap-4">
      <a className="btn" href="#membership" onClick={()=>setOpen(false)}>Join now <Arrow/></a>
      <button className="menu-toggle" ref={trigger} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}><i/><i/></button>
    </div>
    <nav id="mobile-menu" hidden={!open} aria-label="Mobile"><NavLinks onChoose={()=>setOpen(false)}/></nav>
  </header>
}

function Hero() {
  return <section id="home" className="hero">
    <div className="hero-photo"><img src="/Home.png" alt="Sunlit training floor with rows of strength machines" fetchPriority="high"/></div>
    <div className="wrap relative flex flex-col">
      <Header/>
      <div className="intro">
        <div className="eyebrow">Strength Club &nbsp; / &nbsp; Bengaluru</div>
        <h1>Built for<br/><span>Strength.</span></h1>
        <p>Lift with purpose. Get hands-on coaching and the space to train at your own pace.</p>
        <div className="actions flex">
          <a className="btn" href="#membership">Join now <Arrow/></a>
          <a className="btn outline-btn" href="#services">What we do <Arrow/></a>
        </div>
      </div>
      <div className="strip justify-between items-center">
        <a href="#about"><span aria-hidden="true">↓</span> Scroll to explore</a>
        <span>Koramangala &nbsp; / &nbsp; Open daily &nbsp; 5 am – 11 pm</span>
      </div>
    </div>
  </section>
}

function Photo({ name, file, alt }) {
  return <div className={'photo '+name}><img src={'/'+file+'.png'} alt={alt} loading="lazy" /></div>
}

function Heading({ label, children }) {
  return <div className="heading"><div className="eyebrow">{label}</div><h2>{children}</h2></div>
}

function Club() {
  return <>
    <section id="about" className="coal">
      <div className="wrap about">
        <div className="contents md:grid md:gap-[30px]">
          <Heading label="About Forge">A place to<br/>get strong.</Heading>
          <div className="pair grid grid-cols-2">
            <Photo name="cycles" file="CardioStudio" alt="Stationary bikes by the studio windows"/>
            <Photo name="bells" file="CardioStudio" alt="Kettlebells on the gym floor"/>
          </div>
        </div>
        <div className="contents md:grid md:gap-7">
        <p>We started Forge in Koramangala with a few racks and a simple idea. Everyone deserves a coach who remembers their name and a plan that fits their life.</p>
        <div className="numbers">
          <dl className="grid grid-cols-2">{stats.map(([num,label])=><div key={label} className="flex flex-col-reverse gap-1"><dt>{label}</dt><dd>{num}</dd></div>)}</dl>
          <small>Illustrative statistics for this demo.</small>
        </div>
        </div>
      </div>
    </section>
    <section className="wrap split" id="services">
      <h2>What we do</h2>
      <dl>{services.map(([name,text],i)=><div className="service" key={name}>
        <dt>
          <svg aria-hidden="true" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <path d={servicePaths[i]}/>
          </svg>
          {name}
        </dt>
        <dd>{text}</dd>
      </div>)}</dl>
    </section>
    <section className="coal">
      <div className="wrap edge">
        <Heading label="Why Forge">The Forge Edge.</Heading>
        <ol>{benefits.map((name,i)=><li key={name}><span>0{i+1}</span>{name}</li>)}</ol>
        <Photo name="weights" file="FreeWeights" alt="Rack of dumbbells"/>
      </div>
    </section>
    <section id="gallery" className="wrap gallery">
      <div><Heading label="Gallery">Inside Forge.</Heading><p>Lift in the free weights area, then head to the sprint lane for sled pushes and short sprints.</p></div>
      <div className="photos grid">
        <Photo name="floor" file="MainFloor" alt="Wide view of the lifting platforms and benches"/>
        <Photo name="track" file="FreeWeights" alt="Indoor sprint track with a weighted sled"/>
        <Photo name="chalk" file="ChalkStation" alt="A lifter chalking up before a set"/>
      </div>
    </section>
    <TrainingBand/>
  </>
}

function Membership({ choose }) {
  const [selected, setSelected] = useState(null)
  const activeCard = useRef(null)
  const [compare, setCompare] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const update = () => setCompare(desktop.matches)
    desktop.addEventListener('change', update)
    return () => desktop.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!selected || !activeCard.current) return
    const card = activeCard.current
    const rect = card.getBoundingClientRect()
    if (rect.top < 16 || rect.bottom > window.innerHeight - 88) {
      card.scrollIntoView({ block: 'start' })
    } else if (!compare) {
      const list = card.parentElement
      if (list.offsetHeight <= window.innerHeight - 104 && list.getBoundingClientRect().bottom > window.innerHeight - 88) {
        list.scrollIntoView({ block: 'center' })
      }
    }
  }, [selected, compare])
  return <>
    <section id="membership" className="wrap">
      <h2 className="eyebrow">Available plans</h2>
      <div className="plans grid md:grid-cols-3">
        {plans.map(({ name, price, term, extra }) => {
          const active = selected === name
          const expanded = compare ? selected !== null : active
          return <article key={name} ref={active ? activeCard : null} className="plan-card" data-active={active}>
            <button type="button" className="plan" aria-controls={'details-'+name}
              aria-expanded={expanded} onClick={()=>setSelected(active ? null : name)}>
              {name}<b>{price}</b><span className="arrow" aria-hidden="true">{active ? '−' : expanded ? '' : '+'}</span>
            </button>
            <div id={'details-'+name} className="plan-details" hidden={!expanded}>
              <p>{price} for {term}</p>
              <ul>
                <li>Unlimited gym access</li>
                <li>Group training sessions</li>
                <li>{extra}</li>
              </ul>
              <a href="#contact" className="btn" aria-label={'Enquire about '+name} onClick={()=>choose(name)}>Enquire <Arrow/></a>
            </div>
          </article>
        })}
      </div>
      <small>Illustrative plans and prices in INR.</small>
    </section>
    <section className="coal" id="faq">
      <div className="wrap split">
        <Heading label="FAQ">Good to know.</Heading>
        <div>{faq.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  </>
}

function Contact({ plan, choose, preview }) {
  function submit(e) {
    e.preventDefault()
    let data = new FormData(e.currentTarget)
    let message = 'Hi Forge Fitness, I’m '+data.get('name').trim()+'. I’m interested in '+plan+'. My phone number is '+data.get('phone')+'.'
    if (chatURL) window.open(chatURL+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
    else preview('Enquiry preview', message)
  }
  return <section id="contact" className="wrap contact">
    <div className="flex flex-col items-start gap-6">
      <Heading label="Contact">Let’s train.</Heading>
      <p>24, 5th Block, Koramangala<br/>Bengaluru, Karnataka 560095<br/>Daily &nbsp; • &nbsp; 5 am – 11 pm</p>
      <button className="btn outline-btn" onClick={()=>chatURL?window.open(chatURL,'_blank','noopener,noreferrer'):preview('WhatsApp','No gym number is connected. You can preview a message with the enquiry form.')}>Chat on WhatsApp <Arrow/></button>
      <small>Demo address and contact details</small>
    </div>
    <form className="grid gap-[22px]" onSubmit={submit}>
      <label>Full name<input required name="name" autoComplete="name" placeholder="Enter your name" pattern=".*\S.*" maxLength={80}/></label>
      <label>Phone number<input required name="phone" autoComplete="tel" type="tel" inputMode="tel" placeholder="+91   00000 00000" pattern="(?:\+?91[ ]?)?[0-9]{5} ?[0-9]{5}" title="Enter a ten-digit number, optionally starting with +91"/></label>
      <label>Membership interest<select required value={plan} onChange={e=>choose(e.target.value)}>
        <option value="" disabled>Select a plan</option>
        {plans.map(({name})=><option key={name}>{name}</option>)}
        <option>Trial session</option>
      </select></label>
      <button className="btn">Send enquiry <Arrow/></button>
    </form>
  </section>
}

function App() {
  useScrollMotion()
  const [plan,choose] = useState('')
  const [notice,setNotice] = useState(null)
  const dialog = useRef(null)
  function preview(title,message){
    setNotice({title,message})
    dialog.current.showModal()
  }
  return <>
    <main><Hero/><Club/><Membership choose={choose}/><Contact plan={plan} choose={choose} preview={preview}/></main>
    <footer className="coal">
      <div className="wrap">
        <div className="directory"><Logo/><nav aria-label="Footer"><NavLinks/></nav><div>hello@forgefitness.example<br/>+91 00000 00000</div></div>
        <div className="copyright"><small>© 2026 Forge Fitness</small><div className="flex gap-5">{socials.map(([label,url])=>url?<a key={label} href={url}>{label} ↗</a>:<button key={label} onClick={()=>preview(label,'This demo has no '+label+' profile connected.')}>{label} ↗</button>)}</div></div>
      </div>
    </footer>
    <a className="whatsapp" href={chatURL||'#contact'} aria-label={chatURL?'Chat on WhatsApp':'WhatsApp contact options'}><img src="/WhatsAppMark.svg" alt="" width="32" height="32"/></a>
    <dialog ref={dialog} aria-labelledby="dialog-title">
      <h2 id="dialog-title">{notice?.title}</h2>
      <p>{notice?.message}</p>
      <small>Demo only. Nothing was sent or saved.</small>
      <button className="btn" onClick={()=>dialog.current.close()}>Close</button>
    </dialog>
  </>
}

createRoot(document.getElementById('root')).render(<App/>)
