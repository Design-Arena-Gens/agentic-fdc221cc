import PlatformCard from '../components/PlatformCard.js';
import ScheduleTable from '../components/ScheduleTable.js';

async function getSchedule() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/schedule`, { cache: 'no-store' });
  if (!res.ok) return { schedule: [] };
  return res.json();
}

export default async function Page() {
  const { schedule } = await getSchedule();
  const today = schedule?.[0];

  return (
    <div className="container">
      <div className="header">
        <div className="brand">Viral Topic Agent</div>
        <a className="btn" href="/api/schedule" target="_blank" rel="noreferrer">View JSON</a>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Today's Post</h3>
          {!today && <div className="small">No schedule available.</div>}
          {today && (
            <div>
              <div className="small">Scheduled: {new Date(today.dateISO).toLocaleString()}</div>
              <h3 style={{ marginTop: 8 }}>{today.topic.title}</h3>
              <div className="small"><a href={today.topic.link} target="_blank" rel="noreferrer">{today.topic.link}</a></div>
              {today.media?.image && (
                <div className="media" style={{ marginTop: 10 }}>
                  <img src={today.media.image} alt="preview" />
                </div>
              )}
              {today.media?.video && (
                <div className="media" style={{ marginTop: 10 }}>
                  <video src={today.media.video} controls />
                </div>
              )}
              <div className="platforms" style={{ marginTop: 14 }}>
                <PlatformCard name="X" content={today.content.x} />
                <PlatformCard name="Instagram" content={today.content.instagram} />
                <PlatformCard name="Facebook" content={today.content.facebook} />
                <PlatformCard name="LinkedIn" content={today.content.linkedin} />
              </div>
              <div className="small" style={{ marginTop: 8 }}>
                Hashtags: <span className="hashtags">{today.content.hashtags.join(' ')}</span>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3>Upcoming (next 14 days)</h3>
          {schedule?.length ? (
            <ScheduleTable schedule={schedule} />
          ) : (
            <div className="small">Loading schedule?</div>
          )}
        </div>
      </div>

      <div className="footer">Generated from top news RSS feeds with OpenGraph media.</div>
    </div>
  );
}
