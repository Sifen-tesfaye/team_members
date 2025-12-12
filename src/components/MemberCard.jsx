function MemberCard({ name, role, photo, bio }) {
  return (
    <div style={styles.card}>
      <img src={photo} alt={name} style={styles.image} />
      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{bio}</p>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    padding: "15px",
    margin: "15px",
    borderRadius: "10px",
    background: "#5cacddff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
};

export default MemberCard;
