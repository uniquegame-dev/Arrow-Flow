import {
  Award,
  Calendar,
  Compass,
  Crown,
  Flag,
  Flame,
  Heart,
  Layers,
  Leaf,
  Lightbulb,
  Puzzle,
  Rocket,
  Shapes,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Wind,
  Zap,
} from 'lucide-react';
import {AchievementIconKey} from '../game/achievements';
import {PlayerAvatarId} from '../game/profile';

export function AchievementGlyph({
  icon,
  className = 'h-5 w-5',
}: {
  icon: AchievementIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'flag':
      return <Flag className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'lightbulb':
      return <Lightbulb className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'puzzle':
      return <Puzzle className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'wind':
      return <Wind className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'shapes':
      return <Shapes className={className} />;
    case 'trophy':
    default:
      return <Trophy className={className} />;
  }
}

export function PlayerAvatarGlyph({
  avatarId,
  className = 'h-6 w-6',
}: {
  avatarId: PlayerAvatarId;
  className?: string;
}) {
  switch (avatarId) {
    case 'star':
      return <Star className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'compass':
    default:
      return <Compass className={className} />;
  }
}
