import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { pool } from '../config/database';
import { User } from '../models/User.model';

const SALT_ROUNDS = 12;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh-secret';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

export interface RegisterInput {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  user: Omit<User, 'password_hash'>;
}

export async function register(input: RegisterInput): Promise<TokenPair> {
  const { email, password, first_name, last_name } = input;
  const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rows.length > 0) {
    throw new Error('Email already registered');
  }
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
  const id = uuidv4();
  await pool.query(
    `INSERT INTO users (id, email, password_hash, first_name, last_name)
     VALUES ($1, $2, $3, $4, $5)`,
    [id, email.toLowerCase(), password_hash, first_name, last_name]
  );
  const userRow = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  const user = userRow.rows[0] as User;
  await pool.query(
    `INSERT INTO privacy_settings (user_id) VALUES ($1)`,
    [id]
  );
  const { password_hash: _, ...userWithoutPassword } = user;
  return generateTokens(userWithoutPassword as User & { password_hash: string });
}

export async function login(input: LoginInput): Promise<TokenPair> {
  const { email, password } = input;
  const result = await pool.query('SELECT * FROM users WHERE email = $1 AND is_active = true', [email.toLowerCase()]);
  if (result.rows.length === 0) {
    throw new Error('Invalid email or password');
  }
  const user = result.rows[0] as User;
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw new Error('Invalid email or password');
  }
  await pool.query('UPDATE users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1', [user.id]);
  const { password_hash: __, ...userWithoutPassword } = user;
  return generateTokens(userWithoutPassword as User & { password_hash: string });
}

function generateTokens(user: Omit<User, 'password_hash'>): TokenPair {
  const payload = { userId: user.id, email: user.email };
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions);
  const refreshToken = jwt.sign({ ...payload, type: 'refresh' }, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN } as jwt.SignOptions);
  return {
    accessToken,
    refreshToken,
    expiresIn: JWT_EXPIRES_IN,
    user,
  };
}

export async function refreshToken(refreshTokenStr: string): Promise<TokenPair> {
  try {
    const decoded = jwt.verify(refreshTokenStr, JWT_REFRESH_SECRET) as { userId: string; email: string };
    const result = await pool.query('SELECT * FROM users WHERE id = $1 AND is_active = true', [decoded.userId]);
    if (result.rows.length === 0) throw new Error('User not found');
    const user = result.rows[0] as User;
    const { password_hash: _, ...userWithoutPassword } = user;
    return generateTokens(userWithoutPassword as User & { password_hash: string });
  } catch {
    throw new Error('Invalid refresh token');
  }
}
