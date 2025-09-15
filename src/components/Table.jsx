function Table({stepsList, deleteFunc}) {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                    <th>Дата (ДД.ММ.ГГ)</th>
                    <th>Пройдено км</th>
                    <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {stepsList.map(row => (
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
        </div>
    )
}
export default Table;