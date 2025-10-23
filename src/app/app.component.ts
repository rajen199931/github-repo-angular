import { HttpClient } from "@angular/common/http";
import { Component, VERSION } from "@angular/core";

@Component({
  selector: "my-app",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent {
  name = "Angular " + VERSION.major;
  username: string = '';
  includeForks: boolean = false; 
  repos: any[] = [];
  error = "";
  loading = false;

  constructor(private http: HttpClient) {}

  fetchRepos() {
    this.error = "";
    this.repos = [];
    if (!this.username.trim()) return;

    this.loading = true;
    const url = `https://api.github.com/users/${this.username}/repos`;
    this.http
      .get<any[]>(url, {
        headers: { Accept: "application/vnd.github.v3+json" },
      })
      .subscribe({
        next: (data) => {
          const repos = data
            .filter((repo) => this.includeForks || !repo.fork)
            .sort((a, b) => b.size - a.size);
          this.repos = repos;
          this.loading = false;
        },
        error: () => {
          this.error = "User not found or an error occurred.";
          this.loading = false;
        },
      });
  }
}
