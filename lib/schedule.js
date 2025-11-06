import dayjs from 'dayjs';
import { generatePlatformContent } from './content.js';

export function buildSchedule(topics, days = 14, hour = 9) {
  const schedule = [];
  const count = Math.min(days, topics.length || days);
  for (let i = 0; i < count; i++) {
    const date = dayjs().add(i, 'day').hour(hour).minute(0).second(0).millisecond(0);
    const topic = topics[i % topics.length];
    const platformContent = generatePlatformContent(topic);
    schedule.push({
      dateISO: date.toISOString(),
      topic,
      content: platformContent
    });
  }
  return schedule;
}
