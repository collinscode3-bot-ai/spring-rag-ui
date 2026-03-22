import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  files: any[] = [];
  storage: any = { used: 0, total: 250, unit: 'GB' };
  diversity: any[] = [];
  aiTip: string = '';
  userProfile: any = {};
  searchQuery: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getFiles().subscribe(data => this.files = data);
    this.apiService.getStorageStats().subscribe(data => this.storage = data);
    this.apiService.getContentDiversity().subscribe(data => this.diversity = data);
    this.apiService.getAiTip().subscribe(data => this.aiTip = data);
    this.apiService.getUserProfile().subscribe(data => this.userProfile = data);
  }

  get storagePercentage(): number {
    return (this.storage.used / this.storage.total) * 100;
  }
}
