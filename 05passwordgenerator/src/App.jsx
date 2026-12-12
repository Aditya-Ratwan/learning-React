import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [len, setlen] = useState(8);
  const [allowNumber, setAllowNumber] = useState(false);
  const [allowChar, setAllowChar] = useState(false);
  const [pass, setPass] = useState("");
  
  // useRef hook
  const passwordRef = useRef(null);
  const copyPass = useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,3);
    window.navigator.clipboard.writeText(pass);
  },[pass])
  const genPass = useCallback(() => {
    let password = "";
    let str = "ABCDEFDGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (allowNumber) {
      str += "0123456789";
    }
    if (allowChar) {
      str += "!@#$%^&*()_+={}[]|?/";
    }

    for (let i = 0; i < len; i++) {
      let randindx = Math.floor(Math.random() * str.length);
      password += str[randindx];
    }
    setPass(password);
  }, [len, allowNumber, allowChar])

  useEffect(() => {
    genPass();
  }, [genPass]);

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-4xl text-center text-slate-900">
        Password Generator
      </h1>

      <input
        className="mt-6 w-full accent-blue-600"
        type="range"
        min="0"
        max="30"
        value={len}
        onChange={(e) => { setlen(Number(e.target.value)) }}
      />
      <div className="mt-4 flex gap-2">
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-slate-900"
          type="text"
          value={pass}
          ref={passwordRef}
          readOnly
        />
        <button
          className="rounded-lg bg-orange-400 px-4 py-2 text-white"
          type="button"
          onClick={copyPass}
        >
          Copy
        </button>
      </div>
      
      <div className="mt-4 space-y-2">
        <label className="flex items-center gap-2">
          <input
            className="h-4 w-4 accent-blue-600"
            type="checkbox"
            checked={allowChar}
            onChange={() => setAllowChar(!allowChar)}
          />
          Set character
        </label>

        <label className="flex items-center gap-2">
          <input
            className="h-4 w-4 accent-blue-600"
            type="checkbox"
            checked={allowNumber}
            onChange={() => setAllowNumber(!allowNumber)}
          />
          Set number
        </label>
      </div>
    </div>
  )
}

export default App
