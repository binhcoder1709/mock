// import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
// import { Request } from 'express';
// import { Observable } from 'rxjs';
// import { OwnershipKey } from '../constrants';
// import { OWNERSHIP_KEY } from '../decorators/ownership.decorator';

// @Injectable()
// export class OwnershipGuard implements CanActivate {
//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest<Request>();
//     const requiredOwnerships = this.reflector.getAllAndOverride<OwnershipKey[]>(
//       OWNERSHIP_KEY,
//       [context.getHandler(), context.getClass()],
//     );

//     const user = request.user;

//     const ownerships = this.getOwnerships(context);
//     if (!ownerships || ownerships.length === 0) {
//       return true; // No ownerships required, allow access
//     }

//     // Check if the user has the required ownership
//     return ownerships.some((ownership) => user.ownerships.includes(ownership));
//   }
// }
