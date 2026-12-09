"use client";
// app/cgu/page.tsx — Conditions générales d'utilisation v2.4 — [legal-v2] [superviseurs-v1]

import Link from "next/link";
import { LegalShell, Section, H3, P, A, List, Box, EditorBox, EDITOR } from "@/components/legal/LegalShell";

const MAIL = <A href={`mailto:${EDITOR.email}`}>{EDITOR.email}</A>;
const CGV = <Link href="/cgv" className="text-amber-dark hover:underline">Conditions générales de vente</Link>;

export default function CGUPage() {
  return (
    <LegalShell
      title="Conditions générales"
      accent="d'utilisation."
      meta={
        <>
          Version 2.4 · Publiée le 3 décembre 2026, mise à jour le 4 décembre 2026 · En vigueur le 5 janvier 2027 ·{" "}
          <Link href="/cgu/en" className="underline hover:text-amber-400">English version</Link>
        </>
      }
      footerNote="Dernière mise à jour : 4 décembre 2026 · Version 2.4 (en vigueur le 5 janvier 2027)"
    >
      <div className="reveal">
        <P last>
          Les présentes Conditions générales d&apos;utilisation (« <strong>CGU</strong> ») régissent l&apos;utilisation du site{" "}
          <strong>kesselagritech.com</strong> et de l&apos;application mobile <strong>Kessel</strong> (ensemble, le «{" "}
          <strong>Service</strong> »), édités par Kessel Agritech. En utilisant le Service, vous (« <strong>Utilisateur</strong> »)
          acceptez les présentes CGU. Les achats de documents faits avant le 25 novembre 2026 restent régis par les {CGV}.
        </P>
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">Ce qui change dans la version 2.4</p>
          <p className="text-ink-mid text-sm">
            Nouvelle section 5 sur l&apos;accompagnement par un Superviseur Kessel : rôle de chacun, honoraires et frais
            d&apos;utilisation de l&apos;application pouvant figurer dans le cahier des charges technique, argent du projet,
            avis, réclamations et usage des données de mission comme preuve en cas de litige. La section 14 change aussi la
            façon dont vous êtes prévenu des prochains changements : notification dans l&apos;application et message affiché à
            la connexion sur le site, sans e-mail. Cette version entre en vigueur le 5 janvier 2027 ; jusqu&apos;à cette date,
            la version 2.3 du 27 novembre 2026 s&apos;applique.
          </p>
        </Box>
      </div>

      <Section title="1. Éditeur">
        <EditorBox />
      </Section>

      <Section title="2. Le Service">
        <H3>2.1 Le site kesselagritech.com</H3>
        <P>Ouvert aux promoteurs et porteurs de projets agricoles de toute l&apos;Afrique, il propose :</P>
        <List
          items={[
            "Une bibliothèque gratuite de business plans, fiches techniques et guides éducatifs, lisible avec un compte du site.",
            "Un comparateur de projets agricoles, gratuit.",
            "Des pages d'information gratuites (spéculations, zones agro-écologiques, guides, itinéraires techniques).",
            "Un espace collaborateur pour suivre en lecture seule l'exploitation d'un promoteur qui vous a transmis son code.",
          ]}
        />
        <H3>2.2 L&apos;application mobile Kessel</H3>
        <P>Conçue pour le Cameroun et gratuite, elle permet notamment :</P>
        <List
          items={[
            "La création et le suivi de projets agricoles et de leurs tâches.",
            "Les rapports de terrain avec photos géolocalisées.",
            "Le suivi financier des projets (dépenses, revenus, récoltes).",
            "L'invitation de techniciens agricoles sur vos projets.",
            "L'accompagnement par des superviseurs Kessel : messagerie et cahiers des charges.",
            "Des rappels et des alertes.",
          ]}
        />
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">Règle d&apos;usage : « Kessel aide, ne prescrit pas »</p>
          <p className="text-ink-mid text-sm">
            L&apos;application, le comparateur et les documents de la bibliothèque fournissent des informations, des outils et
            des estimations. Ils ne remplacent pas l&apos;avis d&apos;un technicien, d&apos;un agronome ou d&apos;un conseiller
            financier. Les décisions agricoles et d&apos;investissement relèvent de la seule responsabilité de l&apos;Utilisateur.
          </p>
        </Box>
      </Section>

      <Section title="3. Accès et comptes">
        <H3>3.1 Âge</H3>
        <P>La création d&apos;un compte est réservée aux personnes de 18 ans et plus.</P>
        <H3>3.2 Deux comptes distincts</H3>
        <List
          items={[
            "Compte de l'application : numéro de téléphone et code PIN.",
            "Compte du site : adresse e-mail, mot de passe, pays et numéro de téléphone. Il donne accès à la bibliothèque et à l'espace collaborateur.",
          ]}
        />
        <P>
          Vous fournissez des informations exactes et gardez vos identifiants secrets. Toute action faite avec vos identifiants
          est réputée faite par vous.
        </P>
        <H3>3.3 Appareils compatibles (application)</H3>
        <List
          items={[
            "Android 7.0 minimum ou iPhone sous iOS 15 minimum.",
            "Connexion internet pour synchroniser ; la plupart des fonctions marchent hors connexion.",
            "200 Mo d'espace libre.",
          ]}
        />
      </Section>

      <Section title="4. Gratuité">
        <P>
          L&apos;application, le comparateur, les pages d&apos;information, l&apos;espace collaborateur et, depuis le 25 novembre
          2026, tous les documents de la bibliothèque sont gratuits. En résumé :
        </P>
        <List
          items={[
            "Les documents se lisent en entier, en ligne, depuis votre compte du site, mises à jour comprises. Sans compte, seul le début de chaque document est visible.",
            "Aucun paiement n'est demandé pour lire un document.",
            "Usage personnel ou professionnel interne uniquement : ni revente, ni copie, ni diffusion.",
            "Les études personnalisées réalisées sur demande font l'objet d'un devis distinct.",
            "L'accompagnement par un Superviseur Kessel est payant : ses honoraires, et les frais d'utilisation de l'application qu'ils peuvent inclure, sont fixés dans le cahier des charges technique que vous validez (section 5.2).",
          ]}
        />
        <P>
          Les documents achetés avant le 25 novembre 2026 restent accessibles ; ces achats restent régis par les {CGV}.
        </P>
        <P last>
          Une formule « Kessel Team » pour les organisations est à l&apos;étude. Elle n&apos;est pas active. Aucun prélèvement ne
          peut avoir lieu sans une action explicite de votre part.
        </P>
      </Section>

      <Section title="5. Accompagnement par un Superviseur Kessel">
        <H3>5.1 Mise en relation</H3>
        <P>
          L&apos;application présente un catalogue de Superviseurs : des professionnels agricoles indépendants, sélectionnés par
          Kessel (dossier, vérifications, épreuve, entretien, pièce d&apos;identité). Vous choisissez un Superviseur et lui
          envoyez gratuitement un cahier des charges fonctionnel (« <strong>CDCF</strong> ») décrivant votre projet. Il répond
          dans le délai affiché par l&apos;application, par un cahier des charges technique (« <strong>CDCT</strong> ») ou par
          un refus motivé.
        </P>
        <P>
          Le CDCT que vous validez forme le contrat de mission entre vous et le Superviseur. Kessel n&apos;est pas partie à ce
          contrat : Kessel fournit l&apos;application, la mise en relation et le suivi de la qualité du catalogue. Le
          Superviseur n&apos;est ni salarié, ni agent, ni représentant de Kessel.
        </P>
        <H3>5.2 Honoraires et frais d&apos;utilisation de l&apos;application</H3>
        <List
          items={[
            "Les honoraires du Superviseur sont fixés dans le CDCT et payés directement au Superviseur, selon l'échéancier du CDCT. Kessel ne prélève aucune commission sur ces honoraires et ne détient aucune somme vous appartenant.",
            "Lorsque Kessel vous a présenté le Superviseur, les conditions de paiement du CDCT indiquent la part des honoraires qui couvre l'utilisation de l'application, sous la mention : « dont frais d'utilisation de l'application Kessel (entretien du compte, hébergement et stockage des fichiers) : 2 000 FCFA par mois ».",
            "Ce montant fait partie des honoraires que vous acceptez en validant le CDCT ; il ne s'y ajoute pas. Vous le réglez au Superviseur, qui le reverse à Kessel : vous n'avez aucun paiement à faire à Kessel.",
            "Il s'agit d'un seul montant par mois, quel que soit le nombre de vos projets suivis par ce Superviseur, pendant la durée du suivi prévue au CDCT, au plus tard jusqu'au mois où votre dernier projet suivi par ce Superviseur est clôturé dans l'application.",
            "Aucun autre frais ne peut vous être demandé au nom de Kessel. Toute demande contraire doit nous être signalée.",
          ]}
        />
        <H3>5.3 L&apos;argent de votre projet</H3>
        <List
          items={[
            "Le Superviseur ne vous avance pas d'argent et ne vous en prête pas.",
            "Il n'encaisse aucune somme en dehors de ce que prévoit le CDCT.",
            "S'il manie des fonds pour votre compte, il le fait sur votre instruction écrite, vous remet un reçu, dépose une pièce justificative de chaque dépense dans l'application et vous restitue le reliquat.",
          ]}
        />
        <H3>5.4 Le suivi reste dans l&apos;application</H3>
        <P>
          Toute modification du budget, du calendrier, des étapes ou des honoraires passe par une révision du CDCT dans
          l&apos;application. Un accord conclu par téléphone ou par messagerie y est reporté. Les rapports, photos et pièces de
          dépenses sont déposés dans l&apos;application. C&apos;est cette trace qui vous protège en cas de désaccord (section
          5.6). Si un Superviseur vous propose de poursuivre hors de l&apos;application, signalez-le-nous.
        </P>
        <H3>5.5 Avis et note</H3>
        <P>
          À l&apos;issue d&apos;une mission, vous pouvez noter le Superviseur sur 5 et laisser un avis sincère, fondé sur votre
          expérience. La note affichée combine les avis des promoteurs et une note éditoriale attribuée par Kessel à
          l&apos;issue de la sélection, qui compte comme cinq avis. Kessel peut retirer un avis injurieux, sans rapport avec la
          mission ou frauduleux.
        </P>
        <H3>5.6 Données de mission utilisées comme preuve</H3>
        <P>
          Les CDCF, CDCT et leurs révisions, les rapports, photos, pièces, messages et journaux de l&apos;application sont
          horodatés et conservés par Kessel. En cas de litige entre vous et votre Superviseur :
        </P>
        <List
          items={[
            "Kessel remet, sur demande écrite, à chaque partie à la mission une copie des données de cette mission, avec une attestation de leur date et de leur origine.",
            "Kessel les communique aux autorités judiciaires et aux officiers de police judiciaire sur réquisition.",
            "Kessel ne communique ni les données d'autres missions ni celles de tiers, sauf obligation légale.",
            "Dès qu'il est informé du litige, Kessel conserve ces données jusqu'à la fin de la procédure, même au-delà des durées habituelles de conservation.",
          ]}
        />
        <P>Ces règles valent aussi bien en cas de manquement du Superviseur qu&apos;en cas de manquement du promoteur.</P>
        <H3>5.7 Responsabilités</H3>
        <P>
          Le Superviseur répond seul de ses conseils, de ses rapports, de l&apos;exécution de sa mission, de sa probité envers
          vous et du travail des Superviseurs juniors qui l&apos;assistent. En cas de manquement, vous pouvez engager contre lui
          les actions civiles ou pénales prévues par la loi. Kessel n&apos;est pas partie à ces procédures : il n&apos;y
          représente personne et n&apos;en garantit pas l&apos;issue ; son rôle se limite à la section 5.6. Kessel ne garantit
          pas le résultat des projets et répond de ses propres fautes dans les conditions de la section 10.
        </P>
        <H3>5.8 Réclamations</H3>
        <P>
          Écrivez à {MAIL} ou par WhatsApp au {EDITOR.phone}, en précisant le projet et les faits. Kessel examine la réclamation,
          recueille la réponse du Superviseur et peut prendre des mesures à son égard : avertissement, mise en pause, retrait du
          catalogue. Une réclamation auprès de Kessel ne remplace pas une action en justice et ne suspend pas les délais pour
          agir.
        </P>
        <H3>5.9 Superviseurs juniors</H3>
        <P>
          Un Superviseur peut se faire assister par un Superviseur junior, que seul Kessel lui présente. Le junior
          n&apos;accepte pas de CDCF, n&apos;émet pas de CDCT et n&apos;encaisse aucune somme de votre part. Le Superviseur de
          la mission répond de lui.
        </P>
        <H3>5.10 Les Superviseurs et Kessel</H3>
        <P last>
          Les Superviseurs sont liés à Kessel par un{" "}
          <Link href="/superviseurs/contrat" className="text-amber-dark hover:underline">contrat-cadre de collaboration</Link>{" "}
          (référence KSSL-REC-03), qui l&apos;emporte sur les présentes CGU dans leurs relations avec Kessel. Les présentes CGU
          s&apos;appliquent à eux pour tout le reste.
        </P>
      </Section>

      <Section title="6. Vos engagements">
        <P>Vous vous engagez à ne pas :</P>
        <List
          variant="cross"
          items={[
            "Enfreindre la loi, notamment la loi n° 2010/012 du 21 décembre 2010 relative à la cybersécurité et à la cybercriminalité.",
            "Utiliser le Service de manière frauduleuse ou contraire aux bonnes mœurs.",
            "Contourner les mesures de sécurité, décompiler le code ou surcharger les serveurs.",
            "Usurper l'identité d'un autre utilisateur ou partager vos comptes.",
            "Copier, revendre ou diffuser les documents de la bibliothèque.",
            "Harceler ou tenir des propos discriminatoires envers un technicien, un superviseur ou un promoteur.",
            "Divulguer les données d'une exploitation consultée dans l'espace collaborateur sans l'accord du promoteur.",
            "Saisir des informations agricoles ou financières que vous savez fausses.",
            "Proposer à un Superviseur rencontré grâce à Kessel de poursuivre hors de l'application une mission commencée dans l'application.",
          ]}
        />
      </Section>

      <Section title="7. Vos contenus">
        <P last>
          Vous restez propriétaire de ce que vous publiez (photos, rapports, données de projets). Vous nous accordez une licence
          non exclusive, mondiale et gratuite pour stocker, reproduire et afficher ces contenus, uniquement dans la mesure
          nécessaire au fonctionnement du Service. Vous garantissez détenir les droits sur ces contenus.
        </P>
      </Section>

      <Section title="8. Propriété intellectuelle">
        <P last>
          La marque Kessel, son logo (l&apos;hexagone et le « K »), le site, l&apos;application, leur code, leurs textes et les
          documents de la bibliothèque sont la propriété exclusive de Kessel Agritech. Toute reproduction ou exploitation non
          autorisée est interdite et peut donner lieu à des poursuites.
        </P>
      </Section>

      <Section title="9. Disponibilité">
        <P last>
          Nous visons une disponibilité continue, sans pouvoir la garantir. Le Service peut être interrompu pour maintenance,
          mise à jour ou force majeure.
        </P>
      </Section>

      <Section title="10. Limitation de responsabilité">
        <P>Le Service est fourni « en l&apos;état ». Nous ne garantissons pas :</P>
        <List
          items={[
            "L'exactitude absolue des informations (prix de marché, estimations, projections, rappels).",
            "L'absence totale d'erreurs ou d'interruptions.",
            "L'adéquation du Service à un usage autre que celui décrit.",
          ]}
        />
        <P last>
          Notre responsabilité est limitée aux sommes que vous nous avez versées au cours des 12 derniers mois. Nous ne
          répondons pas des dommages indirects (perte de récolte, manque à gagner, perte de données), sauf faute lourde ou
          disposition légale impérative contraire.
        </P>
      </Section>

      <Section title="11. Données personnelles">
        <P last>
          Vos données sont traitées selon notre{" "}
          <Link href="/confidentialite" className="text-amber-dark hover:underline">Politique de confidentialité</Link>, qui fait partie
          des présentes CGU.
        </P>
      </Section>

      <Section title="12. Suppression des comptes">
        <H3>12.1 Compte de l&apos;application</H3>
        <List
          items={[
            "Vous pouvez le supprimer à tout moment depuis l'application (Paramètres → Supprimer mon compte) ou en écrivant à " +
              EDITOR.email +
              ".",
            "Votre compte et vos projets sont effacés dès la demande ; photos et copies de sauvegarde sous 30 jours au plus.",
            "Les données que vous avez saisies dans les projets d'autres utilisateurs y restent, sans votre nom.",
          ]}
        />
        <Box tone="amber">
          <p className="text-forest-dark font-semibold">Inactivité : suppression après 6 mois</p>
          <p className="text-ink-mid text-sm">
            Un compte de l&apos;application sans aucune connexion pendant 6 mois consécutifs est supprimé définitivement, avec
            ses projets. Une seule connexion remet le compteur à zéro. Cette règle s&apos;applique à partir du 12 novembre 2026.
          </p>
        </Box>
        <H3>12.2 Compte du site (bibliothèque)</H3>
        <P last>
          Il n&apos;est <strong>jamais supprimé pour inactivité</strong>. Vous pouvez en demander la suppression à {MAIL}. Les
          pièces des achats faits avant le 25 novembre 2026 sont conservées 10 ans, comme l&apos;exige la loi comptable.
        </P>
      </Section>

      <Section title="13. Suspension par Kessel">
        <P last>
          Nous pouvons suspendre ou fermer un compte en cas de manquement grave aux CGU ou aux CGV, de fraude ou de menace pour
          la sécurité du Service. Sauf urgence, nous vous prévenons avant.
        </P>
      </Section>

      <Section title="14. Modification des CGU">
        <P last>
          Tout changement important vous est annoncé au moins 30 jours à l&apos;avance : par une notification dans
          l&apos;application pour les comptes de l&apos;application, par un message affiché à votre prochaine connexion pour
          les comptes du site, et sur cette page. Aucun e-mail n&apos;est envoyé pour ces annonces.
        </P>
      </Section>

      <Section title="15. Loi applicable et litiges">
        <P last>
          Les CGU sont régies par le droit camerounais. En cas de litige, une solution amiable est recherchée d&apos;abord. À
          défaut, les juridictions compétentes de Douala sont saisies, sauf règle impérative contraire.
        </P>
      </Section>

      <Section title="16. Contact">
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
