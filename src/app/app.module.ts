import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  // Importer FormsModule
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { BadgeComponent } from './badge/badge.component';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { UpdateBadgeComponent } from './update-badge/update-badge.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardAdminComponent,
    NotFoundComponent,
    BadgeComponent,
    UpdateBadgeComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,  
    ],
  providers: [provideHttpClient()],

  bootstrap: [AppComponent]
})
export class AppModule { }
