import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProfileDto } from '../models/profile.dto';
import { ProjectDto } from '../models/project.dto';
import { ContactMessageDto } from '../models/contact-message.dto';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {
    private _http = inject(HttpClient);

    private readonly _apiUrl = environment.apiUrl;

    getProfile(): Observable<ProfileDto> {
        return this._http.get<ProfileDto>(
            `${this._apiUrl}/portfolio/profile`
        );
    }

    getProjects(): Observable<ProjectDto[]> {
        return this._http.get<ProjectDto[]>(
            `${this._apiUrl}/portfolio/projects`
        );
    }

    sendContactMessage(contact: ContactMessageDto): Observable<void> {
        return this._http.post<void>(
            `${this._apiUrl}/portfolio/contact`,
            contact
        );
    }
}