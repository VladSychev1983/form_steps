import moment from "moment";
function Table({stepsList, deleteFunc, editFunc}) {
    const sortedList = [...stepsList].sort((a, b) => {
        return moment(a.date, "YYYY-MM-DD").isBefore(moment(b.date, "YYYY-MM-DD"))
      ? 1
      : -1;
  });
    return (
            <table>
                <thead>
                    <tr>
                    <th>Дата (ДД.ММ.ГГ)</th>
                    <th>Пройдено км</th>
                    <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedList.map(row => (
                        <tr key={row.id}>
                            <td>{row.date}</td>
                            <td>{row.distance}</td>
                            <td>
                    <button onClick={() => editFunc(row.id)} className="btn-edit">✏️</button>
              <button onClick={() => deleteFunc(row.id)} className="btn-delete">✖️</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    )
}
export default Table;