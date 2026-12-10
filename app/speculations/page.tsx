"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import AgriPatterns from "@/components/AgriPatterns";

const categories = [
  { id: "all", label: "Toutes" },
  { id: "vivrier", label: "Cultures vivrières" },
  { id: "maraicher", label: "Maraîchage" },
  { id: "rente", label: "Cultures de rente" },
  { id: "fruitier", label: "Arboriculture" },
  { id: "elevage", label: "Élevage" },
];

const speculations = [
  // ==================== CULTURES VIVRIERES ====================
  { 
    name: "Maïs", famille: "Poacées", cat: "vivrier", 
    zones: ["Hauts Plateaux", "Savanes Guinéennes", "Forêts Bimodales"], 
    cycle: "90-120 jours", rendement: "2-5 t/ha",
    description: "Céréale de base de l'alimentation camerounaise, cultivée dans presque toutes les régions.",
    economie: { prixMoyen: "180-220 FCFA/kg", marches: ["Bafoussam", "Yaoundé", "Garoua"], debouches: "Alimentation humaine, provenderie, brasserie", exportation: "Marché sous-régional CEMAC" },
    itk: { preparation: "Labour profond (20-25 cm), hersage, fumure de fond NPK", semis: "Écartement 80x25 cm, 2-3 graines par poquet", entretien: "2 sarclages, buttage, apport urée", protection: "Foreurs de tige, chenilles légionnaires", recolte: "Séchage sur pied jusqu'à 14% humidité" },
    specificites: ["Exigeant en eau à la floraison", "Rotation avec légumineuses", "Variétés hybrides plus productives"]
  },
  { 
    name: "Manioc", famille: "Euphorbiacées", cat: "vivrier", 
    zones: ["Forêts Bimodales", "Forêts Monomodales", "Savanes Guinéennes"], 
    cycle: "12-18 mois", rendement: "15-30 t/ha",
    description: "Culture de sécurité alimentaire, résistante à la sécheresse et aux sols pauvres.",
    economie: { prixMoyen: "100-150 FCFA/kg", marches: ["Douala", "Yaoundé", "Kribi"], debouches: "Consommation directe, gari, tapioca, bâtons", exportation: "Amidon industriel" },
    itk: { preparation: "Défrichement, labour léger, billonnage", semis: "Boutures 20-25 cm, inclinées à 45°, 1mx1m", entretien: "Sarclages 4 premiers mois, buttage", protection: "Cochenille farineuse, mosaïque", recolte: "Arrachage manuel, récolte échelonnée" },
    specificites: ["Tolère sols acides et pauvres", "Variétés douces vs amères", "Association maïs/arachide"]
  },
  { 
    name: "Plantain", famille: "Musacées", cat: "vivrier", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "12-15 mois", rendement: "8-15 t/ha",
    description: "Féculent majeur de la zone forestière, consommé sous de nombreuses formes.",
    economie: { prixMoyen: "200-300 FCFA/kg", marches: ["Douala", "Yaoundé", "Buea"], debouches: "Consommation directe, chips, farine", exportation: "Marché local" },
    itk: { preparation: "Trouaison 50x50x50 cm, fumure organique", semis: "Rejets œilletonnés, 1600 pieds/ha", entretien: "Œilletonnage, tuteurage, paillage", protection: "Charançon, cercosporiose noire", recolte: "Coupe du régime à maturité" },
    specificites: ["Sols riches et bien drainés", "Sensible au vent", "Replantation tous les 5-7 ans"]
  },
  { 
    name: "Macabo", famille: "Aracées", cat: "vivrier", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "10-12 mois", rendement: "8-15 t/ha",
    description: "Tubercule apprécié pour sa chair violette ou blanche, base de plats traditionnels.",
    economie: { prixMoyen: "250-400 FCFA/kg", marches: ["Yaoundé", "Douala", "Ebolowa"], debouches: "Consommation directe, transformation", exportation: "Diaspora" },
    itk: { preparation: "Labour, billonnage, fumure organique", semis: "Fragments de tubercules, 1mx0.8m", entretien: "Sarclages, buttage, cendres", protection: "Pourriture en sol mal drainé", recolte: "Arrachage à maturité" },
    specificites: ["Sols riches en matière organique", "Ombre partielle possible", "Conservation délicate"]
  },
  { 
    name: "Arachide", famille: "Fabacées", cat: "vivrier", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes", "Forêts Bimodales"], 
    cycle: "90-120 jours", rendement: "1-2 t/ha",
    description: "Légumineuse oléagineuse majeure, source de protéines et d'huile.",
    economie: { prixMoyen: "400-600 FCFA/kg", marches: ["Garoua", "Maroua", "Ngaoundéré"], debouches: "Huilerie, pâte d'arachide", exportation: "Huile, tourteaux" },
    itk: { preparation: "Labour léger, hersage fin, chaulage", semis: "En ligne 40x15 cm, 2 graines/poquet", entretien: "Sarclage-buttage, pas d'azote", protection: "Aflatoxines, rosette", recolte: "Arrachage au jaunissement" },
    specificites: ["Améliore la fertilité (azote)", "Sensible excès d'eau", "Rotation avec céréales"]
  },
  { 
    name: "Igname", famille: "Dioscoréacées", cat: "vivrier", 
    zones: ["Savanes Guinéennes", "Forêts Bimodales"], 
    cycle: "8-12 mois", rendement: "10-25 t/ha",
    description: "Tubercule noble, très prisé dans le Nord et l'Ouest du Cameroun.",
    economie: { prixMoyen: "300-500 FCFA/kg", marches: ["Garoua", "Bamenda", "Yaoundé"], debouches: "Consommation directe, pilé, frites", exportation: "Demande diaspora" },
    itk: { preparation: "Buttes de 40-50 cm, fumure organique", semis: "Semenceaux 200-300g, 1mx1m", entretien: "Tuteurage, sarclages", protection: "Anthracnose, nématodes", recolte: "Arrachage manuel à maturité" },
    specificites: ["Sols profonds et meubles", "Tuteurage obligatoire", "Conservation 2-3 mois possible"]
  },
  { 
    name: "Haricot", famille: "Fabacées", cat: "vivrier", 
    zones: ["Hauts Plateaux", "Savanes Guinéennes", "Soudano-Sahélienne"], 
    cycle: "70-90 jours", rendement: "0.8-1.5 t/ha",
    description: "Légumineuse à grains, source majeure de protéines végétales.",
    economie: { prixMoyen: "600-900 FCFA/kg", marches: ["Bafoussam", "Foumban", "Maroua"], debouches: "Consommation directe, conserverie", exportation: "Marché sous-régional" },
    itk: { preparation: "Labour léger, planches", semis: "En ligne 40x20 cm, 2 graines/poquet", entretien: "Sarclages, pas d'azote", protection: "Anthracnose, bruches", recolte: "Récolte gousses sèches" },
    specificites: ["Fixation azote atmosphérique", "Sensible humidité excessive", "Stockage avec insecticide"]
  },
  { 
    name: "Sorgho", famille: "Poacées", cat: "vivrier", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes"], 
    cycle: "90-150 jours", rendement: "1-3 t/ha",
    description: "Céréale rustique du Nord, tolérante à la sécheresse.",
    economie: { prixMoyen: "150-200 FCFA/kg", marches: ["Maroua", "Garoua", "Kousseri"], debouches: "Alimentation, bouillie, bière locale (bil-bil)", exportation: "Local" },
    itk: { preparation: "Labour léger, semis direct", semis: "À la volée ou en ligne 60x20 cm", entretien: "1-2 sarclages", protection: "Striga, mineuse des tiges", recolte: "Coupe des panicules à maturité" },
    specificites: ["Très tolérant sécheresse", "Adapté sols pauvres", "Base alimentation Grand Nord"]
  },
  { 
    name: "Mil", famille: "Poacées", cat: "vivrier", 
    zones: ["Soudano-Sahélienne"], 
    cycle: "75-120 jours", rendement: "0.5-1.5 t/ha",
    description: "Céréale traditionnelle de l'Extrême-Nord, très rustique.",
    economie: { prixMoyen: "180-250 FCFA/kg", marches: ["Maroua", "Kousseri", "Mokolo"], debouches: "Bouillie, couscous, bière", exportation: "Local" },
    itk: { preparation: "Semis direct après première pluie", semis: "À la volée ou poquets 50x50 cm", entretien: "Sarclage-démariage", protection: "Oiseaux, mildiou", recolte: "Coupe chandelles" },
    specificites: ["Le plus tolérant à la sécheresse", "Sols sableux", "Culture de subsistance"]
  },
  { 
    name: "Riz", famille: "Poacées", cat: "vivrier", 
    zones: ["Forêts Monomodales", "Savanes Guinéennes", "Soudano-Sahélienne"], 
    cycle: "120-150 jours", rendement: "2-5 t/ha",
    description: "Céréale en forte demande, cultivée en pluvial et irrigué.",
    economie: { prixMoyen: "350-500 FCFA/kg", marches: ["Yaoundé", "Douala", "Garoua"], debouches: "Consommation directe", exportation: "Forte importation à substituer" },
    itk: { preparation: "Planage, aménagement hydraulique (irrigué)", semis: "Pépinière puis repiquage ou semis direct", entretien: "Désherbage, gestion eau", protection: "Pyriculariose, foreurs", recolte: "Moisson à maturité, battage" },
    specificites: ["Irrigué plus productif que pluvial", "Forte demande nationale", "Politique d'autosuffisance"]
  },
  // ==================== MARAICHAGE ====================
  { 
    name: "Tomate", famille: "Solanacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "90-120 jours", rendement: "20-40 t/ha",
    description: "Légume-fruit le plus cultivé au Cameroun, base de la cuisine locale.",
    economie: { prixMoyen: "200-500 FCFA/kg", marches: ["Tous marchés urbains"], debouches: "Frais, concentré", exportation: "Transformation" },
    itk: { preparation: "Pépinière 3 semaines, planches surélevées", semis: "Repiquage 50x40 cm, tuteurage", entretien: "Ébourgeonnage, irrigation", protection: "Mildiou, Tuta absoluta", recolte: "Échelonnée tous les 3-4 jours" },
    specificites: ["Très sensible maladies fongiques", "Goutte-à-goutte idéal", "Prix très volatil"]
  },
  { 
    name: "Piment", famille: "Solanacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "90-150 jours", rendement: "5-15 t/ha",
    description: "Condiment incontournable de la cuisine camerounaise.",
    economie: { prixMoyen: "500-1500 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais, séché, poudre", exportation: "Demande régionale" },
    itk: { preparation: "Pépinière, planches drainées", semis: "Repiquage 50x40 cm", entretien: "Sarclages, tuteurage", protection: "Anthracnose, pucerons", recolte: "Cueillette échelonnée" },
    specificites: ["Plusieurs variétés locales", "Séchage au soleil", "Bonne conservation"]
  },
  { 
    name: "Oignon", famille: "Alliacées", cat: "maraicher", 
    zones: ["Soudano-Sahélienne", "Hauts Plateaux"], 
    cycle: "120-150 jours", rendement: "15-30 t/ha",
    description: "Légume bulbe très demandé, production concentrée au Nord.",
    economie: { prixMoyen: "300-600 FCFA/kg", marches: ["Maroua", "Garoua", "Yaoundé"], debouches: "Frais, séché", exportation: "Tchad, RCA, Gabon" },
    itk: { preparation: "Pépinière, planches bien nivelées", semis: "Repiquage 15x10 cm", entretien: "Irrigation régulière, désherbage", protection: "Thrips, mildiou", recolte: "Arrachage à verse des feuilles" },
    specificites: ["Saison sèche idéale", "Stockage 3-6 mois", "Forte demande nationale"]
  },
  { 
    name: "Chou", famille: "Brassicacées", cat: "maraicher", 
    zones: ["Hauts Plateaux", "Forêts Bimodales"], 
    cycle: "90-120 jours", rendement: "25-40 t/ha",
    description: "Légume feuille très populaire dans l'Ouest et les grandes villes.",
    economie: { prixMoyen: "150-300 FCFA/kg", marches: ["Bafoussam", "Yaoundé", "Douala"], debouches: "Frais", exportation: "Local" },
    itk: { preparation: "Pépinière, planches fumées", semis: "Repiquage 60x50 cm", entretien: "Arrosages, buttage", protection: "Chenilles, pucerons", recolte: "Coupe pomme ferme" },
    specificites: ["Préfère climat frais", "Ouest = zone idéale", "Sensible chaleur"]
  },
  { 
    name: "Carotte", famille: "Apiacées", cat: "maraicher", 
    zones: ["Hauts Plateaux"], 
    cycle: "90-120 jours", rendement: "20-35 t/ha",
    description: "Légume racine cultivé principalement dans l'Ouest.",
    economie: { prixMoyen: "300-500 FCFA/kg", marches: ["Bafoussam", "Yaoundé", "Douala"], debouches: "Frais, jus", exportation: "Local" },
    itk: { preparation: "Sol meuble profond, planches", semis: "Semis direct en ligne", entretien: "Éclaircissage, désherbage", protection: "Mouche de la carotte", recolte: "Arrachage à maturité" },
    specificites: ["Sol sans cailloux", "Climat frais", "Demande urbaine croissante"]
  },
  { 
    name: "Gombo", famille: "Malvacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "60-90 jours", rendement: "8-15 t/ha",
    description: "Légume fruit mucilagineux, ingrédient clé des sauces.",
    economie: { prixMoyen: "400-700 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais, séché", exportation: "Régional" },
    itk: { preparation: "Labour, fumure organique", semis: "Poquets 60x40 cm", entretien: "Sarclages", protection: "Jassides, chenilles", recolte: "Cueillette tous les 2 jours" },
    specificites: ["Croissance rapide", "Récolte fréquente", "Séchage possible"]
  },
  { 
    name: "Laitue", famille: "Astéracées", cat: "maraicher", 
    zones: ["Hauts Plateaux", "Forêts Bimodales"], 
    cycle: "45-60 jours", rendement: "15-25 t/ha",
    description: "Salade verte prisée en milieu urbain.",
    economie: { prixMoyen: "200-400 FCFA/pied", marches: ["Yaoundé", "Douala", "Bafoussam"], debouches: "Frais, restauration", exportation: "Local" },
    itk: { preparation: "Pépinière courte, planches ombragées", semis: "Repiquage 25x25 cm", entretien: "Arrosages fréquents", protection: "Pucerons, limaces", recolte: "Coupe pomme formée" },
    specificites: ["Cycle très court", "Demande hôtels/restaurants", "Sensible chaleur"]
  },
  { 
    name: "Concombre", famille: "Cucurbitacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "50-70 jours", rendement: "20-35 t/ha",
    description: "Légume fruit rafraîchissant, demande urbaine croissante.",
    economie: { prixMoyen: "200-400 FCFA/kg", marches: ["Yaoundé", "Douala"], debouches: "Frais, salade", exportation: "Local" },
    itk: { preparation: "Poquets enrichis, paillage", semis: "3-4 graines par poquet, 1mx0.5m", entretien: "Palissage possible, irrigation", protection: "Oïdium, pucerons", recolte: "Cueillette fruits jeunes" },
    specificites: ["Croissance rapide", "Irrigation indispensable", "Tuteurage augmente rendement"]
  },
  { 
    name: "Pastèque", famille: "Cucurbitacées", cat: "maraicher", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes"], 
    cycle: "80-100 jours", rendement: "25-40 t/ha",
    description: "Fruit d'eau populaire en saison sèche.",
    economie: { prixMoyen: "100-200 FCFA/kg", marches: ["Maroua", "Garoua", "Yaoundé"], debouches: "Frais", exportation: "Local" },
    itk: { preparation: "Poquets espacés 2mx2m, fumure", semis: "3-4 graines par poquet", entretien: "Paillage, 1-2 sarclages", protection: "Anthracnose, pucerons", recolte: "Son mat au tapotement" },
    specificites: ["Forte chaleur tolérée", "Gros fruits = transport délicat", "Saison sèche idéale"]
  },
  { 
    name: "Poivron", famille: "Solanacées", cat: "maraicher", 
    zones: ["Hauts Plateaux", "Forêts Bimodales"], 
    cycle: "90-120 jours", rendement: "15-25 t/ha",
    description: "Piment doux, demande croissante en milieu urbain.",
    economie: { prixMoyen: "600-1000 FCFA/kg", marches: ["Yaoundé", "Douala", "Bafoussam"], debouches: "Frais, restauration", exportation: "Local" },
    itk: { preparation: "Pépinière, planches paillées", semis: "Repiquage 50x40 cm", entretien: "Tuteurage, irrigation", protection: "Pucerons, acariens", recolte: "Cueillette fruits colorés" },
    specificites: ["Prix élevé", "Marché de niche", "Climat tempéré préféré"]
  },
  { 
    name: "Aubergine", famille: "Solanacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "90-120 jours", rendement: "20-35 t/ha",
    description: "Légume fruit violet ou blanc, ingrédient des sauces.",
    economie: { prixMoyen: "200-400 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais", exportation: "Local" },
    itk: { preparation: "Pépinière, planches fumées", semis: "Repiquage 60x50 cm", entretien: "Tuteurage léger", protection: "Acariens, flétrissement", recolte: "Cueillette fruits brillants" },
    specificites: ["Variété locale = petite ronde", "Assez rustique", "Production étalée"]
  },
  { 
    name: "Morelle noire", famille: "Solanacées", cat: "maraicher", 
    zones: ["Toutes zones"], 
    cycle: "45-60 jours", rendement: "5-10 t/ha",
    description: "Légume feuille traditionnel (zom, ndolè).",
    economie: { prixMoyen: "300-600 FCFA/botte", marches: ["Tous marchés"], debouches: "Frais", exportation: "Local" },
    itk: { preparation: "Planches ombragées", semis: "Semis direct ou repiquage", entretien: "Arrosages fréquents", protection: "Peu de ravageurs", recolte: "Cueillette feuilles" },
    specificites: ["Très populaire", "Cycle court", "Culture facile"]
  },

  // ==================== CULTURES DE RENTE ====================
  { 
    name: "Cacao", famille: "Malvacées", cat: "rente", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "3-5 ans (entrée prod.)", rendement: "400-800 kg/ha",
    description: "Culture d'exportation majeure, pilier de l'économie rurale du Sud.",
    economie: { prixMoyen: "1200-1800 FCFA/kg", marches: ["Yaoundé", "Douala"], debouches: "Export fèves, transformation locale", exportation: "Europe, Asie - 5e producteur mondial" },
    itk: { preparation: "Défrichement partiel, ombrage provisoire", semis: "Pépinière 6 mois, plantation 3mx3m", entretien: "Taille, désherbage, ombrage", protection: "Pourriture brune, mirides, swollen shoot", recolte: "Cabossage, fermentation 6 jours, séchage" },
    specificites: ["Ombrage obligatoire jeunes plants", "Certification qualité = premium", "Renouvellement vergers vieillissants"]
  },
  { 
    name: "Café Arabica", famille: "Rubiacées", cat: "rente", 
    zones: ["Hauts Plateaux"], 
    cycle: "3-4 ans (entrée prod.)", rendement: "500-1500 kg/ha",
    description: "Café d'altitude de l'Ouest, qualité reconnue.",
    economie: { prixMoyen: "1500-2500 FCFA/kg", marches: ["Bafoussam", "Dschang"], debouches: "Export, torréfaction locale", exportation: "Europe, marché specialty" },
    itk: { preparation: "Trouaison, ombrage léger", semis: "Pépinière 1 an, plantation 2.5mx2.5m", entretien: "Taille, égourmandage, paillage", protection: "Scolytes, rouille", recolte: "Cueillette sélective cerises mûres" },
    specificites: ["Altitude >1000m", "Qualité = prix premium", "Main-d'œuvre intensive récolte"]
  },
  { 
    name: "Café Robusta", famille: "Rubiacées", cat: "rente", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "2-3 ans (entrée prod.)", rendement: "800-2000 kg/ha",
    description: "Café de basse altitude, plus rustique que l'Arabica.",
    economie: { prixMoyen: "800-1200 FCFA/kg", marches: ["Yaoundé", "Douala"], debouches: "Export, instant coffee", exportation: "Marché mondial" },
    itk: { preparation: "Défrichement, trouaison", semis: "Boutures ou graines, 3mx3m", entretien: "Recépage, égourmandage", protection: "Scolytes, trachéomycose", recolte: "Cueillette ou gaulage" },
    specificites: ["Plus productif qu'Arabica", "Tolérant basse altitude", "Prix inférieur"]
  },
  { 
    name: "Palmier à huile", famille: "Arécacées", cat: "rente", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "3-4 ans (entrée prod.)", rendement: "15-25 t régimes/ha",
    description: "Oléagineux majeur, huile rouge traditionnelle et industrielle.",
    economie: { prixMoyen: "60-100 FCFA/kg régimes", marches: ["Douala", "Kribi", "Édéa"], debouches: "Huile rouge, huile raffinée, savonnerie", exportation: "Déficit national = importation" },
    itk: { preparation: "Défrichement, piquetage 9mx9m", semis: "Plants sélectionnés de pépinière agréée", entretien: "Fauchage, élagage, fertilisation", protection: "Fusariose, rats", recolte: "Coupe régimes mûrs (oranges)" },
    specificites: ["Culture pérenne 25-30 ans", "Variétés améliorées = meilleur rendement", "Forte demande nationale"]
  },
  { 
    name: "Hévéa", famille: "Euphorbiacées", cat: "rente", 
    zones: ["Forêts Monomodales", "Forêts Bimodales"], 
    cycle: "6-7 ans (entrée prod.)", rendement: "1.5-2.5 t caoutchouc/ha",
    description: "Arbre à latex, base de l'industrie du caoutchouc.",
    economie: { prixMoyen: "400-700 FCFA/kg latex", marches: ["Douala"], debouches: "Export latex, transformation locale", exportation: "Asie, Europe" },
    itk: { preparation: "Défrichement, lignes à 6mx3m", semis: "Plants greffés de pépinière", entretien: "Désherbage, fertilisation", protection: "Fomes, phytophtora", recolte: "Saignée quotidienne des panneaux" },
    specificites: ["Saigneur = métier spécialisé", "Culture industrielle surtout", "Cycle très long"]
  },
  { 
    name: "Coton", famille: "Malvacées", cat: "rente", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes"], 
    cycle: "150-180 jours", rendement: "1-2 t/ha",
    description: "Culture de rente du Grand Nord, fibre textile.",
    economie: { prixMoyen: "250-300 FCFA/kg", marches: ["SODECOTON"], debouches: "Fibre textile, huile, tourteaux", exportation: "Fibre vers Asie" },
    itk: { preparation: "Labour profond, fumure NPK", semis: "Semis en ligne après premières pluies", entretien: "Sarclages, écimage", protection: "Chenilles carpophages (6-8 traitements)", recolte: "Récolte manuelle capsules ouvertes" },
    specificites: ["Culture encadrée SODECOTON", "Intrants à crédit", "Forte pression phytosanitaire"]
  },
  // ==================== ARBORICULTURE ====================
  { 
    name: "Avocat", famille: "Lauracées", cat: "fruitier", 
    zones: ["Hauts Plateaux", "Forêts Bimodales"], 
    cycle: "4-6 ans (entrée prod.)", rendement: "8-15 t/ha",
    description: "Fruit oléagineux en forte demande locale et export.",
    economie: { prixMoyen: "500-1000 FCFA/kg", marches: ["Bafoussam", "Yaoundé", "Douala"], debouches: "Frais, huile, export", exportation: "Europe (Hass)" },
    itk: { preparation: "Trouaison 60x60x60 cm, fumure fond", semis: "Plants greffés, 8mx8m", entretien: "Taille formation, paillage", protection: "Anthracnose, phytophthora", recolte: "Cueillette fruits mûrs" },
    specificites: ["Variété Hass = export", "Altitude 1000-2000m idéale", "Marché en expansion"]
  },
  { 
    name: "Mangue", famille: "Anacardiacées", cat: "fruitier", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes"], 
    cycle: "4-5 ans (entrée prod.)", rendement: "10-20 t/ha",
    description: "Fruit tropical majeur du Nord Cameroun.",
    economie: { prixMoyen: "200-400 FCFA/kg", marches: ["Garoua", "Maroua", "Yaoundé"], debouches: "Frais, séchée, jus", exportation: "Potentiel sous-exploité" },
    itk: { preparation: "Trouaison, plantation saison pluies", semis: "Plants greffés (variétés améliorées)", entretien: "Taille, désherbage cuvette", protection: "Mouche des fruits, anthracnose", recolte: "Cueillette manuelle" },
    specificites: ["Saison courte = glut de production", "Séchage solaire = valeur ajoutée", "Variétés Kent/Amélie = export"]
  },
  { 
    name: "Papaye", famille: "Caricacées", cat: "fruitier", 
    zones: ["Toutes zones"], 
    cycle: "9-12 mois (entrée prod.)", rendement: "30-60 t/ha",
    description: "Fruit tropical à croissance rapide, très productif.",
    economie: { prixMoyen: "150-300 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais, papaïne (latex)", exportation: "Local principalement" },
    itk: { preparation: "Sol bien drainé, trous 40x40x40", semis: "Graines ou plants, 2.5mx2.5m", entretien: "Fertilisation régulière, irrigation", protection: "Viroses (PRSV), cochenilles", recolte: "Cueillette fruits virant jaune" },
    specificites: ["Entrée production rapide", "Sensible froid et excès eau", "Durée vie 3-4 ans"]
  },
  { 
    name: "Agrumes", famille: "Rutacées", cat: "fruitier", 
    zones: ["Toutes zones"], 
    cycle: "3-5 ans (entrée prod.)", rendement: "15-30 t/ha",
    description: "Oranges, mandarines, citrons - demande nationale forte.",
    economie: { prixMoyen: "300-600 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais, jus", exportation: "Local" },
    itk: { preparation: "Trouaison 60x60x60, drainage", semis: "Plants greffés sur porte-greffe adapté", entretien: "Taille, fertilisation, irrigation", protection: "Greening, cochenilles, mouche", recolte: "Cueillette fruits colorés" },
    specificites: ["Porte-greffe = clé réussite", "Irrigation saison sèche", "Vergers en expansion"]
  },
  { 
    name: "Ananas", famille: "Broméliacées", cat: "fruitier", 
    zones: ["Forêts Monomodales", "Forêts Bimodales"], 
    cycle: "14-18 mois", rendement: "40-60 t/ha",
    description: "Fruit export majeur, production industrielle et paysanne.",
    economie: { prixMoyen: "200-400 FCFA/kg", marches: ["Douala", "Yaoundé"], debouches: "Frais, jus, conserve, export", exportation: "Europe - produit phare" },
    itk: { preparation: "Labour profond, billons", semis: "Rejets ou couronnes, densité 50000/ha", entretien: "Désherbage, TIF (induction florale)", protection: "Symphyles, cochenilles", recolte: "Cueillette fruit coloré à la base" },
    specificites: ["Traitement induction florale", "Main-d'œuvre intensive", "Certification GlobalGAP = export"]
  },
  { 
    name: "Banane dessert", famille: "Musacées", cat: "fruitier", 
    zones: ["Forêts Monomodales", "Forêts Bimodales"], 
    cycle: "9-12 mois", rendement: "30-50 t/ha",
    description: "Fruit d'exportation majeur, plantations industrielles.",
    economie: { prixMoyen: "200-350 FCFA/kg", marches: ["Douala", "Export"], debouches: "Export frais, marché local", exportation: "Europe - 1er produit agricole export" },
    itk: { preparation: "Défrichement, drainage, trouaison", semis: "Vitroplants ou rejets, 1600-2000/ha", entretien: "Effeuillage, haubanage, gainage", protection: "Cercosporiose (traitements aériens)", recolte: "Coupe régimes verts, mûrisseries" },
    specificites: ["Culture industrielle surtout", "Certification exigeante", "Chaîne du froid indispensable"]
  },
  { 
    name: "Safou", famille: "Burséracées", cat: "fruitier", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "5-7 ans (entrée prod.)", rendement: "50-150 kg/arbre",
    description: "Fruit oléagineux traditionnel, très prisé localement.",
    economie: { prixMoyen: "500-1000 FCFA/kg", marches: ["Yaoundé", "Douala", "Ebolowa"], debouches: "Frais (bouilli/grillé)", exportation: "Diaspora (demande forte)" },
    itk: { preparation: "Trouaison, ombrage initial", semis: "Semis direct ou plants, 10mx10m", entretien: "Peu exigeant une fois établi", protection: "Peu de ravageurs", recolte: "Cueillette ou ramassage" },
    specificites: ["Arbre forestier traditionnel", "Saisonnalité courte (2-3 mois)", "Potentiel export diaspora"]
  },
  { 
    name: "Cola", famille: "Malvacées", cat: "fruitier", 
    zones: ["Forêts Bimodales", "Forêts Monomodales"], 
    cycle: "6-8 ans (entrée prod.)", rendement: "200-500 kg/ha",
    description: "Noix stimulante, valeur culturelle et commerciale.",
    economie: { prixMoyen: "2000-4000 FCFA/kg", marches: ["Foumban", "Yaoundé", "Nord"], debouches: "Consommation traditionnelle, cérémonies", exportation: "Nigeria, Niger, Mali" },
    itk: { preparation: "Ombrage forestier ou cacaoyère", semis: "Graines fraîches, 8mx8m", entretien: "Très peu exigeant", protection: "Charançons de stockage", recolte: "Ramassage cabosses, extraction noix" },
    specificites: ["Culture associée cacao", "Stockage = perte de poids", "Commerce transfrontalier"]
  },

  // ==================== ELEVAGE ====================
  { 
    name: "Poulet de chair", famille: "Aviculture", cat: "elevage", 
    zones: ["Toutes zones"], 
    cycle: "45-60 jours", rendement: "2-2.5 kg/sujet",
    description: "Élevage à cycle court, forte demande urbaine.",
    economie: { prixMoyen: "2500-3500 FCFA/kg vif", marches: ["Tous marchés urbains"], debouches: "Vif, abattu, rôtisseries", exportation: "Local (concurrence import)" },
    itk: { preparation: "Bâtiment ventilé, litière", semis: "Poussins 1 jour de couvoir agréé", entretien: "Aliment starter/croissance, eau propre", protection: "Newcastle, Gumboro, coccidiose", recolte: "Vente à 45-60 jours, 2-2.5 kg" },
    specificites: ["Aliment = 70% du coût", "Vaccination stricte", "Marges serrées"]
  },
  { 
    name: "Poule pondeuse", famille: "Aviculture", cat: "elevage", 
    zones: ["Toutes zones"], 
    cycle: "18 mois production", rendement: "280-320 oeufs/poule",
    description: "Production d'oeufs de consommation, demande constante.",
    economie: { prixMoyen: "80-120 FCFA/œuf", marches: ["Tous marchés"], debouches: "Œufs frais, boulangerie", exportation: "Local" },
    itk: { preparation: "Bâtiment avec pondoirs, cages ou sol", semis: "Poulettes 18 semaines vaccinées", entretien: "Aliment pondeuse, éclairage", protection: "Newcastle, bronchite, parasites", recolte: "Ramassage quotidien oeufs" },
    specificites: ["Entrée ponte = 5-6 mois", "Réforme à 18 mois", "Aliment pondeuse spécifique"]
  },
  { 
    name: "Porc", famille: "Porciculture", cat: "elevage", 
    zones: ["Hauts Plateaux", "Forêts Bimodales"], 
    cycle: "6-8 mois", rendement: "80-120 kg/sujet",
    description: "Élevage à forte valeur ajoutée, demande Ouest et grandes villes.",
    economie: { prixMoyen: "1800-2500 FCFA/kg vif", marches: ["Bafoussam", "Yaoundé", "Douala"], debouches: "Vif, charcuterie", exportation: "Local" },
    itk: { preparation: "Porcherie cimentée, fosses", semis: "Porcelets sevrés de race améliorée", entretien: "Alimentation équilibrée, eau", protection: "PPA, gale, vers", recolte: "Vente à 80-120 kg (6-8 mois)" },
    specificites: ["Interdit dans zones musulmanes", "Alimentation = clé rentabilité", "PPA = risque majeur"]
  },
  { 
    name: "Tilapia", famille: "Pisciculture", cat: "elevage", 
    zones: ["Toutes zones"], 
    cycle: "6-8 mois", rendement: "3-10 t/ha/an",
    description: "Poisson d'élevage le plus répandu au Cameroun.",
    economie: { prixMoyen: "1500-2500 FCFA/kg", marches: ["Tous marchés"], debouches: "Frais, fumé", exportation: "Local" },
    itk: { preparation: "Étang 400-1000 m2, arrivée eau", semis: "Alevins mono-sexes mâles, 2-3/m2", entretien: "Alimentation, fertilisation étang", protection: "Prédateurs, qualité eau", recolte: "Vidange ou filet à 250-400g" },
    specificites: ["Mono-sexe = meilleure croissance", "Aliment flottant recommandé", "Polyculture possible"]
  },
  { 
    name: "Poisson-chat (Clarias)", famille: "Pisciculture", cat: "elevage", 
    zones: ["Toutes zones"], 
    cycle: "6-10 mois", rendement: "5-20 t/ha/an",
    description: "Silure africain, chair appréciée, élevage intensif possible.",
    economie: { prixMoyen: "2000-3000 FCFA/kg", marches: ["Yaoundé", "Douala"], debouches: "Frais, fumé, braisé", exportation: "Local" },
    itk: { preparation: "Bassins béton ou bâches", semis: "Alevins de 5-10g, 20-50/m2 (intensif)", entretien: "Alimentation intensive, tri par taille", protection: "Cannibalisme, qualité eau", recolte: "Pêche à 500g-1kg+" },
    specificites: ["Supporte haute densité", "Respire air atmosphérique", "Carnivore = aliment protéique"]
  },
  { 
    name: "Bovin viande", famille: "Élevage bovin", cat: "elevage", 
    zones: ["Soudano-Sahélienne", "Hauts Plateaux", "Savanes Guinéennes"], 
    cycle: "3-4 ans", rendement: "150-250 kg carcasse",
    description: "Élevage extensif traditionnel, source de viande rouge.",
    economie: { prixMoyen: "2500-3500 FCFA/kg vif", marches: ["Tous marchés"], debouches: "Boucherie, export bétail", exportation: "Nigeria, Gabon" },
    itk: { preparation: "Pâturages, points d'eau", semis: "Achats jeunes ou naissage", entretien: "Pâturage, compléments saison sèche", protection: "Trypanosomose, fièvre aphteuse", recolte: "Vente 3-4 ans, 300-400 kg vif" },
    specificites: ["Élevage extensif dominant", "Transhumance Nord", "Embouche = valeur ajoutée"]
  },
  { 
    name: "Caprin", famille: "Élevage caprin", cat: "elevage", 
    zones: ["Soudano-Sahélienne", "Savanes Guinéennes"], 
    cycle: "12-18 mois", rendement: "12-20 kg carcasse",
    description: "Petit ruminant rustique, élevé pour viande et cérémonies.",
    economie: { prixMoyen: "2500-4000 FCFA/kg vif", marches: ["Marchés Nord", "Yaoundé (fêtes)"], debouches: "Vif (cérémonies), boucherie", exportation: "Local" },
    itk: { preparation: "Abri simple, pâturage", semis: "Achat ou naissage local", entretien: "Pâturage, compléments", protection: "Parasites, PPR", recolte: "Vente selon besoins" },
    specificites: ["Très rustique", "Demande fêtes religieuses", "Peu exigeant"]
  },
  { 
    name: "Lapin", famille: "Cuniculture", cat: "elevage", 
    zones: ["Toutes zones"], 
    cycle: "3-4 mois", rendement: "2-2.5 kg/sujet",
    description: "Élevage familial, viande maigre diététique.",
    economie: { prixMoyen: "3000-4500 FCFA/kg", marches: ["Yaoundé", "Douala"], debouches: "Restauration, particuliers", exportation: "Local - marché niche" },
    itk: { preparation: "Clapiers surélevés, hygiène", semis: "Reproducteurs de race", entretien: "Fourrage + aliment composé", protection: "Coccidiose, gale", recolte: "Vente à 2.5-3 mois" },
    specificites: ["Reproduction rapide", "Aliment local possible", "Marché limité"]
  },
];

function SpeculationModal({ spec, onClose }: { spec: typeof speculations[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-forest-dark text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-amber-400 text-sm font-medium mb-1">{spec.famille}</p>
              <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--serif)" }}>{spec.name}</h2>
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white text-2xl leading-none">&times;</button>
          </div>
          <p className="text-white/80 mt-3">{spec.description}</p>
          <div className="flex gap-4 mt-4 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full">{spec.cycle}</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">{spec.rendement}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Economie */}
          <div>
            <h3 className="text-lg font-semibold text-forest-dark mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-dark" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Économie locale
            </h3>
            <div className="bg-amber-light/30 rounded-xl p-4 space-y-2">
              <p><span className="font-medium">Prix moyen :</span> <span className="text-amber-dark font-semibold">{spec.economie.prixMoyen}</span></p>
              <p><span className="font-medium">Marchés :</span> {spec.economie.marches.join(", ")}</p>
              <p><span className="font-medium">Débouchés :</span> {spec.economie.debouches}</p>
              <p><span className="font-medium">Export :</span> {spec.economie.exportation}</p>
            </div>
          </div>

          {/* ITK */}
          <div>
            <h3 className="text-lg font-semibold text-forest-dark mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-forest" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>
              Itineraire technique
            </h3>
            <div className="bg-forest-light rounded-xl p-4 space-y-3 text-sm">
              <p><span className="font-semibold text-forest-dark">Préparation :</span> {spec.itk.preparation}</p>
              <p><span className="font-semibold text-forest-dark">Semis/Plantation :</span> {spec.itk.semis}</p>
              <p><span className="font-semibold text-forest-dark">Entretien :</span> {spec.itk.entretien}</p>
              <p><span className="font-semibold text-forest-dark">Protection :</span> {spec.itk.protection}</p>
              <p><span className="font-semibold text-forest-dark">Récolte :</span> {spec.itk.recolte}</p>
            </div>
          </div>

          {/* Specificites */}
          <div>
            <h3 className="text-lg font-semibold text-forest-dark mb-3">Spécificités</h3>
            <ul className="space-y-2">
              {spec.specificites.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-dark mt-1">&#10003;</span>
                  <span className="text-ink-mid">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Zones */}
          <div>
            <h4 className="text-sm font-semibold text-forest-dark mb-2">Zones adaptées</h4>
            <div className="flex flex-wrap gap-2">
              {spec.zones.map((zone, i) => (
                <span key={i} className="bg-forest-light text-forest-dark px-3 py-1.5 rounded-full text-sm">{zone}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-neutral-mid p-4 bg-neutral flex justify-between items-center">
          <p className="text-ink-light text-sm">Fiche ITK complète dans l'application</p>
          <Link href="/application#telecharger" className="bg-amber-dark hover:bg-forest text-white font-semibold px-6 py-2 rounded-xl transition-colors">
            Télécharger Kessel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SpeculationsPage() {
  useScrollReveal();
  const [activeCat, setActiveCat] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedSpec, setSelectedSpec] = useState<typeof speculations[0] | null>(null);

  const filtered = speculations.filter((s) => {
    const matchCat = activeCat === "all" || s.cat === activeCat;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.famille.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative bg-forest-dark pt-28 pb-20 overflow-hidden">
        <Image src="/images/speculations-hero.jpg" alt="" fill className="object-cover object-center" priority quality={85} />
        <div className="absolute inset-0 bg-forest-dark/70" />
        <AgriPatterns />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <p className="reveal text-amber-400 font-semibold text-sm uppercase tracking-wider mb-3">Catalogue</p>
          <h1 className="reveal reveal-delay-1 text-4xl md:text-5xl font-semibold text-white mb-6" style={{ fontFamily: "var(--serif)" }}>
            {speculations.length}+ speculations<br /><em className="text-amber-light">supportees.</em>
          </h1>
          <p className="reveal reveal-delay-2 text-lg text-white/70 max-w-3xl mx-auto">
            Cliquez sur une spéculation pour découvrir son économie locale, son itinéraire technique et ses spécificités.
          </p>
        </div>
      </section>

      {/* CATALOGUE */}
      <section className="py-24 bg-neutral">
        <div className="max-w-6xl mx-auto px-6">
          {/* Filtres */}
          <div className="reveal flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={"px-4 py-2 rounded-full text-sm font-medium transition-all " + (activeCat === cat.id ? "bg-forest text-white" : "bg-white text-forest-dark hover:bg-forest-light")}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="md:ml-auto">
              <input
                type="text"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-64 px-4 py-2 rounded-xl border border-neutral-mid focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="reveal reveal-delay-1 mb-6">
            <p className="text-ink-light">{filtered.length} speculation{filtered.length > 1 ? "s" : ""} - cliquez pour voir les details</p>
          </div>

          {/* Grille */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((spec, i) => (
              <button
                key={i}
                onClick={() => setSelectedSpec(spec)}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-forest-dark group-hover:text-forest transition-colors">{spec.name}</h3>
                    <p className="text-ink-light text-sm">{spec.famille}</p>
                  </div>
                  <span className={"text-xs px-2 py-1 rounded-full font-medium " + (
                    spec.cat === "vivrier" ? "bg-forest-light text-forest" :
                    spec.cat === "maraicher" ? "bg-orange-100 text-orange-700" :
                    spec.cat === "rente" ? "bg-amber-100 text-amber-700" :
                    spec.cat === "fruitier" ? "bg-pink-100 text-pink-700" :
                    "bg-blue-100 text-blue-700"
                  )}>
                    {spec.cat === "vivrier" ? "Vivrier" : spec.cat === "maraicher" ? "Maraîchage" : spec.cat === "rente" ? "Rente" : spec.cat === "fruitier" ? "Fruitier" : "Élevage"}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-ink-light" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="text-ink-mid">{spec.cycle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-ink-light" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="text-amber-dark font-medium">{spec.economie.prixMoyen}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-neutral-mid flex items-center justify-between">
                  <span className="text-xs text-ink-light">{spec.zones.length} zone(s)</span>
                  <span className="text-forest text-sm font-medium group-hover:underline">Voir détails</span>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-ink-light">Aucune spéculation trouvée.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <Image src="/images/cta-aerial.jpg" alt="" fill className="object-cover object-center" quality={85} />
        <div className="absolute inset-0 bg-forest-dark/70" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="reveal text-3xl md:text-4xl font-semibold text-white mb-6" style={{ fontFamily: "var(--serif)" }}>
            Votre culture n'est pas<br /><em className="text-amber-light">dans la liste ?</em>
          </h2>
          <p className="reveal reveal-delay-1 text-lg text-white/70 mb-10">
            Nous enrichissons régulièrement notre catalogue. Contactez-nous pour suggérer une nouvelle spéculation.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/application#telecharger" className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-light text-forest-dark font-semibold px-8 py-4 rounded-xl transition-all hover:-translate-y-0.5">
              Télécharger l'app
            </Link>
            <a href="https://wa.me/237659374501" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-xl transition-colors">
              Suggérer une culture
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {selectedSpec && <SpeculationModal spec={selectedSpec} onClose={() => setSelectedSpec(null)} />}
    </>
  );
}