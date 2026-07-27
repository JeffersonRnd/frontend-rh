import { Component, HostListener, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  imports: [
    MatButtonModule, MatDividerModule, MatIconModule, MatMenuModule,
    MatSidenavModule, MatToolbarModule, RouterLinkActive, RouterLink, RouterOutlet
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  private auth = inject(AuthService);

  private readonly MOBILE_BREAKPOINT = 768;
  protected $isMobile = signal(window.innerWidth < this.MOBILE_BREAKPOINT);
  protected $sidenavOpened = signal(window.innerWidth >= this.MOBILE_BREAKPOINT);

  @HostListener('window:resize')
  onResize() {
    const mobile = window.innerWidth < this.MOBILE_BREAKPOINT;
    this.$isMobile.set(mobile);
    if (!mobile) this.$sidenavOpened.set(true);
  }

  isAdmin() { return this.auth.isAdmin(); }
  isHuesped() { return this.auth.isHuesped(); }
  getRol() { return this.auth.isAdmin() ? 'Administrador' : 'Huésped'; }
  logout() { this.auth.logout(); }

  closeIfMobile() {
    if (this.$isMobile()) this.$sidenavOpened.set(false);
  }
}