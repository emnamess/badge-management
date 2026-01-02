import { Component, OnInit } from '@angular/core';
import { BadgeService } from '../badge.service';

interface Badge {
  id: number;
  email: string;
  direction: string;
  tel: string;
}

@Component({
  selector: 'app-badge',
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.css']
})
export class BadgeComponent implements OnInit {
  badges: Badge[] = [];
  selectedBadgeId: number | null = null;  // Pour stocker l'ID du badge dont on affiche les détails

  constructor(private badgeService: BadgeService) {}

  ngOnInit(): void {
    this.badgeService.getBadges().subscribe((data) => {
      this.badges = data;
      console.log('Badges chargés:', this.badges);
    });
  }

  // Question 10: Afficher/masquer les détails d'un badge
  toggleDetails(badgeId: number): void {
    if (this.selectedBadgeId === badgeId) {
      // Si on clique sur le même badge, on cache les détails
      this.selectedBadgeId = null;
    } else {
      // Sinon, on affiche les détails de ce badge
      this.selectedBadgeId = badgeId;
    }
  }

  hideDetails(): void {
    this.selectedBadgeId = null;
  }
}