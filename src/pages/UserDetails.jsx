
const UserDetailsModal = ({ user, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <img
          src={user.picture.large}
          alt={`${user.name.first} ${user.name.last}`}
          className="modal-avatar"
        />
        <h2>Name: {user.name.first} {user.name.last}</h2>
        <p>Email: {user.email}</p>
        <p>Mobile Number: {user.phone}</p>
        <p>Age: {user.dob.age}</p>
      </div>
    </div>
  );
};

export default UserDetailsModal;
