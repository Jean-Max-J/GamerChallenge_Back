/**
 * Game
 * The slug is auto generated.
 * game_cover is an URL to the image.
 * @typedef {object} GameAttributes
 * @property {number} id
 * @property {string} name
 * @property {string} slug - Auto-generated slug based on the game name
 * @property {string} synopsis
 * @property {string} release_date - Release date in ISO format
 * @property {string} editor
 * @property {string} developper
 * @property {string} game_cover - URL of the game cover image
 */

/**
 * Challenge
 * The slug is auto generated.
 * @typedef {object} ChallengeAttributes
 * @property {number} id
 * @property {string} title
 * @property {string} slug - Auto-generated slug
 * @property {string} description
 * @property {string} rules
 * @property {string} creationDate - ISO creation date
 * @property {number} user_id
 * @property {number} game_id
 */

/**
 * Comment
 * @typedef {object} CommentAttributes
 * @property {number} id
 * @property {number} user_id - ID of the user who posted the comment
 * @property {number} challenge_id - Related challenge ID
 * @property {string} [created_at] - Timestamp when the comment was created
 * @property {string} content - Comment text
 */

/**
 * Genre
 * @typedef {object} GenreAttributes
 * @property {number} id
 * @property {string} name
 */

/**
 * User
 * @typedef {object} UserAttributes
 * @property {number} id
 * @property {string} username
 * @property {string} firstname
 * @property {string} lastname
 * @property {string} avatar - URL of the user's avatar
 * @property {string} email
 * @property {boolean} is_verified - Whether the user is verified
 * @property {string} verificationToken - Token used for verification
 * @property {string} password - Hashed password
 * @property {string} [created_at]
 * @property {string} [updated_at]
 */

/**
 * User Token
 * @typedef {object} UserToken
 * @property {number} id
 */

/**
 * Vote > Challenge
 * @typedef {object} VoteChallengeAttributes
 * @property {number} id
 * @property {number} user_id - User who voted
 * @property {string} dateVote - ISO date of vote
 * @property {number} challenge_id - ID of the challenge voted for
 */

/**
 * Vote > Participation
 * @typedef {object} VoteParticipationAttributes
 * @property {number} id
 * @property {number} user_id - User who voted
 * @property {number} participation_id - ID of the participation voted for
 * @property {string} date_vote
 */

/**
 * Participation
 * @typedef {object} ParticipationAttributes
 * @property {number} id
 * @property {string} video_url - URL of the video submitted
 * @property {string} description
 * @property {string} dateSubmit - ISO submission date
 * @property {number} user_id - ID of the submitting user
 * @property {number} challenge_id - Related challenge ID
 */

/**
 * @typedef {object} SearchResult
 * @property {ChallengeAttributes[]} challenges - List of matching challenges
 * @property {GameAttributes[]} games - List of matching games
 * @property {UserAttributes[]} users - List of matching users
 */
