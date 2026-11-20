// src/app/beheer-guard.ts - exercise 2: a functional guard that reads a query parameter
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Comfort, not security: the code sits in the URL for everyone to see (h3.5). Chapter 7 does it for real.
export const beheerGuard: CanActivateFn = (route) => {
  if (route.queryParamMap.get('code') === 'tofik123') return true;
  return inject(Router).parseUrl('/tasks');   // not allowed: send the visitor to the overview
};
