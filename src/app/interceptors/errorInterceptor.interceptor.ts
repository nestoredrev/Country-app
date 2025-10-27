import type { HttpHandler, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req:HttpRequest<any>, next:HttpHandlerFn) => {
  
    console.log(req.urlWithParams.split('/').at(-1)); // se obtiene el ultimo valor de la URL
  
    return next(req).pipe(
    catchError((error) => {

      switch (error.status) {
        case 401:
        // go to anyPage  
        break;
        case 403:
          return throwError( () => new Error('No tienes permisos para esta acción'));
        break;
        case 404:
          return throwError( () => new Error('No se han encontrado datos'));
        break;
      
        default:
          return throwError( () => new Error('Error en el servidor. Intenta más tarde.'));
          break;
      }

      return throwError(() => 'Algo ha fallado!');
    })
  );

};
