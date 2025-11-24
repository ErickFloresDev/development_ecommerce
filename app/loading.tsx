export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background text-primary z-50">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-sm text-muted-foreground">Cargando...</p>
    </div>
  )
}
