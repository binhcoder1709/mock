export enum DbName {
  USER = 'users',
  ROLE = 'roles',
  PERMISSION = 'permissions',
  ROLE_PERMISSION = 'role_permissions',
  CONVERSATION = 'conversations',
  MESSAGE = 'messages',
  COURSE = 'courses',
  LESSON = 'lessons',
  USER_SESSION = 'user_sessions',
  CHAPTER = 'chapters',
  LESSON_VIDEO = 'lesson_videos',
  INTERACTION_QUESTION = 'interaction_questions',
  QUESTION = 'questions',
  ANSWER = 'answers',
  ORDER = 'orders',
  ORDER_DETAIL = 'order_details',
  PAYMENT = 'payments',
  PLAN = 'plans',
  USER_PLAN = 'user_plans',
  USER_COURSE = 'user_courses',
}

export enum Lang {
  en = 'en',
  vi = 'vi',
}

export enum PermissionKey {
  FULL_PERMISSION = 'FULL_PERMISSION',
  VIEW_CLASSES = 'VIEW_ALL_CLASSES',
  VIEW_CLASSES_OF_STUDENT = 'VIEW_CLASSES_OF_STUDENT',
  VIEW_CLASS_DETAIL = 'VIEW_CLASS_DETAIL',
}

export enum OwnershipKey {
  VIEW_CLASS_DETAIL = 'VIEW_CLASS_DETAIL',
}

export enum RoleKey {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum MailJob {
  SEND_WELCOME_EMAIL = 'SEND_WELCOME_EMAIL',
  SEND_PASSWORD_RESET_EMAIL = 'SEND_PASSWORD_RESET_EMAIL',
  SEND_EMAIL_VERIFICATION = 'SEND_EMAIL_VERIFICATION',
}

export enum QueueName {
  MAIL = 'mail',
  NOTIFICATION = 'notification',
}

export enum MailTemplates {
  WELCOME_EMAIL = 'welcome',
  PASSWORD_RESET_EMAIL = 'password-reset',
  EMAIL_VERIFICATION = 'email-verification',
  FORGOT_PASSWORD_EMAIL = 'forgot-password',
}
