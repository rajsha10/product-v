export default function CodeEditor({ file }: { file?: string | null }) {
  return (
    <div className="w-full h-full bg-stone-950/88 border border-white/20 rounded-xl p-4 font-mono text-[13px] text-stone-200 shadow-inner overflow-auto custom-scrollbar backdrop-blur-xl">
      <div className="text-stone-400 mb-3 border-b border-white/10 pb-2 font-semibold tracking-wide">
        {'// '}
        {file || 'page.tsx'}
      </div>
      <div>
        <span className="text-purple-400">export default</span> <span className="text-blue-400">function</span> <span className="text-yellow-200">App</span>() {'{'}
      </div>
      <div className="pl-4">
        <span className="text-purple-400">return</span> (
      </div>
      <div className="pl-8 text-stone-300">
        &lt;<span className="text-blue-300">div</span> <span className="text-blue-200">className</span>=<span className="text-green-300">&quot;min-h-screen flex flex-col items-center justify-center bg-stone-950 text-white&quot;</span>&gt;
      </div>
      <div className="pl-12 bg-blue-500/10 -mx-4 px-4 py-0.5 border-l-2 border-blue-500">
        &lt;<span className="text-blue-300">h1</span> <span className="text-blue-200">className</span>=<span className="text-green-300">&quot;text-4xl font-bold bg-gradient-to-r from-white to-stone-400 bg-clip-text text-transparent&quot;</span>&gt;
      </div>
      <div className="pl-16 bg-blue-500/10 -mx-4 px-4 py-0.5 border-l-2 border-blue-500">
        Hello World
      </div>
      <div className="pl-12 bg-blue-500/10 -mx-4 px-4 py-0.5 border-l-2 border-blue-500">
        &lt;/<span className="text-blue-300">h1</span>&gt;
      </div>
      <div className="pl-8">
        &lt;/<span className="text-blue-300">div</span>&gt;
      </div>
      <div className="pl-4">
        )
      </div>
      <div>
        {'}'}
      </div>
    </div>
  )
}
