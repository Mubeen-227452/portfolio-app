import { Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';


export const routes: Routes = [
   { path: '', loadComponent: () => import('./app.component').then(m => m.AppComponent) },
  { path: '**', redirectTo: '' }
];
