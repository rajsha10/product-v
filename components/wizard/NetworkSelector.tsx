'use client'

const NETWORKS: Record<string, string[]> = {
  evm: ['Ethereum Mainnet', 'Ethereum Sepolia', 'Polygon Mainnet', 'Polygon Testnet'],
  svm: ['Mainnet', 'Testnet', 'Devnet'],
  aptos: ['Mainnet', 'Testnet', 'Devnet'],
  stellar: ['Mainnet', 'Testnet', 'Devnet'],
}

interface NetworkSelectorProps {
  selectedChain: string | null
  selectedNetwork: string | null
  onSelect: (network: string) => void
}

export default function NetworkSelector({ selectedChain, selectedNetwork, onSelect }: NetworkSelectorProps) {
  if (!selectedChain) return null

  const options = NETWORKS[selectedChain] || []

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
      <h3 className="text-[13px] uppercase tracking-widest text-stone-600 font-semibold mb-6">2. Select Network</h3>
      <div className="flex flex-col gap-2">
        {options.map((network) => {
          const isSelected = selectedNetwork === network
          
          return (
            <label 
              key={network}
              className={`
                glass-card flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 group
                ${isSelected 
                  ? 'bg-white/10 border-white/40' 
                  : 'hover:bg-white/5 hover:border-white/20'
                }
              `}
            >
              <div className="relative flex items-center justify-center w-5 h-5">
                <input 
                  type="radio" 
                  name="network" 
                  value={network}
                  checked={isSelected}
                  onChange={() => onSelect(network)}
                  className="peer sr-only"
                />
                <div className={`
                  w-4 h-4 rounded-full border transition-all duration-300
                  ${isSelected ? 'border-white bg-white/20' : 'border-white/20 group-hover:border-white/40'}
                `}>
                  <div className={`
                    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white transition-transform duration-300
                    ${isSelected ? 'scale-100' : 'scale-0'}
                  `} />
                </div>
              </div>
              
              <span className={`text-[14px] transition-colors ${isSelected ? 'text-white font-semibold' : 'text-white/60 group-hover:text-white'}`}>
                {network}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
