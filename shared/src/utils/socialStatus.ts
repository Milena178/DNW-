import { AdventureRankEnumType, SocialStatusRankEnumType } from '../db/schema/enums';

export const calculateSocialStatusPoints = (
  base: number,
  adventureRank: AdventureRankEnumType
) => {
  let points = base;

  switch (adventureRank) {
    case 'F':
      break;
    case 'E':
      points += 10;
      break;
    case 'D':
      points += 30;
      break;
    case 'C':
      points += 70;
      break;
    case 'B':
      points += 150;
      break;
    case 'A':
      points += 310;
      break;
    case 'S':
      points += 630;
      break;
    case 'S*':
      points += 1270;
      break;
    case 'S**':
      points += 2550;
      break;
  }

  // add occupation grade

  // add achievements (from talents somewhere :) )

  return points;
};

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
