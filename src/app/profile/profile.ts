import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProfileService } from '../services/profile.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDivider } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-profile',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDivider,
    MatCheckboxModule,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  editing = signal(false);

  profileForm!: FormGroup;

  constructor(
    public profileService: ProfileService,
    private fb: FormBuilder,
    private snack: MatSnackBar,
  ) {
    // ✔ Form is created *after* fb is injected, avoiding the TS error
    this.profileForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      fullName: ['', Validators.required],

      street: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required],

      defaultMinRating: [1, Validators.required],
      newsletter: [false],
    });
  }

  ngOnInit(): void {
    this.profileService.loadProfile().subscribe({
      next: () => this.patchForm(),
    });

    // Auto-update form when signal changes
    effect(() => this.patchForm());
  }

  patchForm() {
    const user = this.profileService.profile();
    if (!user) return;

    this.profileForm.patchValue({
      username: user.username,
      email: user.email,
      fullName: user.fullName,

      street: user.defaultAddress?.street,
      city: user.defaultAddress?.city,
      zip: user.defaultAddress?.zip,
      country: user.defaultAddress?.country,

      defaultMinRating: user.preferences?.defaultMinRating,
      newsletter: user.preferences?.newsletter,
    });
  }

  saveProfile() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const data = this.profileForm.value;

    const patch = {
      username: data.username,
      email: data.email,
      fullName: data.fullName,
      defaultAddress: {
        street: data.street,
        city: data.city,
        zip: data.zip,
        country: data.country,
      },
      preferences: {
        newsletter: data.newsletter,
        defaultMinRating: data.defaultMinRating,
      },
    };

    this.profileService.updateProfile(patch).subscribe({
      next: () => {
        this.snack.open('Profile updated!', 'Close', { duration: 2500 });
        this.editing.set(false);
      },
      error: () => {
        this.snack.open('Failed to update profile', 'Close', { duration: 2500 });
      },
    });
  }
}
