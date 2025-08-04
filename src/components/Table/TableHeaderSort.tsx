
type Props = {
  currentColumn: boolean;
  sortAsc?: string;
};

export function TableHeaderSort({ currentColumn, sortAsc }: Props) {
  return (
    <>
      <span className={currentColumn ? (sortAsc ? '' : 'opacity-50') : 'opacity-50'}>🔼</span>
      <span className={`${currentColumn ? (sortAsc ? 'opacity-50' : '') : 'opacity-50'} ml-1`}>🔽</span>
    </>
  )
}
