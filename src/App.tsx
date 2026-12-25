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
  const renderObject = (item:Item) => {
    const Icon = item.icon
    return <button className={'space-object ' + (active?.id===item.id?'selected':'')} key={item.id} onClick={()=>setActive(item)} title={item.detail}>
      <span className="object-icon"><Icon size={25} strokeWidth={1.35}/></span>
      <span className="object-name">{item.name}</span>
      {pinned.includes(item.id) && <Pin className="pin" size={10}/>}
    </button>
  }
  const filteredItems = items.filter(x=>x.name.toLowerCase().includes(search.toLowerCase()))
  return <main className={'desktop theme-' + theme.toLowerCase()}>
    <div className="wallpaper-glow"/>
    <div className="clock-area">
      <div className="clock">{now.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',hour12:false})}</div>
      <div className="date">{now.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'})}</div>
      <button className={'island-trigger '+(showIsland?'active':'')} aria-label="Системная информация" onClick={()=>setShowIsland(v=>!v)}><MoreHorizontal size={22}/></button>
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
    {showSettings && <aside className="settings-window">
      <div className="window-head"><div><span className="window-kicker">PERSONALIZATION</span><h2>Настройки пространства</h2></div><button className="icon-button" onClick={()=>setShowSettings(false)}><X size={17}/></button></div>
      <label>Тема интерфейса</label><div className="theme-options">{themes.map(t=><button className={theme===t?'chosen':''} key={t} onClick={()=>setTheme(t)}>{t}</button>)}</div>
      <label className="switch-row"><span><b>Abyss Adaptive Organizer</b><small>Предлагать порядок объектов</small></span><input type="checkbox" checked={organizer} onChange={e=>setOrganizer(e.target.checked)}/></label>
      <button className="add-folder" onClick={addFolder}><Plus size={15}/> Добавить объект для теста</button>
    </aside>}
    <button className="settings-launcher" onClick={()=>setShowSettings(v=>!v)} aria-label="Настройки"><span>⚙</span></button>
    <div className="prototype-label"><ShieldCheck size={12}/> INTERFACE PROTOTYPE · LOCAL DEMO</div>
  </main>
}