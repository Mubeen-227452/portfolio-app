
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-qualifications',
  imports: [CommonModule],
  templateUrl: './qualifications.component.html',
  styleUrl: './qualifications.component.scss',
 animations: [
    trigger('listStagger', [
      transition('* => *', [
        query(
          ':enter',
          [
            style({ opacity: 0, transform: 'translateX({{offset}})' }),
            stagger(150, [
              animate(
                '600ms ease-out',
                style({ opacity: 1, transform: 'translateX(0)' })
              ),
            ]),
          ],
          { optional: true, params: { offset: '0' } }
        ),
      ]),
    ]),
  ],
})
export class QualificationsComponent {
  activeTab: 'education' | 'work' = 'education';

  educationData = [
    { title: 'SSLC', subtitle: 'Manba-Ul-Ula-Hr sec school,TamilNadu', year: '2014 - 2015' },
    { title: 'HSC', subtitle: 'Manba-Ul-Ula-Hr sec school,TamilNadu', year: '2016 - 2017' },
    { title: 'BSc CS', subtitle: 'Jamal Mohamed College', year: '2017 - 2020' },
  ];

  workData = [
    { title: 'Programmer ', subtitle: 'Cognizant Technology Solutions', year: '2021 - 2022' },
    { title: 'Programmer Analyst Trainee', subtitle: 'Cognizant Technology Solutions', year: '2022 - 2023' },
    { title: 'Programmer Analyst', subtitle: 'Cognizant Technology Solutions', year: '2023 - 2024' },
  ];

  selectTab(tab: 'education' | 'work') {
    this.activeTab = tab;
  }

  getActiveData() {
    return this.activeTab === 'education' ? this.educationData : this.workData;
  }
   getAnimationOffset(i: number) {
    return i % 2 === 0 ? '-100px' : '100px';
  }
}