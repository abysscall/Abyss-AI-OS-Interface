import { useEffect, useState } from 'react'
import { Folder, HardDrive, FileText, Image as ImageIcon, Music2, Search, ShieldCheck, Cpu, Wifi, Battery, BatteryLow, Volume2, VolumeX, X, Pin, Plus, Sparkles, MoreHorizontal, Bluetooth, Sun, Signal } from 'lucide-react'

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

export default function App() {
  const [theme, setTheme] = useState<Theme>('Glass')
  const [active, setActive] = useState<Item|null>(null)
  const [pinned, setPinned] = useState<string[]>(['c','data','projects'])
  const [items, setItems] = useState(initialItems)
  const [search, setSearch] = useState('')
  const [showIsland, setShowIsland] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [volume, setVolume] = useState(68)
  const [muted, setMuted] = useState(false)
  const [organizer, setOrganizer] = useState(true)
  const [now, setNow] = useState(new Date())
  useEffect(() => { const timer = window.setInterval(() => setNow(new Date()), 1000); return () => window.clearInterval(timer) }, [])
  const togglePin = (id:string) => setPinned(p => p.includes(id) ? p.filter(x => x!==id) : [...p,id])
  const addFolder = () => {
    const id = 'folder-' + Date.now()
    const item: Item = {id, name:'New folder', kind:'folder', detail:'Новая папка · локальный прототип', icon:Folder}
    setItems(p=>[...p,item]); setActive(item)
  }
  const GlossyObjectIcon = ({kind}:{kind:Item['kind']}) => {
    const folder = kind === 'folder'
    return <svg className="glossy-object-art" viewBox="0 0 96 78" aria-hidden="true">
      <defs>
        <linearGradient id="emeraldBody" x1="18" y1="5" x2="76" y2="75" gradientUnits="userSpaceOnUse"><stop stopColor="#8BFFD0"/><stop offset=".34" stopColor="#12C987"/><stop offset=".72" stopColor="#008B62"/><stop offset="1" stopColor="#005B48"/></linearGradient>
        <linearGradient id="emeraldBack" x1="15" y1="2" x2="76" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor="#E7FFF5"/><stop offset=".32" stopColor="#8EF4C7"/><stop offset="1" stopColor="#07966B"/></linearGradient>
        <linearGradient id="emeraldShine" x1="12" y1="10" x2="76" y2="48" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFFFF" stopOpacity=".82"/><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"/></linearGradient>
        <linearGradient id="screenGlow" x1="20" y1="12" x2="76" y2="54" gradientUnits="userSpaceOnUse"><stop stopColor="#D8FFF0"/><stop offset=".45" stopColor="#39DDA4"/><stop offset="1" stopColor="#08785D"/></linearGradient>
        <filter id="emeraldShadow" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="2.2"/></filter>
      </defs>
      <ellipse cx="48" cy="72" rx="34" ry="4" fill="#000" opacity=".24" filter="url(#emeraldShadow)"/>
      {folder ? <>
        <path d="M12 25V17Q12 10 20 10H38L46 17H76Q84 17 84 25V34H12Z" fill="url(#emeraldBack)" stroke="#B8FFE2" strokeWidth="1.2"/>
        <path d="M8 28Q8 19 17 19H36L44 25H79Q88 25 88 34V61Q88 70 78 71H18Q8 71 8 61Z" fill="url(#emeraldBody)" stroke="#8AFFD0" strokeOpacity=".9" strokeWidth="1.2"/>
        <path d="M9 35Q9 27 18 27H78Q86 27 87 36L85 44Q81 49 71 49H22Q12 49 9 42Z" fill="url(#emeraldShine)" opacity=".55"/>
        <path d="M14 30Q17 23 25 23H39" stroke="#F0FFF8" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
      </> : kind === 'disk' ? <>
        <path d="M17 16Q17 9 25 9H71Q79 9 79 17V61Q79 68 71 68H25Q17 68 17 60Z" fill="url(#emeraldBody)" stroke="#A0FFDA" strokeWidth="1.4"/>
        <path d="M20 19Q20 12 28 12H68Q76 12 76 20V37H20Z" fill="url(#emeraldShine)" opacity=".5"/>
        <path d="M24 49H72M27 56H63" stroke="#DFFFF1" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="69" cy="57" r="2.5" fill="#D9FFF0"/>
      </> : kind === 'file' ? <>
        <path d="M25 8H57L76 27V63Q76 70 68 70H27Q20 70 20 63V15Q20 8 25 8Z" fill="url(#emeraldBody)" stroke="#A0FFDA" strokeWidth="1.4"/>
        <path d="M57 8V24Q57 28 62 28H76" fill="url(#emeraldBack)" stroke="#D5FFEC" strokeWidth="1.2"/>
        <path d="M29 40H65M29 49H62M29 58H54" stroke="#E8FFF5" strokeOpacity=".8" strokeWidth="2.4" strokeLinecap="round"/>
        <path d="M24 16Q24 12 29 12H49" stroke="#F0FFF8" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
      </> : kind === 'app' ? <>
        <path d="M20 18Q20 10 29 10H67Q76 10 76 19V58Q76 66 67 66H29Q20 66 20 58Z" fill="url(#emeraldBody)" stroke="#A0FFDA" strokeWidth="1.4"/>
        <path d="M23 20Q23 13 31 13H65Q73 13 73 21V42H23Z" fill="url(#screenGlow)" opacity=".9"/>
        <path d="M39 66V70M57 66V70M32 71H64" stroke="#B8FFE2" strokeWidth="3" strokeLinecap="round"/>
        <path d="M29 18Q34 14 43 15" stroke="#F0FFF8" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
        <path d="M45 25V39L57 32Z" fill="#E8FFF5" opacity=".9"/>
      </> : <>
        <path d="M13 21Q13 13 22 13H74Q83 13 83 22V57Q83 65 74 65H22Q13 65 13 57Z" fill="url(#emeraldBody)" stroke="#A0FFDA" strokeWidth="1.4"/>
        <path d="M17 24Q17 17 25 17H71Q79 17 79 25V43H17Z" fill="url(#screenGlow)" opacity=".9"/>
        <circle cx="62" cy="28" r="5" fill="#E8FFF5" opacity=".95"/>
        <path d="M20 49 35 35 45 44 54 37 78 57H20Z" fill="#DFFFF1" opacity=".8"/>
        <path d="M18 22Q22 17 31 18" stroke="#F0FFF8" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round"/>
      </>}
    </svg>
  }
  const renderObject = (item:Item) => {
    return <button className={'space-object ' + (item.kind==='folder'?'folder-object ':'') + (active?.id===item.id?'selected':'')} key={item.id} onClick={()=>setActive(item)} title={item.detail}>
      <span className="object-icon"><GlossyObjectIcon kind={item.kind}/></span>
      <span className="object-name">{item.name}</span>
      {pinned.includes(item.id) && <Pin className="pin" size={10}/>}
    </button>
  }
  const filteredItems = items.filter(x=>x.name.toLowerCase().includes(search.toLowerCase()))
  return <main className={'desktop theme-' + theme.toLowerCase()}>
    <div className="wallpaper-glow"/>
    <div className="clock-area">
      <div className="clock-line"><div className="clock">{now.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',hour12:false})}</div><button className={'island-trigger '+(showIsland?'active':'')} aria-label="Системная информация" onClick={()=>setShowIsland(v=>!v)}><MoreHorizontal size={22}/></button></div>
      <div className="date">{now.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'})}</div>
    </div>
    {showIsland && <section className="system-island">
      <div className="island-head"><div><span className="island-kicker">ABYSS SYSTEM</span><b>Состояние устройства</b></div><button className="island-close" onClick={()=>setShowIsland(false)}><X size={15}/></button></div>
      <div className="island-status-grid">
        <div className="island-status"><Wifi size={17}/><span><b>Сеть</b><small>Подключение · демо</small></span><i className="online-dot"/></div>
        <div className="island-status"><Battery size={17}/><span><b>Батарея</b><small>82% · демо</small></span></div>
        <div className="island-status"><Bluetooth size={17}/><span><b>Bluetooth</b><small>Не подключён · демо</small></span></div>
      </div>
      <div className="volume-control"><div><Volume2 size={17}/><b>Громкость</b><span>{muted?0:volume}%</span><button className="mute-button" onClick={()=>setMuted(v=>!v)}>{muted?<VolumeX size={16}/>:<Volume2 size={16}/>}</button></div><input aria-label="Громкость" type="range" min="0" max="100" value={muted?0:volume} onChange={e=>{setVolume(Number(e.target.value));setMuted(false)}}/></div>
      <div className="island-brightness"><Sun size={16}/><span>Параметры пока демонстрационные</span></div>
      <button className="island-settings-toggle" onClick={()=>setShowSettings(v=>!v)}><span>⚙</span> Настройки пространства <span className="settings-chevron">{showSettings?'−':'+'}</span></button>
      {showSettings && <div className="island-settings">
        <label>Тема интерфейса</label><div className="theme-options">{themes.map(t=><button className={theme===t?'chosen':''} key={t} onClick={()=>setTheme(t)}>{t}</button>)}</div>
        <label className="switch-row"><span><b>Abyss Adaptive Organizer</b><small>Предлагать порядок объектов</small></span><input type="checkbox" checked={organizer} onChange={e=>setOrganizer(e.target.checked)}/></label>
        <button className="add-folder" onClick={addFolder}><Plus size={15}/> Добавить объект для теста</button>
      </div>}
    </section>}
    <section className="desktop-center">
      <div className="welcome"><div className="eyebrow"><Sparkles size={13}/> ABYSS AI · INTERACTION SPACE</div><h1>Space is yours.</h1><p>Единое пространство взаимодействия Abyss</p></div>
    </section>
    <div className="dynamic-space">
      <div className="object-field">
        <div className="branch horizontal">{filteredItems.slice(0,3).map(renderObject)}</div>
        <div className="branch vertical">{filteredItems.slice(3).map(renderObject)}</div>
      </div>
      <button className="abyss-logo" aria-label="Abyss home" onClick={()=>{setActive(null);setShowSettings(false);setSearch('')}}><img src="/abyss-mark.svg" alt="Abyss"/></button>
    </div>
    <div className="search-box"><Sparkles size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Спросить Abyss AI или найти объект…"/><span>↵</span></div>
    {active && <aside className="object-window">
      <div className="window-head"><div><span className="window-kicker">OBJECT VIEW</span><h2>{active.name}</h2></div><button className="icon-button" onClick={()=>setActive(null)}><X size={17}/></button></div>
      <p className="window-detail">{active.detail}</p>
      <div className="window-content">{active.kind==='disk' ? <><div className="storage"><div><b>{active.id==='c'?'82.4':'214'} GB</b><small>Использовано</small></div><div><b>{active.id==='c'?'173.6':'786'} GB</b><small>Свободно</small></div></div><div className="storage-track"><i style={{width:active.id==='c'?'32%':'21%'}}/></div></> : <div className="empty-folder"><Folder size={28}/><b>Демонстрационное содержимое</b><span>На следующем этапе добавим открытие папок и файлов.</span></div>}</div>
      <div className="window-actions"><button onClick={()=>togglePin(active.id)}><Pin size={14}/>{pinned.includes(active.id)?'Открепить':'Закрепить'}</button><button onClick={()=>setActive(null)}>Закрыть</button></div>
    </aside>}
    <div className="prototype-label"><ShieldCheck size={12}/> INTERFACE PROTOTYPE · LOCAL DEMO</div>
  </main>
}