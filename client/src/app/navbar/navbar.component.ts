import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Output() themeToggle = new EventEmitter<boolean>();

  checked = document.documentElement.getAttribute('data-theme') === 'dark';

  toggle(){
    this.checked = !this.checked;
    this.themeToggle.emit(this.checked);
  }
}
