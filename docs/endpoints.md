# API ENDPOINTS

| Méthode | Endpoint                 | Résumé / Description                           | Corps attendu / Paramètres             | Réponse principale                        | Tags              |
| ------- | ------------------------ | ---------------------------------------------- | -------------------------------------- | ----------------------------------------- | ----------------- |
| POST    | /login                   | Login api endpoint                             | email, password (JSON)                 | accessToken, refreshToken (JSON)          | Authentification  |
| POST    | /signup                  | Signup api endpoint                            | firstname, lastname, email, ... (JSON) | message (JSON)                            | Authentification  |
| POST    | /logout                  | Logout api endpoint                            | -                                      | message (JSON)                            | Authentification  |
| GET     | /verify/{token}          | Verify Token api endpoint                      | token (path)                           | message (JSON)                            | Authentification  |
| POST    | /refreshToken            | Refresh token api endpoint                     | refreshToken (JSON)                    | accessToken, refreshToken (JSON)          | Authentification  |
| DELETE  | /user/{id}               | Delete a user by ID                            | id (path)                              | -                                         | User              |
| GET     | /user/profile            | Get the currently authenticated user's profile | -                                      | UserAttributes (JSON)                     | User              |
| PATCH   | /user/profil/update      | Update the current user's profile              | UserAttributes (JSON)                  | UserAttributes (JSON)                     | User              |
| GET     | /users                   | Get a list of all users                        | -                                      | Array<UserAttributes> (JSON)              | User              |
| GET     | /users/search            | Search users by username                       | username (query)                       | Array<UserAttributes> (JSON)              | User              |
| GET     | /games                   | Retrieve the full list of games                | -                                      | Array<GameAttributes> (JSON)              | Games             |
| GET     | /games/{slug}            | Retrieve a single game by its slug             | slug (path)                            | GameAttributes (JSON)                     | Games             |
| POST    | /games/create            | Create a new game                              | GameAttributes (JSON)                  | GameAttributes (JSON)                     | Games             |
| PUT     | /games/{id}              | Update an existing game                        | id (path), GameAttributes (JSON)       | GameAttributes (JSON)                     | Games             |
| DELETE  | /games/{id}              | Delete an existing game                        | id (path)                              | -                                         | Games             |
| POST    | /challenges/create       | Create a new challenge                         | ChallengeAttributes (JSON)             | ChallengeAttributes (JSON)                | Challenges        |
| GET     | /challenges              | Retrieve all challenges                        | -                                      | Array<ChallengeAttributes> (JSON)         | Challenges        |
| GET     | /challenges/{id}         | Retrieve a challenge by its ID                 | id (path)                              | ChallengeAttributes (JSON)                | Challenges        |
| PUT     | /challenge/{id}          | Update an existing challenge                   | id (path), ChallengeAttributes (JSON)  | ChallengeAttributes (JSON)                | Challenges        |
| DELETE  | /delete/{id}             | Delete a challenge by its ID                   | id (path)                              | -                                         | Challenges        |
| POST    | /comments                | Add a comment                                  | CommentAttributes (JSON)               | CommentAttributes (JSON)                  | Comments          |
| GET     | /comments/{challenge_id} | Get comments for a challenge                   | challenge_id (path)                    | Array<CommentAttributes> (JSON)           | Comments          |
| DELETE  | /comments/{id}           | Delete an existing comment                     | id (path)                              | -                                         | Comments          |
| PUT     | /comments/{id}           | Update an existing comment                     | id (path), content (JSON)              | CommentAttributes (JSON)                  | Comments          |
| POST    | /participation/create    | Create a new participation                     | ParticipationAttributes (JSON)         | ParticipationAttributes (JSON)            | Participation     |
| GET     | /participations          | Retrieve all participations                    | -                                      | Array<ParticipationAttributes> (JSON)     | Participation     |
| GET     | /participations/{id}     | Retrieve a participation by ID                 | id (path)                              | ParticipationAttributes (JSON)            | Participation     |
| POST    | /voteChallenge           | Submit a vote for a challenge                  | VoteChallengeAttributes (JSON)         | VoteChallengeAttributes (JSON)            | VoteChallenge     |
| GET     | /getvoteChallenge        | Retrieve all challenge votes                   | -                                      | Array<VoteChallengeAttributes> (JSON)     | VoteChallenge     |
| POST    | /voteParticipation       | Submit a vote for a participation              | VoteParticipationAttributes (JSON)     | VoteParticipationAttributes (JSON)        | VoteParticipation |
| GET     | /getvoteParticipation    | Retrieve all participation votes               | -                                      | Array<VoteParticipationAttributes> (JSON) | VoteParticipation |
| GET     | /search                  | Search across challenges, games, and users     | query (query)                          | SearchResult (JSON)                       | Search            |
