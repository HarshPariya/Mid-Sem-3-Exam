export default async function UserProfile({ params }) {
    const { username } = await params;
  
    return (
      <div>
        <h1>Profile of {username}</h1>
        <p>This is the profile page for <strong>{username}</strong>.</p>

      </div>
    );
  }



