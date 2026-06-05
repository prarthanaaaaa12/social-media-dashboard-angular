import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

interface FeedPost {
  owner: string;
  time: string;
  headline: string;
  body: string;
  tags: string[];
  stats: string[];
  featured?: boolean;
}

interface MessageItem {
  label: string;
  time: string;
}

interface NavLink {
  title: string;
  desc: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  activeTab = signal('Feed');
  draft = signal('');
  notifications = signal(3);
  statusMessage = signal('Ready to share something amazing.');

  navLinks: NavLink[] = [
    { title: 'Feed', desc: 'Today\'s pulse' },
    { title: 'Stories', desc: 'Capture moments' },
    { title: 'Analytics', desc: 'Growth insights' },
    { title: 'Drafts', desc: 'Unpublished ideas' }
  ];

  storyTabs = ['Your story', 'Trends', 'Highlights', 'Mentions'];

  trendTags = ['#BrandStory', '#NightLaunch', '#CreatorMode'];

  messages: MessageItem[] = [
    { label: 'Anna • New campaign notes', time: '1m' },
    { label: 'Dev team • UI refresh ready', time: '24m' },
    { label: 'Mark • Live session plan', time: '3h' }
  ];

  feedPosts = signal<FeedPost[]>([
    {
      owner: '@socialpulse',
      time: '2h ago',
      headline: 'Launching a mood-driven feed experience',
      body: 'Everything is about feeling the moment — from immersive cards to live reactions and story layers.',
      tags: ['#design', '#ux', '#social'],
      stats: ['🔥 4.2K', '💬 392', '✨ 128'],
      featured: true
    },
    {
      owner: '@uxnova',
      time: '5h ago',
      headline: 'Community engagement spikes 24%',
      body: 'People love the refreshed visual rhythm and faster interactions across the platform.',
      tags: ['#engagement', '#growth'],
      stats: ['👍 1.3K', '💬 214', '💾 87']
    },
    {
      owner: '@dailyvibes',
      time: '8h ago',
      headline: 'Animated story teasers drive saves',
      body: 'Top creators are using branded stickers and motion to boost content retention.',
      tags: ['#stories', '#creative'],
      stats: ['🔥 4.1K', '💬 392', '✨ 128']
    }
  ]);

  updateDraft(event: Event) {
    const target = event.target as HTMLTextAreaElement;
    this.draft.set(target.value);
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
    this.statusMessage.set(`Viewing ${tab}.`);
  }

  createPost() {
    const content = this.draft().trim();
    if (!content) {
      this.statusMessage.set('Write a quick story before posting.');
      return;
    }

    this.feedPosts.update((posts) => [
      {
        owner: '@you',
        time: 'Just now',
        headline: 'Fresh update from SocialPulse',
        body: content,
        tags: ['#live', '#update'],
        stats: ['🔥 45', '💬 8'],
        featured: false
      },
      ...posts
    ]);

    this.draft.set('');
    this.statusMessage.set('Your post is live — nice work!');
  }

  schedulePost() {
    this.statusMessage.set('Scheduled for later — check your drafts.');
  }

  markRead() {
    this.notifications.set(0);
    this.statusMessage.set('All notifications marked as read.');
  }
}
