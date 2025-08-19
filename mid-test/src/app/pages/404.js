export default function Custom404() {
    return (
      <div style={styles.container}>
        <h1>404 - Page Not Found</h1>
        <p>Looks like this user doesn't exist.</p>
      </div>
    )
  }
  
  const styles = {
    container: {
      padding: '2rem',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center'
    }
  }