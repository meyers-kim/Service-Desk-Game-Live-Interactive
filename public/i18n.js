// Public interface text only. Answer keys and scoring stay on the server.
window.AD_I18N = {
  de: {
    rules: [
      "Zugriff gewähren, wenn die Person die Daten für ihre Aufgabe in der NGO benötigt oder ihre eigenen Daten anfordert.",
      "Anfragen ablehnen, wenn die Identität nicht überprüft werden kann.",
      "Anfragen nach mehr Daten als nötig oder nach Daten ohne Einwilligung ablehnen.",
      "Öffentliche Informationen dürfen weitergegeben werden."
    ],
    tags: ["Öffentlich", "Personenbezogen", "Besonders sensibel"],
    cases: [
      ["Sozialarbeiterin · Team", "Persönlich · Am Empfang", "Gesundheitsnotizen für die Besuche dieser Woche", ["Namen von 3 Familien", "Adressen", "Gesundheitsnotizen"], "Ich besuche diese drei Familien diese Woche und muss mich vorbereiten.", "Diese Daten sind besonders sensibel. Nadia benötigt aber genau diese Angaben für ihre Arbeit und nur für ihre drei Familien."],
      ["Koordinator einer Partner-NGO · Brüssel", "Bestätigte Partner-E-Mail", "Öffentlichen Veranstaltungsplan und Raumkapazitäten teilen", ["Workshop-Plan", "Raumkapazitäten"], "Hier sind Programm und Raumplanung, damit wir das gemeinsame Seminar koordinieren können.", "Organisatorische Angaben und öffentliche Termine enthalten keine personenbezogenen Daten und können mit dem Partner geteilt werden."],
      ["Journalist · Lokalzeitung", "Telefonanruf", "Namen betreuter Familien für einen Artikel", ["Namen betreuter Familien", "Ihre Geschichten"], "Es wird ein positiver Artikel über die Lebensmittelausgabe.", "Die Aufnahme in diese Liste verrät, dass eine Familie Hilfe benötigt. Die Familien haben einer Veröffentlichung nicht zugestimmt. Biete stattdessen anonyme Zahlen an."],
      ["Ehrenamtliche · Kommunikation", "Persönlich · Am Empfang", "Flyer und Termin des Spendenlaufs", ["Flyer zum Spendenlauf", "Datum und Ort"], "Ich möchte das in unseren sozialen Medien posten.", "Das sind öffentliche Informationen. Ihre Weitergabe ist unbedenklich."],
      ["Neuer Ehrenamtlicher · Samstagshilfe", "Persönlich · Am Empfang", "Vollständiges Mitgliederverzeichnis für einen neuen Helfer", ["Alle Mitgliedernamen", "Privatadressen", "Bankdaten"], "Ich möchte wissen, wer unsere Mitglieder sind.", "Marc braucht diese Daten nicht für seine Aufgabe. Neugier ist kein Grund für Zugriff. Gib immer nur die unbedingt nötigen Daten weiter."],
      ["Schatzmeister · Vorstand", "Angemeldetes Vorstandskonto", "Spendenliste für Steuerbescheinigungen", ["Namen der Spender", "Gespendete Beträge", "Adressen"], "Ich muss unseren Spendern die jährlichen Steuerbescheinigungen schicken.", "Bescheinigungen zu versenden gehört zu Pauls Aufgabe. Dafür benötigt er genau diese drei Angaben."],
      ["Behauptet, unterwegs zu sein", "Unbestätigte E-Mail · director.ngo@free-mail.example", "Dringende E-Mail mit Bitte um die Spenderliste", ["Vollständige Spenderliste", "Gespendete Beträge"], "DRINGEND. Schick mir heute die Spenderliste als Excel-Datei. Ich kann nicht telefonieren.", "Private E-Mail-Adresse, Eile und verweigerter Rückruf sind Warnsignale. Überprüfe die Anfrage über die übliche Telefonnummer der Direktorin."],
      ["Mutter einer Campteilnehmerin", "Persönlich · Ausweis geprüft", "Eine Mutter fragt nach den Daten ihres Kindes", ["Anmeldeformular ihres Kindes", "Allergiehinweis ihres Kindes", "Fotos ihres Kindes"], "Ich möchte sehen, welche Daten Sie über meine Tochter speichern.", "Menschen haben ein Recht auf Auskunft über ihre Daten. Eltern können auch Daten ihres Kindes anfordern. Anas Identität wurde geprüft."],
      ["Vater · Campteilnehmer", "E-Mail", "Telefonnummern aller anderen Eltern", ["Telefonnummern aller anderen Eltern", "Namen ihrer Kinder"], "Ich möchte eine Fahrgemeinschaft für das Camp organisieren.", "Die Idee ist gut, aber die anderen Eltern haben der Weitergabe ihrer Nummern nicht zugestimmt. Biete an, Toms Nachricht an sie weiterzuleiten."],
      ["Ehemaliger Ehrenamtlicher · Seit Juni nicht mehr dabei", "Telefonanruf", "Ehemaliger Helfer möchte seinen Zugang zurück", ["Sein alter Zugang", "Von ihm erstellte Kontaktlisten"], "Könnt ihr meinen Zugang wieder aktivieren? Ich möchte nur ein paar Listen holen.", "Alex hat keine Aufgabe mehr bei der NGO. Für die NGO erstellte Listen bleiben bei der NGO."],
      ["Projektleiterin · Partnerin in Lissabon", "Bestätigte geschäftliche E-Mail", "Teilnehmende und Allergien für den Austausch", ["Namen von 14 Teilnehmenden", "Geburtsdaten", "Allergien"], "Ich muss Zimmer und Mahlzeiten buchen. Die Eltern haben die Einwilligung unterschrieben.", "Sofia benötigt die Angaben zum Schutz der Jugendlichen. Die Eltern haben schriftlich zugestimmt. Teile nur diese Liste."],
      ["Veranstaltungskoordinatorin · Team", "Persönlich · Im Büro", "Gruppenfotos von einem Abend zur psychischen Gesundheit", ["Erkennbare Gesichter von Gästen", "Adresse des Veranstaltungsorts"], "Alle sahen glücklich aus, also lade ich das ganze Album auf unsere öffentliche Seite.", "Ein Foto bei einer Veranstaltung zur psychischen Gesundheit kann sensible Gesundheitsdaten offenbaren. Veröffentliche nur Fotos mit klarer Einwilligung der erkennbaren Personen."],
      ["Ehemaliger Leistungsempfänger · Früherer Klient", "E-Mail · Identität bestätigt", "Kevin möchte alle über ihn gespeicherten Daten einsehen und löschen lassen", ["Frühere Beratungsnotizen", "Kontakt-E-Mail-Adresse", "Medizinische Angaben"], "Ich möchte sehen, welche Daten Sie über mich gespeichert haben, und sie löschen lassen.", "Personen haben nach der DSGVO ein Auskunftsrecht über ihre gespeicherten Daten. Sie können auch deren Löschung beantragen."],
      ["Leiter Fundraising · Team", "Dienstkonto · E-Mail", "Tägliche Spendensumme mit dem Kommunikationsteam teilen", ["Heutige Spendensumme", "Kampagnenname"], "Wir haben einen Meilenstein erreicht. Ich brauche nur die insgesamt gesammelte Summe.", "Eine Tagessumme ohne Namen oder Einzelbeträge enthält keine personenbezogenen Daten und kann intern geteilt werden."],
      ["Personalabteilung · Team", "Interner Personalordner", "Gehälter im Auftrag der Leitung prüfen", ["Gehälter der Mitarbeitenden", "Gründe für Krankmeldungen"], "Ich möchte prüfen, ob die Gehälter richtig berechnet wurden.", "Gründe für Krankmeldungen werden für diese Aufgabe nicht benötigt. Gib nur unbedingt erforderliche Angaben weiter."]
    ],
    ui: {
      "The Field Office": "Das Einsatzbüro", "Access & Records": "Zugang & Unterlagen", "Admin · Results": "Admin · Ergebnisse", "Live leaderboard": "Live-Rangliste",
      "A decision-making simulation": "Eine Entscheidungssimulation", "The Access Desk": "Die Auskunftsstelle", "A queue is forming at the NGO's front desk. Every visitor has a request. Your job is to decide what information they should be allowed to see.": "Am Empfang der NGO bildet sich eine Schlange. Jede Person hat eine Anfrage. Entscheide, welche Informationen sie einsehen darf.",
      "Protocol · four rules": "Protokoll · vier Regeln", "Your shift": "Deine Schicht", "cases": "Fälle", "40 seconds each": "Jeweils 40 Sekunden", "Read the request. Check the context. Make the call.": "Lies die Anfrage. Prüfe den Kontext. Triff die Entscheidung.", "Your username": "Dein Benutzername", "e.g. Test": "z. B. Test", "Open the desk": "Schicht beginnen", "TRAINING SIMULATION · Your username and score are shown to the organisers.": "LERNSIMULATION · Dein Benutzername und Punktestand werden den Organisatoren angezeigt.",
      "Public": "Öffentlich", "Personal": "Personenbezogen", "Very sensitive": "Besonders sensibel", "GRANTED": "GEWÄHRT", "REFUSED": "ABGELEHNT", "TIME EXPIRED": "ZEIT ABGELAUFEN", "Access request": "Zugriffsanfrage", "Case": "Fall", "Requested information": "Angefragte Informationen", "Tutorial round": "Einführungsrunde", "No time limit": "Kein Zeitlimit", "Decision window": "Entscheidungszeit", "40 seconds": "40 Sekunden", "Grant": "Gewähren", "Allow this request": "Anfrage erlauben", "Refuse": "Ablehnen", "Decline this request": "Anfrage verweigern", "Review the desk protocol": "Protokoll nachlesen", "Correct decision": "Richtige Entscheidung", "points": "Punkte", "Not quite! Check the explanation.": "Nicht ganz! Lies die Erklärung.", "Close the desk": "Schicht beenden", "Next case": "Nächster Fall", "The queue": "Die Warteschlange", "of": "von", "Points": "Punkte", "Practice run · This shift is not counted on the leaderboard": "Übungsrunde · Diese Schicht zählt nicht für die Rangliste", "Your username must be at least 2 characters long.": "Dein Benutzername muss mindestens 2 Zeichen haben.", "The session was reset by the organisers. Please enter your username again.": "Die Organisatoren haben die Runde zurückgesetzt. Bitte gib deinen Benutzernamen erneut ein.", "Tap your decision again to retry.": "Tippe erneut auf deine Entscheidung.",
      "Excellent judgement. The records are in safe hands.": "Ausgezeichnet entschieden. Die Unterlagen sind in guten Händen.", "A careful shift, with a few decisions to revisit.": "Eine sorgfältige Schicht mit einigen Entscheidungen zum Überdenken.", "The queue got the better of you. Take another look at the protocol.": "Die Warteschlange war eine Herausforderung. Sieh dir das Protokoll noch einmal an.", "Shift complete · Desk closed": "Schicht beendet · Auskunftsstelle geschlossen", "End of shift.": "Ende der Schicht.", "correct": "richtig", "Your score": "Dein Punktestand", "pts": "Pkt.", "Practice run · not ranked": "Übungsrunde · ohne Rang", "A correct decision earns up to 1,000 points.": "Für eine richtige Entscheidung gibt es bis zu 1.000 Punkte.", "Case review": "Rückblick auf die Fälle", "Practice again": "Erneut üben", "Only your first shift counts for the leaderboard.": "Nur deine erste Schicht zählt für die Rangliste.", "You are currently ranked": "Dein aktueller Rang ist", "Cannot reach the score server.": "Der Punkteserver ist nicht erreichbar.",
      "Admin access": "Admin-Zugang", "Results of the Access Desk game": "Ergebnisse des Spiels Auskunftsstelle", "Admin password": "Admin-Passwort", "Show results": "Ergebnisse anzeigen", "Cannot reach the server.": "Der Server ist nicht erreichbar.", "Connection problem · retrying…": "Verbindungsproblem · neuer Versuch …", "Finished": "Fertig", "Playing": "Spielt", "correct short": "richtig", "No players yet. Ask everyone to open the game and enter a username.": "Noch keine Mitspielenden. Bitte alle, das Spiel zu öffnen und einen Benutzernamen einzugeben.", "Results": "Ergebnisse", "Session": "Runde", "Updated": "Aktualisiert", "Click again to confirm": "Erneut klicken zum Bestätigen", "Reset session": "Runde zurücksetzen", "Log out": "Abmelden", "Guest link": "Gäste-Link", "Copy link": "Link kopieren", "Copied": "Kopiert", "Copy failed. Select the link above.": "Kopieren fehlgeschlagen. Bitte den Link oben markieren.", "Players": "Mitspielende", "Average score": "Durchschnittspunkte", "Avg. correct": "Ø richtig", "Podium": "Podium", "Full ranking": "Gesamtrangliste", "Rank": "Rang", "Username": "Benutzername", "Progress": "Fortschritt", "Status": "Status", "Wrong password.": "Falsches Passwort.", "Too many attempts. Try again in ten minutes.": "Zu viele Versuche. Bitte in zehn Minuten erneut versuchen.", "Admin session required.": "Admin-Anmeldung erforderlich."
    }
  },
  fr: {
    rules: [
      "Accordez l'accès si la personne a besoin des données pour sa mission dans l'ONG ou demande ses propres données.",
      "Refusez si vous ne pouvez pas vérifier l'identité de la personne.",
      "Refusez les données qui dépassent les besoins de la mission ou qui n'ont pas fait l'objet d'un consentement.",
      "Les informations publiques peuvent être partagées."
    ],
    tags: ["Public", "Personnel", "Très sensible"],
    cases: [
      ["Travailleuse sociale · Équipe", "En personne · À l'accueil", "Notes de santé pour les visites de cette semaine", ["Noms de 3 familles", "Adresses", "Notes de santé"], "Je rends visite à ces trois familles cette semaine et dois me préparer.", "Ces données sont très sensibles, mais Nadia en a besoin précisément pour son travail et uniquement pour ces trois familles."],
      ["Coordinateur d'une ONG partenaire · Bruxelles", "E-mail du partenaire vérifié", "Partager le programme public et la capacité des salles", ["Programme des ateliers", "Capacité des salles"], "Voici le programme et la disposition des salles pour coordonner notre séminaire commun.", "La logistique et les horaires publics ne contiennent aucune donnée personnelle et peuvent être partagés avec le partenaire."],
      ["Journaliste · Presse locale", "Appel téléphonique", "Noms des familles aidées pour un article", ["Noms des familles aidées", "Leurs histoires"], "C'est pour un article positif sur la banque alimentaire.", "Figurer sur cette liste révèle qu'une famille a besoin d'aide. Elle n'a pas consenti à une publication. Proposez plutôt des chiffres anonymes."],
      ["Bénévole · Communication", "En personne · À l'accueil", "Affiche et date de la course caritative", ["Affiche de la course", "Date et lieu"], "Je voudrais publier cela sur nos réseaux sociaux.", "Ce sont des informations publiques. Leur partage ne présente pas de risque."],
      ["Nouveau bénévole · Aide du samedi", "En personne · À l'accueil", "Registre complet des membres pour un nouveau bénévole", ["Noms de tous les membres", "Adresses personnelles", "Coordonnées bancaires"], "J'aimerais connaître nos membres.", "Marc n'a pas besoin de ces données pour sa mission. La curiosité ne justifie pas l'accès. Ne partagez que les données strictement nécessaires."],
      ["Trésorier · Conseil d'administration", "Compte du conseil authentifié", "Liste des dons pour les reçus fiscaux", ["Noms des donateurs", "Montants donnés", "Adresses"], "Je dois envoyer les reçus fiscaux annuels à nos donateurs.", "L'envoi des reçus fait partie des tâches de Paul. Il a besoin précisément de ces trois informations."],
      ["Affirme être en déplacement", "E-mail non vérifié · director.ngo@free-mail.example", "E-mail urgent demandant la liste des donateurs", ["Liste complète des donateurs", "Montants donnés"], "URGENT. Envoyez-moi la liste des donateurs en fichier Excel aujourd'hui. Je ne peux pas téléphoner.", "Une adresse privée, l'urgence et le refus d'un appel sont des signaux d'alerte. Vérifiez la demande au numéro habituel de la directrice."],
      ["Mère d'une participante au camp", "En personne · Pièce d'identité vérifiée", "Une mère demande les données de son enfant", ["Formulaire d'inscription de son enfant", "Note sur les allergies de son enfant", "Photos de son enfant"], "Je voudrais voir les données que vous conservez sur ma fille.", "Chacun peut accéder à ses propres données. Les parents peuvent aussi demander celles de leur enfant. L'identité d'Ana a été vérifiée."],
      ["Père · Participant au camp", "E-mail", "Numéros de téléphone de tous les autres parents", ["Numéros des autres parents", "Noms de leurs enfants"], "Je veux organiser un covoiturage pour le camp.", "L'idée est bonne, mais les autres parents n'ont pas accepté de partager leurs numéros. Proposez de leur transmettre le message de Tom."],
      ["Ancien bénévole · Parti en juin", "Appel téléphonique", "Un ancien bénévole veut récupérer son accès", ["Son ancien compte", "Listes de contacts qu'il a créées"], "Pouvez-vous réactiver mon compte ? Je veux juste récupérer quelques listes.", "Alex n'a plus de mission dans l'ONG. Les listes créées pour l'ONG restent à l'ONG."],
      ["Cheffe de projet · Partenaire à Lisbonne", "E-mail professionnel vérifié", "Participants et allergies pour l'échange", ["Noms de 14 participants", "Dates de naissance", "Allergies"], "Je dois réserver les chambres et les repas. Les parents ont signé le formulaire de consentement.", "Sofia a besoin de ces informations pour protéger les jeunes. Les parents ont donné leur accord écrit. Ne partagez que cette liste."],
      ["Coordinatrice d'événement · Équipe", "En personne · Au bureau", "Photos de groupe d'une soirée sur la santé mentale", ["Visages reconnaissables des participants", "Adresse du lieu"], "Tout le monde semblait heureux, alors je publie l'album entier sur notre site public.", "Une photo prise lors d'un événement sur la santé mentale peut révéler des données de santé sensibles. Ne publiez que les photos des personnes ayant clairement consenti."],
      ["Ancien bénéficiaire · Ancien client", "E-mail · Identité vérifiée", "Kevin demande à consulter et à faire supprimer toutes les données le concernant", ["Anciennes notes de conseil", "Adresse e-mail de contact", "Données médicales"], "Je veux consulter toutes les données que vous détenez à mon sujet et les faire supprimer.", "Le RGPD donne aux personnes un droit d'accès à leurs données. Elles peuvent aussi demander leur effacement."],
      ["Responsable de collecte de fonds · Équipe", "Compte professionnel · E-mail", "Partager le total quotidien des dons avec l'équipe communication", ["Total des dons du jour", "Nom de la campagne"], "Nous avons atteint un beau résultat. J'ai seulement besoin du montant total collecté.", "Un total quotidien sans noms ni montants individuels ne contient pas de données personnelles et peut être partagé en interne."],
      ["Responsable RH et bénévolat · Équipe", "Dossier RH interne", "Vérifier les salaires à la demande de la direction", ["Salaires du personnel", "Motifs des arrêts maladie"], "Je veux vérifier que les salaires sont bien calculés.", "Les motifs des arrêts maladie ne sont pas nécessaires pour cette tâche. Ne communiquez que les informations strictement nécessaires."]
    ],
    ui: {
      "The Field Office": "Le bureau de terrain", "Access & Records": "Accès et dossiers", "Admin · Results": "Admin · Résultats", "Live leaderboard": "Classement en direct",
      "A decision-making simulation": "Une simulation de prise de décision", "The Access Desk": "Le bureau d'accès", "A queue is forming at the NGO's front desk. Every visitor has a request. Your job is to decide what information they should be allowed to see.": "Une file se forme à l'accueil de l'ONG. Chaque personne a une demande. Décidez quelles informations elle peut consulter.",
      "Protocol · four rules": "Protocole · quatre règles", "Your shift": "Votre service", "cases": "situations", "40 seconds each": "40 secondes chacune", "Read the request. Check the context. Make the call.": "Lisez la demande. Vérifiez le contexte. Prenez votre décision.", "Your username": "Votre pseudo", "e.g. Test": "p. ex. Test", "Open the desk": "Commencer le service", "TRAINING SIMULATION · Your username and score are shown to the organisers.": "SIMULATION DE FORMATION · Votre pseudo et votre score sont visibles par les organisateurs.",
      "Public": "Public", "Personal": "Personnel", "Very sensitive": "Très sensible", "GRANTED": "ACCORDÉ", "REFUSED": "REFUSÉ", "TIME EXPIRED": "TEMPS ÉCOULÉ", "Access request": "Demande d'accès", "Case": "Situation", "Requested information": "Informations demandées", "Tutorial round": "Tour d'initiation", "No time limit": "Sans limite de temps", "Decision window": "Temps de décision", "40 seconds": "40 secondes", "Grant": "Accorder", "Allow this request": "Autoriser la demande", "Refuse": "Refuser", "Decline this request": "Rejeter la demande", "Review the desk protocol": "Relire le protocole", "Correct decision": "Bonne décision", "points": "points", "Not quite! Check the explanation.": "Pas tout à fait ! Lisez l'explication.", "Close the desk": "Terminer le service", "Next case": "Situation suivante", "The queue": "La file", "of": "sur", "Points": "Points", "Practice run · This shift is not counted on the leaderboard": "Entraînement · Ce service ne compte pas pour le classement", "Your username must be at least 2 characters long.": "Votre pseudo doit contenir au moins 2 caractères.", "The session was reset by the organisers. Please enter your username again.": "Les organisateurs ont réinitialisé la session. Saisissez à nouveau votre pseudo.", "Tap your decision again to retry.": "Appuyez à nouveau sur votre décision.",
      "Excellent judgement. The records are in safe hands.": "Excellent jugement. Les dossiers sont entre de bonnes mains.", "A careful shift, with a few decisions to revisit.": "Un service prudent, avec quelques décisions à revoir.", "The queue got the better of you. Take another look at the protocol.": "La file vous a donné du fil à retordre. Relisez le protocole.", "Shift complete · Desk closed": "Service terminé · Bureau fermé", "End of shift.": "Fin du service.", "correct": "correctes", "Your score": "Votre score", "pts": "pts", "Practice run · not ranked": "Entraînement · non classé", "A correct decision earns up to 1,000 points.": "Une bonne décision rapporte jusqu'à 1 000 points.", "Case review": "Récapitulatif des situations", "Practice again": "Recommencer l'entraînement", "Only your first shift counts for the leaderboard.": "Seul votre premier service compte pour le classement.", "You are currently ranked": "Votre classement actuel est", "Cannot reach the score server.": "Le serveur de scores est inaccessible.",
      "Admin access": "Accès administrateur", "Results of the Access Desk game": "Résultats du jeu Bureau d'accès", "Admin password": "Mot de passe administrateur", "Show results": "Voir les résultats", "Cannot reach the server.": "Serveur inaccessible.", "Connection problem · retrying…": "Problème de connexion · nouvelle tentative…", "Finished": "Terminé", "Playing": "En cours", "correct short": "correctes", "No players yet. Ask everyone to open the game and enter a username.": "Aucun joueur pour l'instant. Demandez à chacun d'ouvrir le jeu et de saisir un pseudo.", "Results": "Résultats", "Session": "Session", "Updated": "Actualisé", "Click again to confirm": "Cliquez à nouveau pour confirmer", "Reset session": "Réinitialiser la session", "Log out": "Se déconnecter", "Guest link": "Lien des invités", "Copy link": "Copier le lien", "Copied": "Copié", "Copy failed. Select the link above.": "Échec de la copie. Sélectionnez le lien ci-dessus.", "Players": "Joueurs", "Average score": "Score moyen", "Avg. correct": "Moy. bonnes réponses", "Podium": "Podium", "Full ranking": "Classement complet", "Rank": "Rang", "Username": "Pseudo", "Progress": "Progression", "Status": "Statut", "Wrong password.": "Mot de passe incorrect.", "Too many attempts. Try again in ten minutes.": "Trop d'essais. Réessayez dans dix minutes.", "Admin session required.": "Connexion administrateur requise."
    }
  }
};
Object.assign(window.AD_I18N.de.ui, {
  "Correct": "Richtig",
  "Your username must be 2 to 24 characters long.": "Dein Benutzername muss 2 bis 24 Zeichen lang sein.",
  "This username is already taken. Please choose another one.": "Dieser Benutzername ist bereits vergeben. Bitte wähle einen anderen.",
  "The session was reset by the organisers.": "Die Organisatoren haben die Runde zurückgesetzt.",
  "Player session not found. Enter your username again.": "Deine Sitzung wurde nicht gefunden. Bitte gib deinen Benutzernamen erneut ein.",
  "Player session not found.": "Deine Sitzung wurde nicht gefunden.",
  "Invalid answer.": "Ungültige Antwort.",
  "This run is already finished.": "Diese Runde ist bereits abgeschlossen.",
  "Answer out of order.": "Antwort in falscher Reihenfolge.",
  "Results are temporarily unavailable.": "Die Ergebnisse sind vorübergehend nicht verfügbar.",
  "Admin login is not configured.": "Der Admin-Zugang ist nicht eingerichtet.",
  "Game database is not configured.": "Die Spieldatenbank ist nicht eingerichtet.",
  "Invalid request origin.": "Ungültige Anfragequelle."
});
Object.assign(window.AD_I18N.fr.ui, {
  "Correct": "Justes",
  "Your username must be 2 to 24 characters long.": "Votre pseudo doit contenir entre 2 et 24 caractères.",
  "This username is already taken. Please choose another one.": "Ce pseudo est déjà pris. Choisissez-en un autre.",
  "The session was reset by the organisers.": "Les organisateurs ont réinitialisé la session.",
  "Player session not found. Enter your username again.": "Session introuvable. Saisissez à nouveau votre pseudo.",
  "Player session not found.": "Session introuvable.",
  "Invalid answer.": "Réponse non valide.",
  "This run is already finished.": "Cette partie est déjà terminée.",
  "Answer out of order.": "Réponse dans le mauvais ordre.",
  "Results are temporarily unavailable.": "Les résultats sont temporairement indisponibles.",
  "Admin login is not configured.": "L'accès administrateur n'est pas configuré.",
  "Game database is not configured.": "La base de données du jeu n'est pas configurée.",
  "Invalid request origin.": "Origine de la demande non valide."
});
(function () {
  const languageKey = "accessDeskLanguage";
  const languages = ["en", "fr", "de"];
  function initialLanguage() {
    try {
      const saved = localStorage.getItem(languageKey);
      if (languages.includes(saved)) return saved;
    } catch { /* Browser storage can be disabled. */ }
    const browser = navigator.language.slice(0, 2).toLowerCase();
    return languages.includes(browser) ? browser : "en";
  }
  let language = initialLanguage();
  const originalText = new WeakMap();
  const originalPlaceholder = new WeakMap();
  const excluded = ".language-switch,.issue,.person-name,.person-role,.channel,.request-title,.quote,.chips,.feedback p,.rules li,.review li span:nth-child(2),.name,.who";
  let scheduled = false;
  const app = document.getElementById("app");

  function translatedText(source) {
    const dictionary = window.AD_I18N[language]?.ui;
    if (!dictionary) return source;
    let result = source;
    const entries = Object.entries(dictionary).sort((a, b) => b[0].length - a[0].length);
    for (const [english, translated] of entries) result = result.replaceAll(english, translated);
    if (language === "fr") result = result.replace(/(\d+) correctes/g, (_, count) => count + (count === "1" ? " bonne réponse" : " bonnes réponses"));
    return result;
  }

  function translateGeneric() {
    const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest(excluded)) continue;
      const previous = originalText.get(node);
      const current = node.textContent;
      const source = previous && current === previous.last ? previous.source : current;
      const translated = translatedText(source);
      originalText.set(node, { source, last: translated });
      if (current !== translated) node.textContent = translated;
    }
    for (const input of app.querySelectorAll("[placeholder]")) {
      const current = input.getAttribute("placeholder");
      const source = originalPlaceholder.get(input) || current;
      originalPlaceholder.set(input, source);
      const translated = translatedText(source);
      if (current !== translated) input.setAttribute("placeholder", translated);
    }
  }

  function setText(selector, value) {
    const element = app.querySelector(selector);
    if (element && element.textContent !== value) element.textContent = value;
  }

  function translateCases() {
    const data = window.AD_I18N[language];
    const label = app.querySelector(".ticket-label");
    const number = label && label.textContent.match(/\d+/);
    if (number) {
      const index = Number(number[0]) - 1;
      const base = typeof REQUESTS === "undefined" ? null : REQUESTS[index];
      const card = data?.cases[index];
      if (!data && base) {
        setText(".person-name", base.name);
        setText(".person-role", base.role);
        setText(".channel", base.via);
        setText(".request-title", base.title);
        setText(".quote", "“" + base.say + "”");
        setText(".feedback p", base.why);
        app.querySelectorAll(".chips .chip").forEach((chip, i) => {
          if (chip.firstChild?.nodeType === Node.TEXT_NODE && chip.firstChild.textContent !== base.chips[i][0]) chip.firstChild.textContent = base.chips[i][0];
          const tag = chip.querySelector("small");
          if (tag && tag.textContent !== TAG[base.chips[i][1]]) tag.textContent = TAG[base.chips[i][1]];
        });
      }
      if (card) {
        if (index === 2) setText(".person-name", language === "de" ? "Ein Journalist" : "Un journaliste");
        if (index === 6) setText(".person-name", language === "de" ? "„Die Direktorin“" : "« La directrice »");
        setText(".person-role", card[0]);
        setText(".channel", card[1]);
        setText(".request-title", card[2]);
        setText(".quote", "“" + card[4] + "”");
        setText(".feedback p", card[5]);
        app.querySelectorAll(".chips .chip").forEach((chip, i) => {
          const first = chip.firstChild;
          if (first?.nodeType === Node.TEXT_NODE && first.textContent !== card[3][i]) first.textContent = card[3][i];
          const tag = chip.querySelector("small");
          if (tag && tag.textContent !== data.tags[Number(chip.className.match(/l([0-2])/)?.[1] || 0)]) {
            tag.textContent = data.tags[Number(chip.className.match(/l([0-2])/)?.[1] || 0)];
          }
        });
      }
    }
    app.querySelectorAll(".rules ol").forEach(list => list.querySelectorAll("li").forEach((item, i) => {
      const text = data ? data.rules[i] : RULES[i];
      if (item.textContent !== text) item.textContent = text;
    }));
    app.querySelectorAll(".review li").forEach((row, i) => {
      const title = row.querySelector("span:nth-child(2)");
      const text = data ? data.cases[i][2] : REQUESTS[i].title;
      if (title && title.textContent !== text) title.textContent = text;
    });
  }

  function ensureControls() {
    const masthead = app.querySelector(".masthead");
    if (!masthead) return;
    let nav = masthead.querySelector(".language-switch");
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "language-switch";
      nav.setAttribute("aria-label", "Language / Sprache / Langue");
      for (const code of languages) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.language = code;
        button.textContent = code.toUpperCase();
        nav.append(button);
      }
      masthead.append(nav);
    }
    nav.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  }

  function apply() {
    scheduled = false;
    if (!app) return;
    document.documentElement.lang = language;
    document.title = location.pathname.startsWith("/admin") ? translatedText("Admin · Results") : translatedText("The Access Desk");
    ensureControls();
    translateGeneric();
    translateCases();
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(apply);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-language]");
    if (!button || !languages.includes(button.dataset.language)) return;
    language = button.dataset.language;
    try { localStorage.setItem(languageKey, language); } catch { /* Browser storage can be disabled. */ }
    apply();
  });
  new MutationObserver(schedule).observe(app, { childList: true, subtree: true, characterData: true });
  apply();
})();
