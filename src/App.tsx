import { useEffect, useState, type FormEvent } from 'react'
import { Folder, HardDrive, FileText, Image as ImageIcon, Music2, Search, ShieldCheck, Cpu, Wifi, BatteryFull, X, Pin, Plus, Sparkles, MoreHorizontal, Volume2, VolumeX, Send, Signal, Settings2 } from 'lucide-react'

type Item = { id: string; name: string; kind: 'disk'|'folder'|'file'|'app'; detail: string; icon: typeof Folder }
const initialItems: Item[] = [
  { id:'c', name:'System C', kind:'disk', detail:'Основной системный диск · 256 GB', icon:HardDrive },
  { id:'data', name:'Data D', kind:'disk', detail:'Пользовательские данные · 1 TB', icon:HardDrive },
  { id:'projects', name:'Projects', kind:'folder', detail:'12 объектов · изменено недавно', icon:Folder },
  { id:'docs', name:'Documents', kind:'folder', detail:'Документы и заметки', icon:Folder },
  { id:'gallery', name:'Gallery', kind:'folder', detail:'Изображения и медиа', icon:ImageIcon },
  { id:'notes', name:'System notes.txt', kind:'file', detail:'Текстовый файл · демонстрация', icon:FileText },
  { id:'player', name:'Media', kind:'app', detail:'Мультимедийное приложение', icon:Music2 },
]
const themes = ['Glass', 'Neon', 'Minimal'] as const
type Theme = typeof themes[number]

function AbyssMark() {
  return <svg className="abyss-mark" viewBox="0 0 100 100" role="img" aria-label="Abyss">
    <defs><linearGradient id="abyssStroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f1ddff"/><stop offset=".48" stopColor="#a66aff"/><stop offset="1" stopColor="#6726e8"/></linearGradient><filter id="abyssGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g fill="none" stroke="url(#abyssStroke)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" filter="url(#abyssGlow)">
      <path d="M12 88 50 12 70 50 50 88"/>
      <path d="M50 88 70 50 90 88"/>
    </g>
  </svg>
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('Glass')
  const [active, setActive] = useState<Item|null>(null)
  const [pinned, setPinned] = useState<string[]>(['c','data','projects'])
  const [items, setItems] = useState(initialItems)
  const [showIsland, setShowIsland] = useState(false)
  const [volume, setVolume] = useState(68)
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useState<string[]>([])
  const [time, setTime] = useState(() => new Date())
  const [organizer, setOrganizer] = useState(true)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const horizontal = ['c','data','projects']
  const vertical = ['docs','gallery','notes','player']
  const togglePin = (id:string) => setPinned(p => p.includes(id) ? p.filter(x => x!==id) : [...p,id])
  const addFolder = () => {
    const id = 'folder-' + Date.now()
    const item: Item = {id, name:'New folder', kind:'folder', detail:'Новая папка · локальный прототип', icon:Folder}
    setItems(p=>[...p,item]); setActive(item)
  }
  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = message.trim()
    if (!value) return
    setSentMessages(p => [...p, value])
    setMessage('')
  }
  const renderObject = (id:string) => {
    const item = items.find(i=>i.id===id)
    if (!item) return null
    const Icon = item.icon
    return <button className={'space-object ' + (active?.id===id?'selected':'')} key={id} onClick={()=>setActive(item)} title={item.name + ' — ' + item.detail} aria-label={item.name}>
      <span className="object-icon"><Icon size={25} strokeWidth={1.55}/></span>
      {pinned.includes(id) && <Pin className="pin" size={10}/>}
    </button>
  }

  return <main className={'desktop theme-' + theme.toLowerCase()}>
    <div className="wallpaper-glow"/>
    <header className="system-corner">
      <span className="clock">{time.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</span>
      <button className={'island-trigger ' + (showIsland?'is-open':'')} aria-label="Системная информация" aria-expanded={showIsland} onClick={()=>setShowIsland(v=>!v)}><MoreHorizontal size={21}/></button>
    </header>

    {showIsland && <aside className="system-island">
      <div className="island-heading"><span>СИСТЕМА</span><button className="icon-button" onClick={()=>setShowIsland(false)} aria-label="Закрыть"><X size={15}/></button></div>
      <div className="island-status"><span><Wifi size={16}/> Сеть</span><b><i className="online-dot"/> Подключено</b></div>
      <div className="island-status"><span><BatteryFull size={17}/> Батарея</span><b>86%</b></div>
      <div className="volume-control"><div><span><Volume2 size={16}/> Громкость</span><b>{volume}%</b></div><input aria-label="Громкость" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></div>
      <div className="island-divider"/>
      <div className="island-heading"><span>ВНЕШНИЙ ВИД</span><Settings2 size={14}/></div>
      <div className="theme-options">{themes.map(t=><button className={theme===t?'chosen':''} key={t} onClick={()=>setTheme(t)}>{t}</button>)}</div>
      <label className="organizer-toggle"><span><b>Adaptive Organizer</b><small>Предлагать порядок объектов</small></span><input type="checkbox" checked={organizer} onChange={e=>setOrganizer(e.target.checked)}/></label>
      <button className="add-folder" onClick={addFolder}><Plus size={14}/> Добавить объект для теста</button>
    </aside>}

    <section className="desktop-center">
      <div className="welcome"><div className="eyebrow"><Sparkles size={13}/> UNIFIED INTERACTION SPACE</div><h1>Abyss AI OS</h1><p>Единое пространство взаимодействия</p></div>
      {sentMessages.length>0 && <div className="dialog-history">{sentMessages.slice(-2).map((text,i)=><div className="user-message" key={i}>{text}</div>)}<div className="prototype-reply">Диалоговый интерфейс работает в режиме прототипа. Ядро Abyss AI пока не подключено.</div></div>}
      <form className="dialog-composer" onSubmit={submitMessage}>
        <Sparkles size={17}/>
        <input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Общайтесь с Abyss AI..." aria-label="Сообщение Abyss AI"/>
        <span className="composer-label">ABYSS AI</span>
        <button type="submit" aria-label="Отправить сообщение" disabled={!message.trim()}><Send size={16}/></button>
      </form>
      <div className="prototype-note">Abyss AI Core · пока не подключено</div>
    </section>

    <div className="dynamic-space">
      <div className="object-field">
        <div className="branch horizontal">{horizontal.map(renderObject)}</div>
        <div className="branch vertical">{vertical.map(renderObject)}</div>
      </div>
      <button className="abyss-logo" aria-label="Abyss home" onClick={()=>{setActive(null);setShowIsland(false)}}><AbyssMark/></button>
    </div>

    {active && <aside className="object-window">
      <div className="window-head"><div><span className="window-kicker">OBJECT VIEW</span><h2>{active.name}</h2></div><button className="icon-button" onClick={()=>setActive(null)}><X size={17}/></button></div>
      <p className="window-detail">{active.detail}</p>
      <div className="window-content">{active.kind==='disk' ? <><div className="storage"><div><b>{active.id==='c'?'82.4':'214'} GB</b><small>Использовано</small></div><div><b>{active.id==='c'?'173.6':'786'} GB</b><small>Свободно</small></div></div><div className="storage-track"><i style={{width:active.id==='c'?'32%':'21%'}}/></div></> : <div className="empty-folder"><Folder size={28}/><b>Демонстрационное содержимое</b><span>На следующем этапе добавим открытие папок и файлов.</span></div>}</div>
      <div className="window-actions"><button onClick={()=>togglePin(active.id)}><Pin size={14}/>{pinned.includes(active.id)?'Открепить':'Закрепить'}</button><button onClick={()=>setActive(null)}>Закрыть</button></div>
    </aside>}
  </main>
}