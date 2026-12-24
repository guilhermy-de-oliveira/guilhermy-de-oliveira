import './Profile.css'
import profileIcon from "../assets/profileIcon.png"

function Profile() {
  return (
    <div className="profile">
      <div className="profile-icon">
        <img src={profileIcon} alt="profileIcon" />
      </div>
      <div className='profile-text'>
        <p className="profile-name">Guilhermy de Oliveira</p>
        <p className="profile-alias">(Invalid Block)</p>
        <p className="profile-cargo">High-School Student - Aspirant Software Engineer</p>
      </div>
    </div>
  )
}

export default Profile