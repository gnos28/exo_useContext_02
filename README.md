# Exercice React : Le Trombinoscope des Compétences

Bonjour et bienvenue dans cet exercice de développement avec React !

## 🚀 L'objectif

L'objectif de cet exercice est de refactoriser une application React existante pour utiliser le hook `useContext`. Vous allez devoir identifier les "props" qui sont passées à travers plusieurs niveaux de composants (un phénomène connu sous le nom de "prop drilling") et les remplacer par un contexte global.

## Context

Le projet est un trombinoscope de d'élèves. Chaque élève a une liste de compétences. Vous pouvez filtrer les élèves par nom ou par compétence. Vous pouvez également cliquer sur une compétence pour la supprimer de la liste des compétences de l'élève.

## 📋 Votre mission

Votre mission est de créer un `Context` React pour gérer l'état global de l'application. Cet état inclut :

-   La liste des élèves (`eleves`)
-   Le terme de recherche pour le filtre par nom (`searchTerm`)
-   La fonction pour mettre à jour le terme de recherche (`setSearchTerm`)
-   Le filtre pour les compétences (`skillFilter`)
-   La fonction pour mettre à jour le filtre des compétences (`setSkillFilter`)

Vous devrez ensuite utiliser ce contexte dans les composants qui en ont besoin, afin de ne plus passer ces props à travers les composants intermédiaires.

## Étapes

1.  **Créer le contexte** : Créez un nouveau fichier pour votre contexte (par exemple, `src/context/StudentContext.jsx`). Dans ce fichier, créez un contexte avec `createContext` et un composant "Provider" qui encapsulera votre application.

2.  **Fournir le contexte** : Utilisez votre "Provider" pour envelopper le composant `App` (ou un autre composant de haut niveau) afin que tous les composants enfants aient accès au contexte.

3.  **Consommer le contexte** : Dans les composants qui ont besoin des données du contexte (par exemple, `FilterByName`, `FilterBySkill`, `StudentList`, `StudentCard`), utilisez le hook `useContext` pour accéder à l'état et aux fonctions nécessaires.

4.  **Nettoyer les props** : Une fois que vous utilisez le contexte, supprimez les props qui ne sont plus nécessaires des composants intermédiaires (comme `App`, `Header`, `StudentList`).

## ✅ Critères de réussite

-   L'application doit fonctionner exactement comme avant la refactorisation.
-   Le "prop drilling" pour `searchTerm`, `setSearchTerm`, `skillFilter`, `setSkillFilter` et `eleves` doit avoir été éliminé.
-   Le code doit être propre et lisible.

Bon courage !