import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);

  public ngOnInit(): void {
    this.activatedRoute.data.subscribe((data) => {
      console.log(data);
    });

    this.activatedRoute.queryParams.subscribe((params) => {
      console.log(params);
    });

    this.activatedRoute.params.subscribe((params) => {
      console.log(params);
    });

    console.log(this.activatedRoute.snapshot.queryParams);
  }

  public navigateTo404(): void {
    void this.router.navigate(['404']);
  }

  public navigateBack(): void {
    void this.router.navigate(['../', '../'], {
      relativeTo: this.activatedRoute
    });
  }
}
