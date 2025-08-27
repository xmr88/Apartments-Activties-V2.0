import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayComponent } from './overlay/overlay.component';

interface Restaurant {
  name: string;
  image: string;
  link: string;
}

interface Destination {
  name: string;
  image: string;
  description: string;
  location: string;
  link?:string;
}


@Component({
  selector: 'app-list-topics',
  standalone: true,
  imports: [
    CommonModule,   
    OverlayComponent,
  ],
  templateUrl: './list-topics.component.html',
  styleUrls: ['./list-topics.component.css']
})
export class ListTopicsComponent {
  isOverlayOpen = false;
  selectedTitle = '';
  selectedDescription = 'Примерно описание';
  selectedGallery: string[] = [];

  restaurants: Restaurant[] = [
    {
      name: 'Ресторант Балканска Среща',
      image: 'assets/restaurants/balkan.jpg',
      link: 'https://example.com/balkan',
    },
    {
      name: 'Механа При Дядо',
      image: 'assets/restaurants/dyado.jpg',
      link: 'https://example.com/dyado',
    },
    {
      name: 'BBQ Garden Grill',
      image: 'assets/restaurants/bbq.jpg',
      link: 'https://example.com/bbq',
    }
  ];

  destinations: Destination[] = [
    {
      name: 'Орфееви Скали',
      image: 'assets/images/destinations/orpheus-clifs.jpg',
      description: 'Намират се в близост до връх Снежанка и телевизионната кула в курорта Пампорово. До тях води маркирана туристическа пътека. Легендата гласи, че на скалите е седял Орфей, черпейки вдъхновение за песните си от красивата природа и панорамата, която се разкрива от скалистия връх. Долу в ниското проблясват кристалните води на Смолянските езера, разположени стъпаловидно в посока към град Смолян.',
      location: 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=41.6342%2C24.6806%3B41.6285%2C24.683#map=16/41.63232/24.68261'
    },
    {
      name: 'Червената Скала',
      image: 'assets/images/destinations/red-cliff.jpg',
      description: 'Червената скала представлява огромен риолитен блок с височина над 100 метра. Произходът на името й също е обвързан с множество легенди, но най-логично е да се приеме, че сутрин, при изгрев, слънцето я обагря в червено. До скалата води маркирана туристическа пътека. Често в района на Червената скала се срещат стада диви кози, спокойно пасящи по непристъпните планински склонове. Гледката от върха към Смолян си заслужава.',
      location: 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=41.6098%2C24.65924%3B41.59535%2C24.66195#map=14/41.60405/24.66276'
    },
    {
      name: 'Екопътека "Невястата"',
      image: 'assets/images/destinations/ekopateka-neviastata.jpg',
      description: 'Червената скала представлява огромен риолитен блок с височина над 100 метра. Произходът на името й също е обвързан с множество легенди, но най-логично е да се приеме, че сутрин, при изгрев, слънцето я обагря в червено. До скалата води маркирана туристическа пътека. Често в района на Червената скала се срещат стада диви кози, спокойно пасящи по непристъпните планински склонове. Гледката от върха към Смолян си заслужава.',
      location: 'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=41.601945%2C24.698955%3B41.59555%2C24.68963q'
    }
  ];
  
  openOverlay(title: string) {
    this.selectedTitle = title;
    this.isOverlayOpen = true;
    document.body.style.overflow = 'hidden';
  }
  
  handleOverlayClose() {
    this.isOverlayOpen = false;
    document.body.style.overflow = ''; 
  }
  
}
