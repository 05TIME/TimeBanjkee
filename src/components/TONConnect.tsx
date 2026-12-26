import { TonConnectButton, useTonWallet } from '@tonconnect/ui-react'

export const TONConnect = () => {
  const wallet = useTonWallet()
  return (
    <div className="px-4 py-4 flex flex-col items-center gap-2">
      <TonConnectButton />
      <p className="text-xs text-slate-400 text-center">
        {wallet
          ? 'Wallet connected. Token rewards and claims are not enabled yet.'
          : 'Connect a TON wallet. Connecting does not issue or purchase tokens.'}
      </p>
    </div>
  )
}
