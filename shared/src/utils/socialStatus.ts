import { SocialStatusRankEnumType } from '../db/schema/enums';

export const getRankFromSocialStatusPoints = (
  points: number
): SocialStatusRankEnumType => {
  if (points < 11) return 'Vogelfreier';
  if (points < 31) return 'Ausgestoßener';
  if (points < 71) return 'Niederer';
  if (points < 151) return 'Schlichter';
  if (points < 311) return 'Bewährter';
  if (points < 631) return 'Geachteter';
  if (points < 1271) return 'Hochwürdiger';
  if (points < 2551) return 'Einflussreicher';
  if (points < 5111) return 'Erhabener';
  if (points < 10231) return 'Legendärer';
  return 'Göttlicher';
};
