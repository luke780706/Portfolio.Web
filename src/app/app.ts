import { Component, inject, OnInit, signal } from '@angular/core';
import { PortfolioService } from './services/portfolio.service';
import { ProjectDto } from './models/project.dto';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ContactMessageDto } from './models/contact-message.dto';

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html'
})
export class App implements OnInit {
  protected readonly title = signal('portfolio-web');
  protected profileDescription = signal<string>('');
  protected projects = signal<ProjectDto[]>([]);

  private _portfolio = inject(PortfolioService);

  submissionStatus = signal<SubmissionStatus>('idle');

  contactForm = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
      nonNullable: true
    }),
    subject: new FormControl('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    message: new FormControl('', {
      validators: [Validators.required, Validators.minLength(10)],
      nonNullable: true
    })
  });

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submissionStatus.set('submitting');

    const contact: ContactMessageDto = this.contactForm.getRawValue();

    this._portfolio.sendContactMessage(contact).subscribe({
      next: () => {
        this.submissionStatus.set('success');
      },
      error: (err) => {
        console.error('Error sending message', err);
        this.submissionStatus.set('error');
      }
    });
  }

  ngOnInit(): void {
    this.submissionStatus.set('idle');
    this._portfolio.getProfile().subscribe({
      next: (data) => {
        this.profileDescription.set(data.profileDescription);
      },
      error: (err) => {
        console.error('Error loading profile', err);
      }
    });

    this._portfolio.getProjects().subscribe({
      next: (data) => {
        this.projects.set(data);
      },
      error: (err) => {
        console.error('Error loading projects', err);
      }
    });
  }
}