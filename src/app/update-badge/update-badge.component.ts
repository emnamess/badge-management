import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BadgeService } from '../badge.service';

interface Badge {
  id: number;
  email: string;
  direction: string;
  tel: string;
}

@Component({
  selector: 'app-update-badge',
  templateUrl: './update-badge.component.html',
  styleUrls: ['./update-badge.component.css']
})
export class UpdateBadgeComponent implements OnInit {
  badgeId!: number;
  badge: Badge | undefined;
  loading: boolean = true;  // Add loading state

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private badgeService: BadgeService
  ) {
    console.log('🚀 UpdateBadgeComponent constructor called!');
  }

  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  console.log('🔍 ID from route:', id);
  console.log('🔍 Route snapshot:', this.route.snapshot);
  console.log('🔍 All params:', this.route.snapshot.params);
  
  if (id) {
    this.badgeId = +id;
    console.log('🔍 Badge ID converted to number:', this.badgeId);
    console.log('🔍 Type of badgeId:', typeof this.badgeId);
    console.log('🔍 Calling getBadgeById...');
    
    // Test direct HTTP call
    this.badgeService.getBadgeById(this.badgeId).subscribe({
      next: (data) => {
        console.log('✅ Success! Badge récupéré:', data);
        console.log('✅ Badge type:', typeof data);
        console.log('✅ Badge keys:', Object.keys(data));
        this.badge = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ ERROR DETAILS:');
        console.error('❌ Full error object:', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error statusText:', error.statusText);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error url:', error.url);
        this.loading = false;
      }
    });
  } else {
    console.error('❌ Aucun ID trouvé dans la route');
    this.loading = false;
  }
}

  affecterBadge(): void {
    if (this.badge) {
      this.badgeService.updateBadge(this.badgeId, this.badge).subscribe({
        next: () => {
          alert(`Le badge ${this.badgeId} a été mis à jour avec succès.`);
          this.router.navigate(['/admin']); // Redirect to admin dashboard
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour:', error);
          alert('Erreur lors de la mise à jour du badge');
        }
      });
    }
  }
}