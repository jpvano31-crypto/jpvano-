
import { User, Post, Story, Message, AdCampaign } from '../types';

const DB_KEYS = {
  USERS: 'jp_db_users_x',
  POSTS: 'jp_db_posts_x',
  STORIES: 'jp_db_stories_x',
  MESSAGES: 'jp_db_messages_x',
  SAVED: 'jp_db_saved_ids_x',
  ADS: 'jp_db_ads_x'
};

export const AVAILABLE_COUNTRIES = [
  { code: 'BR', name: 'Brasil' },
  { code: 'US', name: 'Estados Unidos' },
  { code: 'PT', name: 'Portugal' },
  { code: 'JP', name: 'Japão' },
  { code: 'DE', name: 'Alemanha' }
];

export const CATEGORIES = ['TECNOLOGIA', 'ESTILO DE VIDA', 'MÚSICA', 'MODA', 'ESPORTES', 'ARTE'];

// Configurações do Motor de Ads
export const ADS_CONFIG = {
  MIN_BUDGET: 2.0,
  COST_PER_VIEW: 0.01, // R$ 0,01 por visualização (100 views por R$ 1,00)
};

class JPDatabase {
  private static instance: JPDatabase;
  private constructor() { this.init(); }

  public static getInstance(): JPDatabase {
    if (!JPDatabase.instance) JPDatabase.instance = new JPDatabase();
    return JPDatabase.instance;
  }

  private init() {
    if (!localStorage.getItem(DB_KEYS.USERS)) this.save(DB_KEYS.USERS, []);
    if (!localStorage.getItem(DB_KEYS.POSTS)) this.save(DB_KEYS.POSTS, []);
    if (!localStorage.getItem(DB_KEYS.STORIES)) this.save(DB_KEYS.STORIES, []);
    if (!localStorage.getItem(DB_KEYS.MESSAGES)) this.save(DB_KEYS.MESSAGES, {});
    if (!localStorage.getItem(DB_KEYS.SAVED)) this.save(DB_KEYS.SAVED, []);
    if (!localStorage.getItem(DB_KEYS.ADS)) this.save(DB_KEYS.ADS, []);
  }

  private save(key: string, data: any) { localStorage.setItem(key, JSON.stringify(data)); }
  private get(key: string): any {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  public getUsers(): User[] { return this.get(DB_KEYS.USERS) || []; }
  public saveUsers(users: User[]) { this.save(DB_KEYS.USERS, users); }
  public getPosts(): Post[] { return this.get(DB_KEYS.POSTS) || []; }
  public savePosts(posts: Post[]) { this.save(DB_KEYS.POSTS, posts); }
  public getStories(): Story[] { return this.get(DB_KEYS.STORIES) || []; }
  public saveStories(stories: Story[]) { this.save(DB_KEYS.STORIES, stories); }
  public getAds(): AdCampaign[] { return this.get(DB_KEYS.ADS) || []; }
  public saveAds(ads: AdCampaign[]) { this.save(DB_KEYS.ADS, ads); }
  
  public getMessages(): Record<string, any> { return this.get(DB_KEYS.MESSAGES) || {}; }
  public saveMessages(msgs: any) { this.save(DB_KEYS.MESSAGES, msgs); }
  public getSavedIds(): string[] { return this.get(DB_KEYS.SAVED) || []; }
  public saveSavedIds(ids: string[]) { this.save(DB_KEYS.SAVED, ids); }

  public resetDatabase() {
    Object.values(DB_KEYS).forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }

  public getFullDump() {
    return {
      users: this.getUsers(),
      posts: this.getPosts(),
      stories: this.getStories(),
      ads: this.getAds()
    };
  }
}

export const db = JPDatabase.getInstance();
