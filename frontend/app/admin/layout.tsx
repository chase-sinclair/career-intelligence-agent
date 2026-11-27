import MaterialSymbols from '@/components/MaterialSymbols'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MaterialSymbols />
      {children}
    </>
  )
}
