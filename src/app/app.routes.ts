import { Routes } from '@angular/router';
import { LoginPage } from './login-page/login-page';
import { DashboardPage } from './dashboard-page/dashboard-page';
import { DepreciationFix } from './depreciation-fix/depreciation-fix';
import { DepreciationFixPrincipal } from './depreciation-fix-principal/depreciation-fix-principal';
import { DepreciationFixThreeMonth } from './depreciation-fix-three-month/depreciation-fix-three-month';
import { PageNotFound } from './page-not-found/page-not-found';
import { Member } from './member/member';

export const routes: Routes = [
    {path: '', redirectTo: '/login-page', pathMatch: 'full'},
    {path: 'login-page', component: LoginPage},
    {path: 'dashboard-page', component: DashboardPage},
    {path: 'depreciation-fix', component: DepreciationFix},
    {path: 'depreciation-fix-principal', component: DepreciationFixPrincipal},
    {path: 'depreciation-fix-three-month', component: DepreciationFixThreeMonth},
    {path: 'member', component: Member},
    {path: '**', component: PageNotFound}
];