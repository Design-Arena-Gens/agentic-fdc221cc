export default function ScheduleTable({ schedule }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Topic</th>
          <th>Source</th>
        </tr>
      </thead>
      <tbody>
        {schedule.map((item) => {
          const d = new Date(item.dateISO);
          return (
            <tr key={item.dateISO}>
              <td>{d.toLocaleString()}</td>
              <td>{item.topic.title}</td>
              <td className="small">{item.topic.source}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
