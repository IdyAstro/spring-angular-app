import { Component, OnInit } from '@angular/core';
import { GlobalService } from '../../service/global.service';
import { Experience } from '../../models/experience';
import { ResponseWrapper } from '../../models/response-wrapper';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-experiences',
  imports: [],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.css'
})
export class ExperiencesComponent implements OnInit {

  protected experienceList: Experience[] = [];

  protected selectedExperience?:Experience

  constructor(private globalService: GlobalService) {}

  ngOnInit(): void {
    this.getAllExperience();
  }

  async getAllExperience(): Promise<void> {
    try {
      let response: ResponseWrapper = await lastValueFrom(this.globalService.getAllExperience());
      this.experienceList = response.data;
    } catch (e) {
      console.log(e);
    }
  }


  showExperienceDetail(experience: Experience): void {
  this.selectedExperience = experience;
  document.getElementById('offcanvasExperienceBtn')?.click();
}



}
