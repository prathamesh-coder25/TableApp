import { Component } from '@angular/core';
import { airlines, animals, apps, artPaintings, awards, beveragesMenu, bridges, citiesMetro, continents, desserts, fashionBrands, festivals, flowers, gadgets, historicalBattles, hotels, insects, islands, landmarks, minerals, mountains, musicalBands, musicalInstrumentsPro, nationalParks, oceans, planets, planetsMoons, professions, rivers, sciDiscoveries, spaceTelescopes, spices, tools, universities, vehiclesModels, volcanoes, webBrowsers } from './const/table';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
title = 'TableApp';

planetsArr = planets;
mountainArr = mountains;
universitiesArr = universities;
animalsArr = animals;
appsArr = apps;
continentsArr = continents;
dessertsArr = desserts;
oceansArr = oceans;
gadgetsArr = gadgets;
landmarksArr = landmarks;
vehiclesModelsArr = vehiclesModels;
professionsArr = professions;
beveragesmenuArr = beveragesMenu;
flowersArr = flowers;
hotelsArr = hotels;
islandsArr = islands;
insectsArr = insects;
festivalsArr = festivals;
riversArr = rivers;
spicesArr = spices;
toolsArr = tools;
mineralsArr = minerals;
planetsMoonsArr = planetsMoons;
musicalBandsArr = musicalBands;
citiesMetroArr = citiesMetro;
sciDiscoveriesArr = sciDiscoveries;
nationalParksArr = nationalParks;
artPaintingsArr = artPaintings;
historicalBattlesArr = historicalBattles;
awardsArr = awards;
bridgesArr = bridges;
spaceTelescopesArr = spaceTelescopes;
fashionBrandsArr = fashionBrands;
musicalInstrumentsProArr = musicalInstrumentsPro;
webBrowsersArr = webBrowsers;
airlinesArr = airlines;
volcanoesArr = volcanoes;

}

