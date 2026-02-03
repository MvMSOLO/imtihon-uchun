// meniki>>>>>>>>>>>>>>>>>>>>>
// import { useState } from "react";
// import {
//   Trash,
//   ShieldCheck,
//   ShieldAlert,
//   Cake,
//   ALargeSmall
// } from "lucide-react";

// const App = () => {
//   const [students, setStudents] = useState([
//     { id: 1, name: "Sardor Yusupov", age: 14, active: true },
//     { id: 2, name: "Aslbek O'rozqulov", age: 15, active: true },
//     { id: 3, name: "Sarvar Safaraliyev", age: 15, active: false },
//     { id: 4, name: "Sherali Ortiqboyev", age: 17, active: true },
//     { id: 5, name: "Jamshid O'ktamov", age: 22, active: true },
//     { id: 6, name: "Avazbek Mirzayev", age: 15, active: false },
//   ]);

//   const deleteStudent = (id) => {
//     const confirmDelete = window.confirm("Rostdan ham o‘chirasizmi?");
//     if (confirmDelete) {
//       setStudents(prev => prev.filter(student => student.id !== id));
//     }
//   };

//   return (
//     <div className="container mx-auto max-w-7xl p-5">
//       <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
//         {students.map(student => (
//           <li
//             key={student.id}
//             className="bg-white border p-4 rounded-2xl shadow flex flex-col gap-2"
//           >
//             <h2 className="flex items-center gap-2 font-semibold">
//               {student.name}
//               <ALargeSmall size={16} />
//             </h2>

//             <p className="flex items-center gap-2">
//               Yosh: {student.age}
//               <Cake size={16} />
//             </p>

//             <p className="flex items-center gap-2">
//               Holati:
//               {student.active ? (
//                 <>
//                   <span className="text-green-600 font-medium">Faol</span>
//                   <ShieldCheck size={18} className="text-green-600" />
//                 </>
//               ) : (
//                 <>
//                   <span className="text-red-600 font-medium">Uhlayabdi</span>
//                   <ShieldAlert size={18} className="text-red-600" />
//                 </>
//               )}
//             </p>

//             <button
//               onClick={() => deleteStudent(student.id)}
//               className="mt-auto self-end bg-red-600 hover:bg-red-700 p-2 rounded-lg"
//             >
//               <Trash size={14} className="text-white" />
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;



// import { useState } from "react";
// import {
//   Trash,
//   ShieldCheck,
//   ShieldAlert,
//   Cake,
//   ALargeSmall
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";












// const App = () => {
//   const [students, setStudents] = useState([
//     { id: 1, name: "Sardor Yusupov", age: 14, active: true },
//     { id: 2, name: "Aslbek O'rozqulov", age: 15, active: true },
//     { id: 3, name: "Sarvar Safaraliyev", age: 15, active: false },
//     { id: 4, name: "Sherali Ortiqboyev", age: 17, active: true },
//     { id: 5, name: "Jamshid O'ktamov", age: 22, active: true },
//     { id: 6, name: "Avazbek Mirzayev", age: 15, active: false },
//   ]);

//   const deleteStudent = (id) => {
//     if (confirm("Rostdan ham o‘chirasizmi?")) {
//       setStudents(prev => prev.filter(s => s.id !== id));
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black p-10">
//       <h1 className="text-4xl font-bold text-white mb-8 tracking-wide">
//         🎓 Students Dashboard
//       </h1>

//       <motion.ul
//         layout
//         className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
//       >
//         <AnimatePresence>
//           {students.map(student => (
//             <motion.li
//               key={student.id}
//               layout
//               initial={{ opacity: 0, y: 40, scale: 0.9 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: -40, scale: 0.8 }}
//               transition={{ duration: 0.35, ease: "easeOut" }}
//               whileHover={{ scale: 1.05 }}
//               className="relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 shadow-xl"
//             >
//               {/* Glow */}
//               <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition" />

//               <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
//                 {student.name}
//                 <ALargeSmall size={16} />
//               </h2>

//               <p className="flex items-center gap-2 text-gray-300 mt-2">
//                 Yosh: {student.age}
//                 <Cake size={16} />
//               </p>

//               <div className="flex items-center gap-2 mt-3">
//                 {student.active ? (
//                   <>
//                     <span className="text-green-400 font-medium">Faol</span>
//                     <ShieldCheck className="text-green-400" size={18} />
//                   </>
//                 ) : (
//                   <>
//                     <span className="text-red-400 font-medium">Uhlayabdi</span>
//                     <ShieldAlert className="text-red-400" size={18} />
//                   </>
//                 )}
//               </div>

//               <motion.button
//                 whileTap={{ scale: 0.85 }}
//                 whileHover={{ rotate: -5 }}
//                 onClick={() => deleteStudent(student.id)}
//                 className="absolute top-4 right-4 bg-red-600/90 hover:bg-red-700 p-2 rounded-xl shadow-lg"
//               >
//                 <Trash size={16} className="text-white" />
//               </motion.button>
//             </motion.li>
//           ))}
//         </AnimatePresence>
//       </motion.ul>
//     </div>
//   );
// };

// export default App;
















// // chatgpt >>>>>>>>>>>>>>>>>>>>>>>>
// // import students from "./components/students";

// // const App = () => {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-6">
// //       <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
// //         🎓 Talabalar Ro‘yxati
// //       </h1>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {students.map((student) => (
// //           <div
// //             key={student.id}
// //             className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
// //           >
// //             <h2 className="text-xl font-semibold text-gray-800 mb-2">
// //               {student.name}
// //             </h2>

// //             <p className="text-gray-600 mb-1">
// //               🎂 Yosh: <span className="font-medium">{student.age}</span>
// //             </p>

// //             <span
// //               className={`inline-block mt-3 px-4 py-1 text-sm rounded-full font-medium
// //                 ${
// //                   student.active
// //                     ? "bg-green-100 text-green-700"
// //                     : "bg-red-100 text-red-600"
// //                 }`}
// //             >
// //               {student.active ? "Faol" : "Uhlayabdi 😴"}
// //             </span>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;






















// googleniki>>>>>>>>>
// import students from './components/students';

// const App = () => {
//   return (
//     <div className="p-8 bg-slate-50 min-h-screen">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold text-slate-800 mb-8 text-center">
//           O'quvchilar Ro'yxati
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {students.map((student) => (
//             <div 
//               key={student.id} 
//               className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 
//                          hover:shadow-md hover:-translate-y-1 transition-all duration-300 ease-in-out"
//             >
//               <div className="flex justify-between items-start mb-4">
//                 <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
//                   {student.name.charAt(0)}
//                 </div>
//                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                   student.active 
//                     ? 'bg-green-100 text-green-700' 
//                     : 'bg-red-100 text-red-700'
//                 }`}>
//                   {student.active ? '● Faol' : '● Uhlayabdi'}
//                 </span>
//               </div>

//               <h2 className="text-xl font-semibold text-slate-800 mb-1">
//                 {student.name}
//               </h2>
//               <p className="text-slate-500 flex items-center gap-2">
//                 <span className="text-sm italic">Yosh: {student.age} da</span>
//               </p>

//               <button className="mt-4 w-full py-2 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 rounded-xl transition-colors duration-200 font-medium">
//                 Profilni ko'rish
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;















// grokniki>>>>>>>>>>>>>>>
// import React from 'react';
// import students from './components/students';
// // Sample data (o'zingizning students faylingizni import qilishingiz mumkin)

// const App = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-8">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-6 gap-6">
//         {/* Sidebar - Talabalar ro'yxati */}
//         <div className="md:col-span-2 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
//             <h1 className="text-2xl font-bold">Talabalar roʻyxati</h1>
//             <p className="text-indigo-100 mt-1">Jami: {students.length} ta</p>
//           </div>

//           {/* Talabalar list */}
//           <div className="flex-1 p-6 overflow-y-auto space-y-4">
//             {students.map((student) => (
//               <div
//                 key={student.id}
//                 className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out"
//               >
//                 <div className="flex items-center space-x-4">
//                   {/* Avatar */}
//                   <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
//                     {student.name.charAt(0).toUpperCase()}
//                   </div>

//                   {/* Info */}
//                   <div className="flex-1">
//                     <h2 className="text-lg font-semibold text-gray-800">
//                       {student.name}
//                     </h2>
//                     <p className="text-sm text-gray-600">Yosh: {student.age}</p>
//                   </div>

//                   {/* Status badge */}
//                   <div
//                     className={`px-3 py-1.5 rounded-full text-xs font-medium ${
//                       student.active
//                         ? 'bg-green-100 text-green-700'
//                         : 'bg-red-100 text-red-700'
//                     }`}
//                   >
//                     {student.active ? 'Faol' : 'Uhlayabdi'}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Asosiy kontent joyi (keyinchalik to'ldirishingiz mumkin) */}
//         <div className="md:col-span-4 bg-white rounded-2xl shadow-xl p-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-4">
//             Xush kelibsiz!
//           </h1>
//           <p className="text-gray-600 text-lg">
//             Bu yerda asosiy kontent yoki boshqa komponentlar joylashadi.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

// import { useState } from "react"

// const App = () => {

//     const [todos, setTodos] = useState([
//         {
//             id: 1,
//             title: 'Get up',
//         },
//         {
//             id: 2,
//             title: 'Go to school'
//         }
//     ]);

//     function deleteTodo(id) {

//         let yes = confirm(`Rostdan ham o'chirmoqchimisiz ?`)

//         if (yes) {
//             const filteredData = todos.filter(i => i.id !== id)
//             setTodos(filteredData)
//         }
//     }


//     function addTodo(e) {
//         e.preventDefault();

//         let newTodo = {
//             id: Date.now(),
//             title: e.target[0].value
//         }

//         if (newTodo.title.trim() !== '') {
//             setTodos([...todos, newTodo])
//         } else {
//             alert(`Ma'lumotlarni to'ldiring!`)
//         }
//         e.target.reset()
//     }

//     return (
//         <section>
//             <div className="container mx-auto max-w-2xl py-10 px-5">
//                 <h1 className='text-center text-3xl font-bold'>Todo List</h1>

//                 <form onSubmit={(e) => addTodo(e)} className='border border-gray-500 mt-5 flex gap-5 items-center justify-between p-2 rounded-xl'>
//                     <input className='outline-none w-full' type="text" placeholder='Title' />

//                     <button className='bg-blue-500 text-white py-1 px-3 rounded-md font-medium'>Add</button>
//                 </form>

//                 <ul className="mt-5 flex flex-col gap-2">
//                     {
//                         todos.map(item => {
//                             return (
//                                 <li key={item.id} className="border border-gray-500 py-2 px-3 rounded-xl flex items-center justify-between">
//                                     <h2>{item.title}</h2>

//                                     <button onClick={() => deleteTodo(item.id)} className="bg-red-500 text-white py-1 px-3 rounded-md font-medium">Delete</button>
//                                 </li>
//                             )
//                         })
//                     }

//                     {
//                         todos.length == 0 &&
//                         <li>
//                             <h2 className="text-center test-2xl font-medium">No Todos</h2>
//                         </li>
//                     }
//                 </ul>
//             </div>
//         </section>
//     )
// }

// export default App ;
// meniki>>>>>>>>>>>>>>>>>>>>>

// import { useState } from "react"
// const App = () => {
//     const [count, setCount] = useState(0);
//     const [zikr, setZikr] = useState("");
//     const [showAlert, setShowAlert] = useState(false);

//     const Qoshish = () => {
//         if (!zikr) return setShowAlert(true);
//         setCount(i => i + 1);
//     }

//     const Ayirish = () => {
//         if (!zikr) return setShowAlert(true);
//         setCount(i => i - 1);
//     }

//     const Reset = () => setCount(0);

//     return (
//         <div className="container mx-auto max-w-2xl py-10 px-5">
//             <h1 className='text-center text-3xl font-bold mb-5'>Zikr Counter</h1>

//             <div className="flex flex-col items-center gap-5">

//                 <select value={zikr} onChange={e => setZikr(e.target.value)} className="border border-gray-500 rounded-lg p-2 w-full">
//                     <option value="">Zikrni Tanlang</option>
//                     <option value="Subhanallah">Subhanallah</option>
//                     <option value="Alhamdulillah">Alhamdulillah</option>
//                     <option value="Allahu Akbar">Allahu Akbar</option>
//                 </select>

//                 <div className="text-4xl font-bold" id="count">{count}</div>

//                 <div className="flex gap-5">
//                     <button onClick={Ayirish} className="bg-red-500 text-white py-2 px-4 rounded-lg font-medium">-</button>
//                     <button onClick={Qoshish} className="bg-green-500 text-white py-2 px-4 rounded-lg font-medium">+</button>
//                     <button onClick={Reset} className="bg-blue-500 text-white py-2 px-4 rounded-lg font-medium">Reset</button>
//                 </div>
//             </div>

//             {showAlert && (
//                 <div id="alertOverlay" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//                     <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
//                         <h2 className="text-xl font-bold mb-4">Ogohlantirish</h2>
//                         <p className="mb-6">Iltimos, avval zikrni tanlang!</p>
//                         <button onClick={() => setShowAlert(false)} id="alertClose" className="bg-blue-500 text-white py-2 px-4 rounded-lg font-medium">Yopish</button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     )
// }

// export default App;


// aida ishlanmagan shunchaki bir ikki copilot yordam berdi css ga , e taget.... ga , showalert yonidagi && ga , tepadagi qiymat 2 dars oldingi kodimizdan , dizayn va id oldin ishlagan js dan nu super ishlavoti
import { useEffect, useRef, useState } from 'react'
import TasbihRing from './components/TasbihRing'
import Controls from './components/Controls'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import ClickerGame from './components/mini/ClickerGame'
import Particles from './components/Particles'
import sound from './lib/sound'
import '../src/styles/cyber.css'

const MAX_PER_ROUND = 33

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {}
  }, [key, state])
  return [state, setState]
}

// Unified play function: prefer WebAudio sound wrapper
const playSound = async (muted, type = 'click') => {
  if (muted) return
  try {
    if (type === 'round') await sound.playRound()
    else await sound.playClick()
  } catch {}
}

export default function App() {
  const [count, setCount] = useLocalStorage('tasbih:count', 0)
  const [zikr, setZikr] = useLocalStorage('tasbih:zikr', '')
  const [muted, setMuted] = useLocalStorage('tasbih:muted', false)
  const [autoMode, setAutoMode] = useState(false)
  const [speed, setSpeed] = useLocalStorage('tasbih:speed', 800)

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activePanel, setActivePanel] = useState('main')

  const autoRef = useRef(null)

  useEffect(() => {
    // init sound engine silently (will fallback if blocked)
    sound.init()
  }, [])

  useEffect(() => {
    if (autoMode) {
      autoRef.current = setInterval(() => {
        handleAdd()
      }, speed)
    } else {
      clearInterval(autoRef.current)
    }
    return () => clearInterval(autoRef.current)
  }, [autoMode, speed])

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleAdd()
      }
      if (e.key === 'r') handleReset()
      if (e.key === '-') handleSub()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function handleAdd() {
    if (!zikr) {
      const el = document.getElementById('zikrSelect')
      if (el) {
        el.animate([{ boxShadow: '0 0 0 0 rgba(255,0,128,0.0)', offset: 0 }, { boxShadow: '0 0 16px 4px rgba(255,0,128,0.35)', offset: 0.5 }, { boxShadow: '0 0 0 0 rgba(255,0,128,0.0)', offset: 1 }], { duration: 600 })
      }
      return
    }

    setCount((c) => {
      const next = c + 1
      // play click; if completed a round (divisible by MAX_PER_ROUND) play round ping
      if (!muted) {
        playSound(muted, 'click')
        if ((next % MAX_PER_ROUND) === 0) playSound(muted, 'round')
      }
      return next


    
    })
  }

  function handleSub() {
    setCount((c) => Math.max(0, c - 1))
    if (!muted) playSound(muted, 'click')
  }

  function handleReset() {
    setCount(0)
    if (!muted) playSound(muted, 'round')
  }

  const inRound = ((count % MAX_PER_ROUND) + MAX_PER_ROUND) % MAX_PER_ROUND
  const progress = inRound / MAX_PER_ROUND

  return (
    <div className="min-h-screen bg-cyber-bg text-slate-100 p-6 relative">
      <Particles />
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md bg-white/5 hover:bg-white/10">☰</button>
            <h1 className="text-4xl font-extrabold tracking-tight neon-title">⚡ Cyber Tasbih</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { setMuted(m => !m) }} className="p-2 rounded-md bg-white/5 hover:bg-white/10">{muted ? '🔇' : '🔊'}</button>
            <button onClick={() => { handleReset(); setActivePanel('main') }} className="p-2 rounded-md bg-white/5 hover:bg-white/10">Reset</button>
          </div>
        </header>

        <Sidebar visible={sidebarOpen} onClose={() => setSidebarOpen(false)} active={activePanel} setActive={setActivePanel} />

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 glass-card p-6">
            <Controls
              zikr={zikr}
              setZikr={setZikr}
              handleAdd={handleAdd}
              handleSub={handleSub}
              handleReset={handleReset}
              autoMode={autoMode}
              setAutoMode={setAutoMode}
              speed={speed}
              setSpeed={setSpeed}
              muted={muted}
              setMuted={setMuted}
            />

            <div className="mt-6 flex items-center gap-4">
              <div className="flex-1">
                <div className="text-slate-300 text-sm">Total count</div>
                <div className="text-3xl font-bold text-cyan-200">{count}</div>
                <div className="mt-1 text-xs text-slate-400">Round: {inRound}/{MAX_PER_ROUND}</div>
              </div>

              <TasbihRing progress={progress} inRound={inRound} />
            </div>

            {activePanel === 'clicker' && <ClickerGame />}
          </div>

          <div>
            <Dashboard zikr={zikr} count={count} inRound={inRound} setCount={setCount} setZikr={setZikr} />
          </div>
        </main>

        {/* toast */}
        {!zikr && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 neon-toast">Select a zikr to start — press <kbd className="px-2 py-0.5 bg-black/40 rounded">Space</kbd></div>
        )}
      </div>
    </div>
  )
}
