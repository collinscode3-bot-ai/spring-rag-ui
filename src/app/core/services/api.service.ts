import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { API_CONFIG } from '../constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  getFiles(): Observable<any[]> {
    // For now, returning mock data as requested
    return of([
      {
        name: 'Quarterly_Report_2024.pdf',
        category: 'Financial Data Analytics',
        type: 'PDF Document',
        size: '4.2 MB',
        added: 'Oct 12, 2024',
        status: 'Indexed',
        icon: 'bi bi-file-earmark-pdf-fill',
        iconBg: 'bg-danger-subtle text-danger'
      },
      {
        name: 'Legal_Framework_V2.docx',
        category: 'Compliance & Risk',
        type: 'DOCX Word',
        size: '850 KB',
        added: 'Oct 14, 2024',
        status: 'Indexed',
        icon: 'bi bi-file-earmark-word-fill',
        iconBg: 'bg-primary-subtle text-primary'
      },
      {
        name: 'Customer_LTV_Model.xlsx',
        category: 'Marketing Insights',
        type: 'XLSX Spreadsheet',
        size: '12.7 MB',
        added: 'Oct 15, 2024',
        status: 'Processing',
        icon: 'bi bi-file-earmark-excel-fill',
        iconBg: 'bg-success-subtle text-success'
      },
      {
        name: 'system_prompts_archive.txt',
        category: 'Prompt Engineering',
        type: 'TXT Plain Text',
        size: '45 KB',
        added: 'Oct 16, 2024',
        status: 'Indexed',
        icon: 'bi bi-file-earmark-text-fill',
        iconBg: 'bg-secondary-subtle text-secondary'
      }
    ]);
  }

  getStorageStats(): Observable<any> {
    return of({
      used: 84.2,
      total: 250,
      unit: 'GB'
    });
  }

  getContentDiversity(): Observable<any[]> {
    return of([
      { label: 'PDF Documents', color: '#FF7518' },
      { label: 'Word Files', color: '#007bff' },
      { label: 'Spreadsheets', color: '#28a745' },
      { label: 'Plain Text', color: '#6c757d' }
    ]);
  }

  getAiTip(): Observable<string> {
    return of('Merging multiple small collection can improve for complex queries.');
  }

  getUserProfile(): Observable<any> {
    return of({
      name: 'Julian Rossi',
      tier: 'Standard Tier',
      avatar: 'assets/avatar.png'
    });
  }
}
