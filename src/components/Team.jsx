import MemberCard from "./MemberCard";

function Team() {
  const members = [
    {
      name: "Sifen Tesfaye",
      role: "Frontend Developer",
      photo: "https://via.placeholder.com/250",
      bio: "Passionate about UI design and interactive web apps.",
    },
    {
      name: "John Michael",
      role: "Backend Developer",
      photo: "https://via.placeholder.com/250",
      bio: "Focuses on APIs, databases, and system design.",
    },
    {
      name: "Sara Daniel",
      role: "UI/UX Designer",
      photo: "https://via.placeholder.com/250",
      bio: "Creates clean, modern user experiences.",
    },
  ];

  return (
    <div style={styles.container}>
      {members.map((m, index) => (
        <MemberCard
          key={index}
          name={m.name}
          role={m.role}
          photo={m.photo}
          bio={m.bio}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
};

export default Team;
