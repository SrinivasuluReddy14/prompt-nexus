import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PromptService {

  API = 'http://localhost:8000/prompts/';

  constructor(private http: HttpClient) {}

  getPrompts() {
    return this.http.get<any[]>(this.API);
  }

  getPrompt(id: string) {
    return this.http.get<any>(`${this.API}${id}/`);
  }

  createPrompt(data: any) {
    return this.http.post(this.API, data);
  }
}