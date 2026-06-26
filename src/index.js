const bouton_accueil = document.getElementById("btn-accueil")
const bouton_menu = document.getElementById("btn-menu")
const bouton_contact = document.getElementById("btn-contact")
const contenu = document.getElementById("content")
/*-------------home------------------ */
const titre = document.createElement("h1")
titre.id = "grand_titre"
titre.textContent = "Kelly la Délice"
contenu.appendChild(titre)

const paragraphe_1 = document.createElement("p")
paragraphe_1.id = "paragraphe_1"
paragraphe_1.textContent = "Chez Kelly la Délice, le porridge est tout simplement délicieux! L'ambiance et le service sont tellement agréables qu'on se croirait en pleine foret, en train de manger comme un ours! C'est exactement le genre d'endroit ou j'ai envie de retourner sans cesse."
contenu.appendChild(paragraphe_1)

const titre_2 = document.createElement("h2")
titre_2.id = "titre_2"
titre_2.textContent = "Heures"
contenu.appendChild(titre_2)

const liste = document.createElement("ul")
const element1 = document.createElement("li")
element1.textContent = "Dimanche : 8h - 20h"
liste.appendChild(element1)
contenu.appendChild(liste)
const element2 = document.createElement("li")
element2.textContent = "Lundi : 6h - 18h"
liste.appendChild(element2)
contenu.appendChild(liste)
const element3 = document.createElement("li")
element3.textContent = "Mardi : 6h - 18h"
liste.appendChild(element3)
contenu.appendChild(liste)
const element4 = document.createElement("li")
element4.textContent = "Mercredi : 6h - 18h"
liste.appendChild(element4)
contenu.appendChild(liste)
const element5 = document.createElement("li")
element5.textContent = "Jeudi : 6h - 22h"
liste.appendChild(element5)
contenu.appendChild(liste)
const element6 = document.createElement("li")
element6.textContent = "Vendredi : 6h - 22h"
liste.appendChild(element6)
contenu.appendChild(liste)
const element7 = document.createElement("li")
element7.textContent = "Samedi : 6h - 22h"
liste.appendChild(element7)
contenu.appendChild(liste)

const titre_3 = document.createElement("h2")
titre_3.id = "titre_3"
titre_3.textContent = "Emplacement"
contenu.appendChild(titre_3)

const paragraphe_2 = document.createElement("p")
paragraphe_2.id = "paragraphe_1"
paragraphe_2.textContent = "123 Forest Drive, Forestville, Maine"
contenu.appendChild(paragraphe_2)
/*-------------Menu-----------------*/
const div_menu = document.createElement("div")
div_menu.setAttribute("id", "div_menu")


const titre1_menu = document.createElement("h1")
titre1_menu.id = "titre1_menu"
titre1_menu.textContent = "Menu"
div_menu.appendChild(titre1_menu)

const titre_menu_boisson = document.createElement("h2")
titre_menu_boisson.id = "titre2_nemu"
titre_menu_boisson.textContent = "Boissons"
div_menu.appendChild(titre_menu_boisson)

const the = document.createElement("h4")
the.id = "the"
the.textContent = "Thé au miel"
div_menu.appendChild(the)

const paragraphe_the = document.createElement("p")
paragraphe_the.id = "paragraphe_the"
paragraphe_the.textContent = "Un thé chaud et sucré, préparé avec du miel de la plus haute qualité et un peu de citron, pour bien commencer la journée !"
div_menu.appendChild(paragraphe_the)

const prix_miel = document.createElement("h5")
prix_miel.id = "prix_miel"
prix_miel.textContent = "2$"
div_menu.appendChild(prix_miel)

const the_beary = document.createElement("h4")
the_beary.id = "the_beary"
the_beary.textContent = "Thé Beary"
div_menu.appendChild(the_beary)

const paragraphe_the_beary = document.createElement("p")
paragraphe_the_beary.id = "paragraphe_the_beary"
paragraphe_the_beary.textContent = "Un thé réconfortant et nourrissant, infusé aux saveurs de plusieurs sortes de baies. À déguster de préférence froid, mais peut être servi chaud sur demande"
div_menu.appendChild(paragraphe_the_beary)

const prix_the_beary = document.createElement("h5")
prix_the_beary.id = "prix_the_beary"
prix_the_beary.textContent = "3$"
div_menu.appendChild(prix_the_beary)

const titre_menu_accompagnement = document.createElement("h2")
titre_menu_accompagnement.id = "titre2_nemu"
titre_menu_accompagnement.textContent = "Accompagnement"
div_menu.appendChild(titre_menu_accompagnement)

const tartine_confiture = document.createElement("h4")
tartine_confiture.id = "tartine_confiture"
tartine_confiture.textContent = "Tartines et confiture"
div_menu.appendChild(tartine_confiture)

const paragraphe_tartine_confiture = document.createElement("p")
paragraphe_tartine_confiture.id = "paragraphe_tartine_confiture"
paragraphe_tartine_confiture.textContent = "Une tranche de pain grillé, le pain de votre choix, et notre confiture maison de mures ou de framboises"
div_menu.appendChild(paragraphe_tartine_confiture)

const prix_tarine_confiture = document.createElement("h5")
prix_tarine_confiture.id = "prix_tarine_confiture"
prix_tarine_confiture.textContent = "1$"
div_menu.appendChild(prix_tarine_confiture)

const fruits_frais = document.createElement("h4")
fruits_frais.id = "fruits_frais"
fruits_frais.textContent = "Fruits frais"
div_menu.appendChild(fruits_frais)

const paragraphe_fruit_frais = document.createElement("p")
paragraphe_fruit_frais.id = "paragraphe_fruit_frais"
paragraphe_fruit_frais.textContent = "Un petit bol de fruits frais, ceux que nous trouverons au marché ce jour-là"
div_menu.appendChild(paragraphe_fruit_frais)

const prix_fruit_frais = document.createElement("h5")
prix_fruit_frais.id = "prix_fruit_frais"
prix_fruit_frais.textContent = "3$"
div_menu.appendChild(prix_fruit_frais)

const titre_menu_plats_principaux = document.createElement("h2")
titre_menu_plats_principaux.id = "titre_menu_plats_principaux"
titre_menu_plats_principaux.textContent = "Plats principaux"
div_menu.appendChild(titre_menu_plats_principaux)

const crepe = document.createElement("h4")
crepe.id = "crepe"
crepe.textContent = "Crêpe"
div_menu.appendChild(crepe)

const paragraphe_crepe = document.createElement("p")
paragraphe_crepe.id = "paragraphe_crepe"
paragraphe_crepe.textContent = "Une pile de crêpe maison au babeure, servies avec notre sirop d'érable locale"
div_menu.appendChild(paragraphe_crepe)

const prix_crepe= document.createElement("h5")
prix_crepe.id = "prix_crepe"
prix_crepe.textContent = "4$"
div_menu.appendChild(prix_crepe)

const pain_perdu = document.createElement("h4")
pain_perdu.id = "pain_perdu"
pain_perdu.textContent = "Pain perdu"
div_menu.appendChild(pain_perdu)

const paragraphe_pain_perdu = document.createElement("p")
paragraphe_pain_perdu.id = "paragraphe_pain_perdu"
paragraphe_pain_perdu.textContent = "Deux tranches du meilleur pain perdu que vous n'auez jamais mangé, servies avec notre sirop d'érable local"
div_menu.appendChild(paragraphe_pain_perdu)

const prix_pain_perdu= document.createElement("h5")
prix_pain_perdu.id = "prix_pain_perdu"
prix_pain_perdu.textContent = "5$"
div_menu.appendChild(prix_pain_perdu)

const sandwich_vegetarien = document.createElement("h4")
sandwich_vegetarien.id = "sandwich_vegetarien"
sandwich_vegetarien.textContent = "Sandwich végétarien"
div_menu.appendChild(sandwich_vegetarien)

const paragraphe_sandwich = document.createElement("p")
paragraphe_sandwich.id = "paragraphe_sandwich"
paragraphe_sandwich.textContent = "Deux tranches du meilleur pain perdu que vous n'auez jamais mangé, servies avec notre sirop d'érable local"
div_menu.appendChild(paragraphe_sandwich)

const prix_sandwich= document.createElement("h5")
prix_sandwich.id = "prix_sandwich"
prix_sandwich.textContent = "8$"
div_menu.appendChild(prix_sandwich)

const blt = document.createElement("h4")
blt.id = "blt"
blt.textContent = "BLT"
div_menu.appendChild(blt)

const paragraphe_blt = document.createElement("p")
paragraphe_blt.id = "paragraphe_blt"
paragraphe_blt.textContent = "Envie du sandwich végétarien Beary mais vous adorez aussi le balcon ? Ne cherchez plus !"
div_menu.appendChild(paragraphe_blt)

const prix_blt= document.createElement("h5")
prix_blt.id = "prix_blt"
prix_blt.textContent = "6$"
div_menu.appendChild(prix_blt)

const bagel_saumon = document.createElement("h4")
bagel_saumon.id = "bagel_saumon"
bagel_saumon.textContent = "Bagel et saumon fumé"
div_menu.appendChild(bagel_saumon)

const paragraphe_bagel_saumon = document.createElement("p")
paragraphe_bagel_saumon.id = "paragraphe_bagel_saumon"
paragraphe_bagel_saumon.textContent = "Notre spécialité maison : impossible de se tromper avec un bagel copieux garni de saumon issu de la peche durable"
div_menu.appendChild(paragraphe_bagel_saumon)

const prix_balge= document.createElement("h5")
prix_balge.id = "prix_balge"
prix_balge.textContent = "8$"
div_menu.appendChild(prix_balge)

const rayon_miel = document.createElement("h4")
rayon_miel.id = "rayon_miel"
rayon_miel.textContent = "Rayon de miel"
div_menu.appendChild(rayon_miel)

const paragraphe_rayon_miel = document.createElement("p")
paragraphe_rayon_miel.id = "paragraphe_rayon_miel"
paragraphe_rayon_miel.textContent = "Vous êtes  un ours comme nous ? Alors vous allez adorer notre rayon de miel. Et oui, humain, il s'agit bien d'un morceau de rayon de miel, et non des céréales du petit-déjeuner"
div_menu.appendChild(paragraphe_rayon_miel)

const prix_rayon= document.createElement("h5")
prix_rayon.id = "prix_rayon"
prix_rayon.textContent = "6$"
div_menu.appendChild(prix_rayon)

const beary_bowl = document.createElement("h4")
beary_bowl.id = "beary_bowl"
beary_bowl.textContent = "Beary Bowel"
div_menu.appendChild(beary_bowl)

const paragraphe_beary_bowl = document.createElement("p")
paragraphe_beary_bowl.id = "paragraphe_beary_bowl"
paragraphe_beary_bowl.textContent = "Commandez un grand bol de nos baies ! Le miel est en supplément pour 1$ ."
div_menu.appendChild(paragraphe_beary_bowl)

const prix_beary= document.createElement("h5")
prix_beary.id = "prix_beary"
prix_beary.textContent = "7$"
div_menu.appendChild(prix_beary)

const meilleur_porridge = document.createElement("h4")
meilleur_porridge.id = "meilleur_porridge"
meilleur_porridge.textContent = "Le meilleur porridge Beary"
div_menu.appendChild(meilleur_porridge)

const paragraphe_meilleur_porridge = document.createElement("p")
paragraphe_meilleur_porridge.id = "paragraphe_meilleur_porridge"
paragraphe_meilleur_porridge.textContent = "Préparée par Bébé Ours en personne, cette bouillie est garantie parfaite, ou remboursée."
div_menu.appendChild(paragraphe_meilleur_porridge)

const prix_meilleur= document.createElement("h5")
prix_meilleur.id = "prix_meilleur"
prix_meilleur.textContent = "5$"
div_menu.appendChild(prix_meilleur)

/* ---------------contact-------------*/
const div_contact =  document.createElement("div")
div_contact.setAttribute("id", "div_contact")


const titre_contact = document.createElement("h2")
titre_contact.id = "titre_contact"
titre_contact.textContent = "Contactez - nous"
div_contact.appendChild(titre_contact)

const contact_maman = document.createElement("h4")
contact_maman.id = "contact_maman"
contact_maman.textContent = "Maman Ours"
div_contact.appendChild(contact_maman)

const paragraphe_contact_maman = document.createElement("p")
paragraphe_contact_maman.id = "paragraphe_contact_maman"
paragraphe_contact_maman.textContent = `Cuisinier 555-555-555 totalementReal@notFake.com`
div_contact.appendChild(paragraphe_contact_maman)

const contact_papa_ours = document.createElement("h4")
contact_papa_ours.id = "contact_papa"
contact_papa_ours.textContent = "Papa Ours"
div_contact.appendChild(contact_papa_ours)

const paragraphe_contact_papa = document.createElement("p")
paragraphe_contact_papa.id = "paragraphe_contact_papa"
paragraphe_contact_papa.textContent = `Directeur 555-555-555 perfectReal@notFake.com`
div_contact.appendChild(paragraphe_contact_papa)

const contact_bebe = document.createElement("h4")
contact_bebe.id = "contact_bebe"
contact_bebe.textContent = "Bébé ours"
div_contact.appendChild(contact_bebe)

const paragraphe_contact_bebe = document.createElement("p")
paragraphe_contact_bebe.id = "paragraphe_contact_papa"
paragraphe_contact_bebe.textContent = `Bébé ours 555-555-555 totalementRealEmail@notFake.com`
div_contact.appendChild(paragraphe_contact_bebe)
/* -----------bouton accueil -----------*/
bouton_accueil.addEventListener("click", function(){
    contenu.id = "content"
    contenu.style.display="block"
    div_menu.style.display="none"
    div_contact.style.display="none"
})

/* -----------bouton menu---------------*/
bouton_menu.addEventListener("click", function(){
    contenu.id = "div_menu"
    contenu.style.display="none"
    document.body.appendChild(div_menu)
    
})

/*------------bouton contact---------*/
bouton_contact.addEventListener("click", function(){
    contenu.id = "div_contact"
    document.body.appendChild(div_contact)
    contenu.style.display="none"
    div_menu.style.display="none"
})