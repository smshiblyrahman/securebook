import cron from 'node-cron';
import { deleteExpiredStories } from './story.service';

export function startCleanupCron(): void {
  cron.schedule('*/15 * * * *', async () => {
    try {
      const deleted = await deleteExpiredStories();
      if (deleted > 0) console.log(`Story cleanup: removed ${deleted} expired stories`);
    } catch (e) {
      console.error('Story cleanup error:', e);
    }
  });
}
