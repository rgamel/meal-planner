export function PageTitle({ children }: { children: string | JSX.Element | (string | JSX.Element)[] }) {
  return (
    <div className="page-header">
      <h1 className="page-title">{children}</h1>
    </div>
  )
}
