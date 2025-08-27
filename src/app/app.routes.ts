import { Routes } from '@angular/router';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { ExploreComponent } from './components/explore/explore.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HeroSectionComponent }, // FIXED: Changed HomeComponent to HeroSectionComponent
  { path: 'explore', component: ExploreComponent },
  { path: 'contact', component: ContactComponent }
];
