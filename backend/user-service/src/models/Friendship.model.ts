export type FriendshipStatus = 'pending' | 'accepted' | 'rejected' | 'blocked';

export interface Friendship {
  id: string;
  user_id: string;
  friend_id: string;
  status: FriendshipStatus;
  requested_at: Date;
  responded_at: Date | null;
  created_at: Date;
  updated_at: Date;
}
