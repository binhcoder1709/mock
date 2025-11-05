import { ContextUser, ParserAgent } from './auth.type';

declare module 'express' {
  interface Request {
    user: ContextUser;
    agent: ParserAgent;
  }
}
