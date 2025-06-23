import Follow from '../models/Follow';

export async function getFollowersOfUser(user_id: number) {
  try {
    const followers = await Follow.findAll({
      where: { following_id: user_id },
      // On récupère que l'id des followers
      attributes: ['follower_id'],
    });
    return followers;
  } catch (err) {
    throw new Error(err as string);
  }
}
