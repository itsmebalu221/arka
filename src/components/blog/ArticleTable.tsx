export function ArticleTable({ caption, columns, rows }: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="article-table">
      <table>
        <caption>{caption}</caption>
        <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
