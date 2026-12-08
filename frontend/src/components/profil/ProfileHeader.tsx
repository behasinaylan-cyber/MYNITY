
import { UserRound, Settings, MapPin } from "lucide-react";

export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
  location: string;
  followers: number;
  following: number;
  posts: number;
}

interface ProfileHeaderProps {
  profile: UserProfile;
  isOwnProfile?: boolean;
  onEdit?: () => void;
}

export default function ProfileHeader({
  profile,
  isOwnProfile = true,
  onEdit,
}: ProfileHeaderProps) {
  return (
    <section className="profile-header">
      <div className="profile-banner">
        <div className="profile-avatar">
          <UserRound size={42} />
        </div>
      </div>

      <div className="profile-header-content">
        <div className="profile-main-info">
          <div>
            <h1>{profile.displayName}</h1>
            <p className="profile-username">@{profile.username}</p>
          </div>

          {isOwnProfile && (
            <button className="button button-secondary" onClick={onEdit}>
              <Settings size={16} />
              Modifier le profil
            </button>
          )}
        </div>

        <p className="profile-bio">{profile.bio}</p>

        {profile.location && (
          <p className="profile-location">
            <MapPin size={15} />
            {profile.location}
          </p>
        )}

        <div className="profile-statistics">
          <div>
            <strong>{profile.posts}</strong>
            <span>Publications</span>
          </div>
          <div>
            <strong>{profile.followers}</strong>
            <span>Abonnés</span>
          </div>
          <div>
            <strong>{profile.following}</strong>
            <span>Abonnements</span>
          </div>
        </div>
      </div>
    </section>
  );
}
