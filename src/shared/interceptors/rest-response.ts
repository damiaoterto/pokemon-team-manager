import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { type Response } from 'express';
import { Observable, map } from 'rxjs';

@Injectable()
export class RestResponse implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse<Response>();
    const code = response.statusCode;
    const status = code >= 400 ? 'error' : 'success';

    return next.handle().pipe(
      map((data) => {
        return {
          status,
          code,
          timestamp: new Date().toISOString(),
          data,
        };
      }),
    );
  }
}
