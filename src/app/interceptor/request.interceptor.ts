import { HttpRequest, HttpHandlerFn, HttpEvent, HttpEventType } from "@angular/common/http";
import { inject } from "@angular/core";
import { NgxSpinnerService } from "ngx-spinner";
import { Observable, tap, catchError, throwError } from "rxjs";

export function requestInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const spinnerService = inject(NgxSpinnerService);
  spinnerService.show();
  req = req.clone({ withCredentials: true });
  return next(req).pipe(
    tap(event => {
      if (event.type === HttpEventType.Response) {
        spinnerService.hide();
      }
    }),
    catchError( error => {
      spinnerService.hide();
      return throwError(() => error);
    })
  );
}