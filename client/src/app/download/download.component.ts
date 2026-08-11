import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-download',
  templateUrl: './download.component.html',
  styleUrls: ['./download.component.css']
})
export class DownloadComponent implements OnInit {
  id!: string;
  item: any = null;
  message = '';
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.api.get(this.id).subscribe((res:any) => { this.item = res; this.loading = false; });
  }

  start(){
    this.message = 'Starting...';
    this.api.startDownload(this.id).subscribe((r:any) => {
      this.message = r.message || 'Started';
    }, err => this.message = 'Failed to start (simulated)');
  }
}
