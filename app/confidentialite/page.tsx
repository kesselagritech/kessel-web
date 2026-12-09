"use client";
// app/confidentialite/page.tsx — Politique de confidentialité v2.6 — [legal-v2] [nokash-v1] [superviseurs-v1] [email-verifie-v1]

import Link from "next/link";
import { LegalShell, Section, H3, P, A, List, Table, Box, EditorBox, EDITOR } from "@/components/legal/LegalShell";

const MAIL = <A href={`mailto:${EDITOR.email}`}>{EDITOR.email}</A>;

export default function ConfidentialitePage() {
  return (
    <LegalShell
      title="Politique de"
      accent="confidentialité."
      meta={
        <>
          Version 2.6 · Mise à jour le 8 décembre 2026 ·{" "}
          <Link href="/confidentialite/en" className="underline hover:text-amber-400">English version</Link>
        </>
      }
      footerNote="Dernière mise à jour : 8 décembre 2026 · Version 2.6"
    >
      <div className="reveal">
        <P last>
          Cette politique explique quelles données personnelles Kessel Agritech (« <strong>Kessel</strong> », « nous ») collecte,
          pourquoi, avec qui elles sont partagées, combien de temps elles sont gardées et quels sont vos droits. Elle couvre
          l&apos;ensemble de nos services : le site <strong>kesselagritech.com</strong> (dont la bibliothèque, le comparateur
          de projets et l&apos;espace collaborateur) et l&apos;application mobile <strong>Kessel</strong> (iOS et Android).
          <strong> Nous ne vendons aucune donnée personnelle.</strong>
        </P>
      </div>

      <Section title="1. Responsable du traitement">
        <EditorBox />
        <P last>
          Compte tenu de la taille de notre structure, le responsable du traitement assure lui-même le rôle de délégué à la
          protection des données. Une seule adresse pour toute question : {MAIL}.
        </P>
      </Section>

      <Section title="2. Cadre légal">
        <P last>
          Nos traitements sont soumis à la <strong>loi camerounaise n° 2024/017 du 23 décembre 2024 relative à la protection des
          données à caractère personnel</strong>. Le site s&apos;adressant à des utilisateurs de toute l&apos;Afrique, nous
          appliquons les mêmes règles à tous, sans préjudice des droits supplémentaires que vous accorde la loi de votre pays de
          résidence.
        </P>
      </Section>

      <Section title="3. Données collectées">
        <H3>3.1 Application mobile Kessel</H3>
        <Table
          head={["Catégorie", "Données"]}
          rows={[
            ["Identité", "Numéro de téléphone, nom, photo de profil (facultative), rôle (promoteur, technicien, superviseur), langue, zone agro-écologique, région, pays de résidence"],
            ["Adresse e-mail (promoteurs)", "Saisie à l'inscription, ou demandée aux comptes existants, puis confirmée par un code à 6 chiffres envoyé à cette adresse"],
            ["Connexion", "Mot de passe (promoteurs) ou code PIN (techniciens et superviseurs), conservés uniquement sous forme hachée et salée. Les comptes créés avant la vérification par e-mail conservent une question secrète (réponse hachée et salée) jusqu'à l'enregistrement d'une adresse vérifiée ; elle est alors effacée"],
            ["Données agricoles", "Projets, tâches, dépenses, revenus, récoltes, investissements et équipements, rapports de terrain"],
            ["Photos et localisation", "Photos prises dans l'application et coordonnées GPS au moment de la prise"],
            ["Échanges", "Messages de projet, échanges avec les superviseurs Kessel, cahiers des charges émis, validés ou refusés"],
            ["Suggestions", "Messages que vous nous envoyez depuis l'application, avec votre nom et votre numéro"],
            ["Technique", "Jeton de notification, identifiants de session, modèle d'appareil ; à chaque connexion, adresse IP et type d'appareil"],
            ["Pannes", "Rapports de plantage pseudonymisés (sans nom ni numéro de téléphone)"],
          ]}
        />

        <H3>3.2 Site web et bibliothèque</H3>
        <Table
          head={["Catégorie", "Données"]}
          rows={[
            ["Compte du site", "Adresse e-mail, mot de passe (conservé sous forme hachée), pays et numéro de téléphone, demandés à l'inscription. Ce compte est distinct de celui de l'application."],
            ["Anciens achats (avant le 25 novembre 2026)", "Document acheté, montant, date, statut du paiement, prestataire et référence de transaction (NOKASH), opérateur ou type de carte utilisé, historique des consultations du document acheté. Votre adresse e-mail avait été transmise à NOKASH pour le paiement. Plus aucun paiement n'est collecté depuis cette date."],
            ["Mesure d'audience", "Pages consultées (adresse de la page, sans paramètres), identifiant aléatoire enregistré dans votre navigateur, adresse IP, pays et ville déduits de l'adresse IP, type d'appareil, site d'origine. Si vous êtes connecté, ces visites sont rattachées à votre compte."],
            ["Lecture des fiches", "Nombre de consultations de chaque fiche, compté par session de navigation"],
            ["Formulaire de contact", "Nom, e-mail, téléphone (facultatif), sujet et message"],
          ]}
        />

        <H3>3.3 Espace collaborateur</H3>
        <P>
          Un promoteur peut transmettre un code d&apos;exploitation à une personne de son choix. Celle-ci, connectée avec un
          compte du site, consulte alors en lecture seule les projets de cette exploitation : tâches, dépenses, revenus,
          récoltes, rapports et photos. Nous enregistrons quel compte a accès à quelle exploitation et la date du dernier accès.
        </P>
        <P last>
          Le promoteur décide seul à qui il communique son code et reste responsable de ce choix. Pour retirer un accès,
          écrivez-nous à {MAIL}.
        </P>

        <H3>3.4 Candidats et Superviseurs</H3>
        <Table
          head={["Catégorie", "Données"]}
          rows={[
            ["Candidature", "Identité, coordonnées, ville, zones et spécialités, diplômes, expérience, références, pièces jointes, réponses au test ou à l'étude de cas, notes, échanges et décisions"],
            ["Superviseur admis", "Pièce d'identité, compte de paiement au même nom, extrait de casier judiciaire lorsqu'il est exigé (missions où le Superviseur manie de l'argent d'un promoteur), acceptation du contrat-cadre, profil affiché, avis, historique d'activité, relevés et reçus des redevances"],
            ["Superviseurs juniors", "Inscription à un annuaire interne, non publié ; seules les coordonnées utiles à une mission sont communiquées au Superviseur senior concerné"],
            ["Liste interne", "Nom, date et motif du retrait des personnes retirées du catalogue ou de l'annuaire pour un motif grave prévu au contrat-cadre. Cette liste n'est pas publiée"],
          ]}
        />

        <H3>3.5 Ce que nous ne collectons pas</H3>
        <List
          variant="cross"
          items={[
            "Le carnet de contacts de votre téléphone.",
            "Les photos ou fichiers de votre téléphone autres que ceux pris dans l'application.",
            "Vos données biométriques.",
            "Vos numéros de carte bancaire ou votre code Mobile Money.",
            "Votre navigation sur d'autres sites.",
          ]}
        />
      </Section>

      <Section title="4. Pourquoi nous utilisons vos données">
        <Table
          head={["Finalité", "Fondement"]}
          rows={[
            ["Créer et gérer votre compte, faire fonctionner l'application", "Exécution du contrat (CGU)"],
            ["Vérifier votre adresse e-mail et vous permettre de récupérer votre mot de passe", "Exécution du contrat (CGU)"],
            ["Donner accès aux documents de la bibliothèque, vous identifier et vous contacter au sujet de votre compte", "Exécution du contrat (CGU)"],
            ["Maintenir l'accès aux documents achetés avant le 25 novembre 2026", "Exécution du contrat (CGV)"],
            ["Géolocaliser les photos, accéder à la caméra, envoyer des notifications", "Votre consentement, retirable à tout moment dans les réglages du téléphone"],
            ["Partager une exploitation avec un collaborateur", "Choix du promoteur (exécution du contrat)"],
            ["Mesurer l'audience du site et améliorer nos contenus", "Intérêt légitime ; vous pouvez vous y opposer (section 12)"],
            ["Sécurité, prévention de la fraude (dont la preuve des achats en cas de paiement contesté), diagnostic des pannes", "Intérêt légitime"],
            ["Conserver les pièces des achats", "Obligation légale (comptabilité)"],
            ["Répondre à vos messages", "Votre demande"],
            ["Sélectionner les Superviseurs, tenir le catalogue et l'annuaire interne des juniors, suivre la qualité, établir les relevés et reçus des redevances", "Mesures précontractuelles (candidature) puis exécution du contrat-cadre"],
            ["Tenir la liste interne des personnes retirées pour motif grave et empêcher leur réadmission pendant 5 ans", "Intérêt légitime : protéger les promoteurs"],
            ["En cas de litige entre un promoteur et un Superviseur, remettre les données de la mission aux parties et aux autorités sur réquisition", "Exécution du contrat (CGU, contrat-cadre) ; obligation légale pour les réquisitions"],
          ]}
        />
      </Section>

      <Section title="5. Autorisations demandées par l'application">
        <Table
          head={["Autorisation", "Pourquoi", "Refusable ?"]}
          rows={[
            ["Caméra", "Prendre les photos de terrain", "Oui"],
            ["Localisation précise", "Situer les photos", "Oui"],
            ["Notifications", "Rappels, messages, alertes", "Oui"],
            ["Stockage local", "Fonctionner sans connexion", "Non (indispensable)"],
            ["Internet", "Synchroniser vos données", "Non (indispensable)"],
          ]}
        />
      </Section>

      <Section title="6. Qui reçoit vos données">
        <P>
          Ont accès à vos données, chacun pour ce qui le concerne : vous ; les personnes que vous invitez sur un projet
          (techniciens) ou à qui vous transmettez un code d&apos;exploitation ; le Superviseur Kessel à qui vous envoyez un cahier
          des charges, pour ce cahier des charges et les projets qu&apos;il accompagne, ainsi que le Superviseur junior qui
          l&apos;assiste, pour les seules données utiles à la mission ; en cas de litige, les parties à la mission concernée,
          pour les seules données de cette mission ; le responsable du traitement pour l&apos;administration du service ; les autorités, lorsque la
          loi nous y oblige. Nous faisons aussi appel aux prestataires techniques suivants :
        </P>
        <Table
          head={["Prestataire", "Rôle", "Localisation"]}
          rows={[
            ["Supabase Inc.", "Base de données, authentification, e-mails de compte, stockage des photos et documents", "États-Unis (Oregon)"],
            ["Vercel Inc.", "Hébergement du site, mesure d'audience agrégée", "États-Unis, réseau mondial"],
            ["NOKASH", "Paiement des achats de la bibliothèque faits avant le 25 novembre 2026, vérification des paiements contestés", "Cameroun"],
            ["Resend", "Acheminement des messages du formulaire de contact et des codes de vérification envoyés par e-mail depuis l'application", "États-Unis"],
            ["Expo (EAS), Google (FCM), Apple (APNs)", "Acheminement des notifications de l'application", "États-Unis"],
            ["Sentry", "Diagnostic des pannes de l'application", "Union européenne"],
          ]}
        />
      </Section>

      <Section title="7. Transferts hors du Cameroun">
        <P last>
          Plusieurs prestataires sont situés hors du Cameroun, principalement aux États-Unis. La loi n° 2024/017 soumet ces
          transferts à des conditions, dont un niveau de protection suffisant dans le pays de destination et une autorisation de
          l&apos;Autorité de protection des données à caractère personnel. À ce jour, cette Autorité n&apos;est pas encore
          organisée et la procédure d&apos;autorisation n&apos;est pas ouverte. En attendant, Kessel tient un registre de ses
          traitements et de ses mesures de sécurité, limite les données transférées à ce qui est nécessaire au service, et
          demandera l&apos;autorisation dès que l&apos;Autorité sera en place. Pour toute question sur ces transferts : {MAIL}.
        </P>
      </Section>

      <Section title="8. Durée de conservation">
        <Table
          head={["Données", "Durée"]}
          rows={[
            ["Compte de l'application", "Tant que vous l'utilisez"],
            ["Compte de l'application inactif", "Supprimé avec ses projets après 6 mois consécutifs sans connexion (règle appliquée à partir du 12 novembre 2026)"],
            ["Compte de l'application supprimé à votre demande", "Compte et projets effacés de nos bases dès la demande ; photos et copies de sauvegarde effacées sous 30 jours au plus"],
            ["Compte du site (bibliothèque)", "Jamais supprimé pour inactivité ; supprimé à votre demande"],
            ["Pièces des achats", "10 ans, même après suppression du compte (obligation comptable)"],
            ["Mesure d'audience du site (adresse IP, pays, appareil)", "180 jours, pour la mesure d'audience et la preuve des achats en cas de paiement contesté"],
            ["Adresse e-mail du compte de l'application", "Tant que le compte existe ; effacée avec lui"],
            ["Codes de vérification envoyés par e-mail", "Valables 10 minutes ; effacés sous 24 heures"],
            ["Tentatives de connexion (sécurité)", "30 jours"],
            ["Données de connexion (adresse IP, appareil)", "90 jours au plus après la fin de la session"],
            ["Suggestions envoyées depuis l'application", "Conservées pour améliorer le service ; nom et numéro retirés à la suppression du compte"],
            ["Rapports de pannes", "90 jours au plus"],
            ["Messages du formulaire de contact", "3 ans au plus après le dernier échange"],
            ["Candidature non retenue", "6 mois après la décision"],
            ["Dossier d'un Superviseur admis", "Pendant sa présence au catalogue ou à l'annuaire, puis 12 mois"],
            ["Relevés et reçus des redevances", "10 ans (obligation comptable)"],
            ["Liste interne des retraits pour motif grave", "5 ans à compter du retrait, puis effacement"],
            ["Données d'une mission faisant l'objet d'un litige", "Jusqu'à la fin de la procédure, même au-delà des durées ci-dessus"],
          ]}
        />
      </Section>

      <Section title="9. Vos droits">
        <List
          items={[
            "Accès : obtenir une copie des données que nous détenons sur vous.",
            "Rectification : corriger une donnée inexacte ou incomplète.",
            "Effacement : demander la suppression de votre compte et de vos données.",
            "Opposition : vous opposer à un traitement fondé sur notre intérêt légitime, comme la mesure d'audience.",
            "Portabilité : recevoir vos données dans un format structuré.",
            "Retrait du consentement : à tout moment, sans effet sur ce qui a été fait avant.",
          ]}
        />
        <P>
          Écrivez à {MAIL} en indiquant le numéro de téléphone (application) ou l&apos;adresse e-mail (site) de votre compte.
          Nous pouvons vous demander de prouver que le compte est bien le vôtre. Réponse sous <strong>30 jours</strong> au plus.
        </P>
        <P last>
          En cas de désaccord, vous pouvez saisir l&apos;<strong>Autorité de protection des données à caractère personnel</strong>{" "}
          instituée par la loi n° 2024/017, dès qu&apos;elle sera en place, les juridictions compétentes, ou l&apos;autorité de
          protection des données de votre pays de résidence.
        </P>
      </Section>

      <Section title="10. Sécurité">
        <List
          items={[
            "Échanges chiffrés pendant leur transport entre votre appareil et nos serveurs (HTTPS).",
            "Codes PIN, mots de passe et codes de vérification conservés uniquement sous forme hachée et salée.",
            "Règles d'accès en base de données : chaque compte ne voit que les données qui le concernent.",
                        "Données chiffrées au repos chez notre hébergeur de base de données.",
          ]}
        />
        <P last>
          En cas de violation de données susceptible de porter atteinte à vos droits, nous informons les personnes concernées
          dans les meilleurs délais, ainsi que l&apos;Autorité dès qu&apos;elle sera en place.
        </P>
      </Section>

      <Section title="11. Mineurs">
        <P last>
          Les comptes sont réservés aux personnes de 18 ans et plus. Si vous pensez qu&apos;un mineur nous a
          transmis des données, écrivez-nous : nous les supprimerons.
        </P>
      </Section>

      <Section title="12. Cookies et stockage local">
        <P>
          Le site n&apos;utilise <strong>aucun cookie publicitaire</strong>. Il enregistre dans votre navigateur : votre session de
          connexion ; un identifiant aléatoire de visiteur, conservé jusqu&apos;à ce que vous effaciez les données du site ; un
          identifiant de visite, renouvelé après 30 minutes d&apos;inactivité. L&apos;outil de mesure d&apos;audience de Vercel
          fonctionne sans cookie. Pour vous opposer à la mesure d&apos;audience, effacez les données du site dans votre navigateur
          ou écrivez-nous.
        </P>
        <P last>
          L&apos;application conserve sur votre téléphone vos jetons de session (dans le coffre sécurisé d&apos;iOS ou
          d&apos;Android), une copie de vos données pour le mode hors-ligne et vos préférences. Tout est effacé à la déconnexion ou
          à la désinstallation de l&apos;application.
        </P>
      </Section>

      <Section title="13. Modifications">
        <P last>
          En cas de changement important, nous vous prévenons au moins 30 jours à l&apos;avance : par notification dans
          l&apos;application, par e-mail pour les comptes du site, et sur cette page.
        </P>
      </Section>

      <Section title="14. Loi applicable">
        <P last>
          Cette politique est régie par le droit camerounais. Tout litige relève des juridictions compétentes de Douala, sauf
          règle impérative contraire de votre pays de résidence.
        </P>
      </Section>

      <Section title="15. Contact">
        <Box>
          <p className="text-ink-mid">Email : {MAIL}</p>
          <p className="text-ink-mid">
            WhatsApp : <A href={EDITOR.wa}>{EDITOR.phone}</A>
          </p>
        </Box>
      </Section>
    </LegalShell>
  );
}
