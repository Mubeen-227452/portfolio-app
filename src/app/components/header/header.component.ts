import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  sections = ['home', 'about', 'skills', 'qualification', 'contact'];
  activeSection = 'home';
  menuOpen = false;
  isMobile = false;

  private isScrolling = false;
  private scrollTimeout?: any;

  ngOnInit() {
    this.checkScreen();
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkScreen();
  }

  checkScreen() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) {
      this.menuOpen = false;
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('window:scroll', [])
  onScroll() {
    if (this.isScrolling) return;

    for (const section of this.sections) {
      const el = document.getElementById(section);
      if (!el) continue;
      const rect = el.getBoundingClientRect();

      if (rect.top <= 70 && rect.bottom >= 70) {
        this.activeSection = section;
        break;
      }
    }
  }

  scrollTo(section: string) {
    this.isScrolling = true;
    this.activeSection = section;

    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
    }, 600);
  }
}
