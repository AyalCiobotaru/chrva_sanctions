import { Routes } from '@angular/router';
import { authGuard } from '@core/auth.guard';
import { sanctionClubGuard } from '@core/sanction-club.guard';
import { AdminCurrentSanctionRequestsPageComponent } from '@features/admin-sanction-requests/current/admin-current-sanction-requests-page.component';
import { ClubDirectoryPageComponent } from '@features/club-directory/club-directory-page.component';
import { ClubsPageComponent } from '@features/clubs/clubs-page.component';
import { CoordinatorsPageComponent } from '@features/coordinators/coordinators-page.component';
import { LoginPageComponent } from '@features/login/login-page.component';
import { MigrationPageComponent } from '@features/migration/migration-page.component';
import { OverviewPageComponent } from '@features/overview/overview-page.component';
import { ReportsPageComponent } from '@features/reports/reports-page.component';
import { CurrentSanctionRequestsPageComponent } from '@features/sanction-requests/current/current-sanction-requests-page.component';
import { SanctionRequestFormPageComponent } from '@features/sanction-requests/form/sanction-request-form-page.component';
import { SanctionHistoryPageComponent } from '@features/sanction-requests/history/sanction-history-page.component';
import { SanctionRequestLoginPageComponent } from '@features/sanction-requests/login/sanction-request-login-page.component';
import { SanctionRequestPrintPageComponent } from '@features/sanction-requests/print/sanction-request-print-page.component';
import { TournamentsPageComponent } from '@features/tournaments/tournaments-page.component';

export const routes: Routes = [
  { path: '', component: OverviewPageComponent, title: 'CHRVA Juniors Migration' },
  { path: 'club-directory', component: ClubDirectoryPageComponent, title: 'Club Directory' },
  { path: 'login', component: LoginPageComponent, title: 'Sign in' },
  { path: 'sanction-requests/login', component: SanctionRequestLoginPageComponent, title: 'Sanction Request Login' },
  { path: 'sanction-requests', redirectTo: 'sanction-requests/history', pathMatch: 'full' },
  {
    path: 'sanction-requests/history',
    component: SanctionHistoryPageComponent,
    canActivate: [sanctionClubGuard],
    title: 'Sanction History'
  },
  {
    path: 'sanction-requests/current',
    component: CurrentSanctionRequestsPageComponent,
    canActivate: [sanctionClubGuard],
    title: 'Current Sanction Requests'
  },
  {
    path: 'sanction-requests/new',
    component: SanctionRequestFormPageComponent,
    canActivate: [sanctionClubGuard],
    title: 'Sanction Form'
  },
  {
    path: 'sanction-requests/:id/edit',
    component: SanctionRequestFormPageComponent,
    canActivate: [sanctionClubGuard],
    title: 'Edit Sanction Request'
  },
  {
    path: 'sanction-requests/:id/view',
    component: SanctionRequestPrintPageComponent,
    canActivate: [sanctionClubGuard],
    title: 'View Sanction Request'
  },
  {
    path: 'clubs',
    component: ClubsPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin', 'generic', 'clubCommunications'] },
    title: 'Club Contacts'
  },
  {
    path: 'coordinators',
    component: CoordinatorsPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin', 'generic'] },
    title: 'Regional Junior Contacts'
  },
  {
    path: 'tournaments',
    component: TournamentsPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin', 'generic'] },
    title: 'AES Tournaments'
  },
  {
    path: 'reports',
    component: ReportsPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin', 'generic'] },
    title: 'Reports'
  },
  {
    path: 'admin/sanction-requests/current',
    component: AdminCurrentSanctionRequestsPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin'] },
    title: 'Admin Current Sanction Requests'
  },
  {
    path: 'admin/sanction-requests/:id/edit',
    component: SanctionRequestFormPageComponent,
    canActivate: [authGuard],
    data: { allowedRoles: ['master', 'toolsAdmin'] },
    title: 'Edit Sanction Request'
  },
  {
    path: 'migration',
    component: MigrationPageComponent,
    canActivate: [authGuard],
    data: { requiredRole: 'master' },
    title: 'Migration Inventory'
  },
  { path: '**', redirectTo: '' }
];
