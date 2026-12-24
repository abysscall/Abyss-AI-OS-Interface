import { useState } from 'react'
import { Folder, HardDrive, FileText, Image as ImageIcon, Music2, Settings, Search, ShieldCheck, Cpu, Wifi, Battery, X, Pin, Plus, Sparkles } from 'lucide-react'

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
  const [corner, setCorner] = useState<'bottom-right'|'top-left'>('bottom-right')
  const [active, setActive] = useState<Item|null>(null)
  const [pinned, setPinned] = useState<string[]>(['c','data','projects'])
  const [items, setItems] = useState(initialItems)
  const [search, setSearch] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [organizer, setOrganizer] = useState(true)
  const isRight = corner === 'bottom-right'
  const horizontal = ['c','data','projects']
  const vertical = ['docs','gallery','notes','player']
  const togglePin = (id:string) => setPinned(p => p.includes(id) ? p.filter(x => x!==id) : [...p,id])
  const addFolder = () => {
    const id = 'folder-' + Date.now()
    const item: Item = {id, name:'New folder', kind:'folder', detail:'Новая папка · локальный прототип', icon:Folder}
    setItems(p=>[...p,item]); setActive(item)
  }
  const renderObject = (id:string) => {
    const item = items.find(i=>i.id===id)
    if (!item) return null
    const Icon = item.icon
    return <button className={'space-object ' + (active?.id===id?'selected':'')} key={id} onClick={()=>setActive(item)} title={item.detail}>
      <span className="object-icon"><Icon size={21}/></span><span className="object-name">{item.name}</span>
      {pinned.includes(id) && <Pin className="pin" size={11}/>}
    </button>
  }
  return <main className={'desktop theme-' + theme.toLowerCase()}>
    <div className="wallpaper-glow"/>
    <header className="topbar">
      <div className="brand"><span className="brand-mark">A</span><span>ABYSS <b>AI OS</b></span><small>INTERFACE LAB · 0.1</small></div>
      <div className="system-status"><span><ShieldCheck size={14}/> Protected</span><span><Cpu size={14}/> Core offline</span><span><Wifi size={14}/></span><span><Battery size={15}/></span><span>15:11</span></div>
    </header>
    <section className="desktop-center">
      <div className="welcome"><div className="eyebrow"><Sparkles size={13}/> VISUAL PROTOTYPE</div><h1>Space is yours.</h1><p>Динамическое пространство Abyss</p></div>
      <div className="desktop-hint">Наведите курсор на логотип Abyss в углу, чтобы открыть пространство объектов.</div>
    </section>
    <div className={'dynamic-space ' + (isRight?'right':'left')}>
      <div className="object-field">
        <div className="branch horizontal">{horizontal.map(renderObject)}</div>
        <div className="branch vertical">{vertical.map(renderObject)}</div>
      </div>
      <button className="abyss-logo" aria-label="Abyss home" onClick={()=>{setActive(null);setShowSettings(false)}}><span>A</span><small>ABYSS</small></button>
    </div>
    <footer className="bottom-status"><span><span className="status-dot"/> Prototype mode</span><span>Local demo data · no system access</span><button onClick={()=>setShowSettings(true)}><Settings size={14}/> Settings</button></footer>
    {active && <aside className="object-window">
      <div className="window-head"><div><span className="window-kicker">OBJECT VIEW</span><h2>{active.name}</h2></div><button className="icon-button" onClick={()=>setActive(null)}><X size={17}/></button></div>
      <p className="window-detail">{active.detail}</p>
      <div className="window-content">{active.kind==='disk' ? <><div className="storage"><div><b>{active.id==='c'?'82.4':'214'} GB</b><small>Использовано</small></div><div><b>{active.id==='c'?'173.6':'786'} GB</b><small>Свободно</small></div></div><div className="storage-track"><i style={{width:active.id==='c'?'32%':'21%'}}/></div></> : <div className="empty-folder"><Folder size={28}/><b>Демонстрационное содержимое</b><span>На следующем этапе добавим открытие папок и файлов.</span></div>}</div>
      <div className="window-actions"><button onClick={()=>togglePin(active.id)}><Pin size={14}/>{pinned.includes(active.id)?'Открепить':'Закрепить'}</button><button onClick={()=>setActive(null)}>Закрыть</button></div>
    </aside>}
    {showSettings && <aside className="settings-window">
      <div className="window-head"><div><span className="window-kicker">PERSONALIZATION</span><h2>Настройки пространства</h2></div><button className="icon-button" onClick={()=>setShowSettings(false)}><X size={17}/></button></div>
      <label>Тема интерфейса</label><div className="theme-options">{themes.map(t=><button className={theme===t?'chosen':''} key={t} onClick={()=>setTheme(t)}>{t}</button>)}</div>
      <label>Положение логотипа</label><div className="theme-options"><button className={corner==='bottom-right'?'chosen':''} onClick={()=>setCorner('bottom-right')}>Справа снизу</button><button className={corner==='top-left'?'chosen':''} onClick={()=>setCorner('top-left')}>Слева сверху</button></div>
      <label className="switch-row"><span><b>Abyss Adaptive Organizer</b><small>Предлагать порядок объектов</small></span><input type="checkbox" checked={organizer} onChange={e=>setOrganizer(e.target.checked)}/></label>
      <button className="add-folder" onClick={addFolder}><Plus size={15}/> Добавить объект для теста</button>
    </aside>}
    <div className="search-box"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Поиск объектов…"/><span>{items.filter(x=>x.name.toLowerCase().includes(search.toLowerCase())).length}</span></div>
  </main>
}