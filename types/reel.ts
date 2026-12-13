export interface ReelItem {
  id: string;
  keyword: string;
  title: string;
  tags: string;
  thumb: string;
  reel_url: string;
  md_content: string;
  status: string;
  updated_at: string;
}

export interface ReelsApiResponse {
  reels?: ReelItem[];
  reel?: ReelItem | null;
  error?: string;
}
