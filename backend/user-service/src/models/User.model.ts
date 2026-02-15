export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  display_name: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  bio: string | null;
  date_of_birth: Date | null;
  gender: string | null;
  location: string | null;
  website: string | null;
  is_verified: boolean;
  is_active: boolean;
  email_verified_at: Date | null;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface UserPublic {
  id: string;
  first_name: string;
  last_name: string;
  display_name: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  bio: string | null;
  is_verified: boolean;
  created_at: Date;
}

export function toPublicUser(u: User): UserPublic {
  return {
    id: u.id,
    first_name: u.first_name,
    last_name: u.last_name,
    display_name: u.display_name,
    avatar_url: u.avatar_url,
    cover_url: u.cover_url,
    bio: u.bio,
    is_verified: u.is_verified,
    created_at: u.created_at,
  };
}
