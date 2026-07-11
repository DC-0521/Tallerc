export default function CharacterCard({ name, image, species, status }) {
  // Color del estado (Vivo, Muerto o Desconocido)
  const statusColor = status === 'Alive' ? '#4caf50' : status === 'Dead' ? '#f44336' : '#9e9e9e';

  return (
    <div style={{
      border: '1px solid #333',
      borderRadius: '12px',
      padding: '1rem',
      margin: '15px',
      width: '220px',
      backgroundColor: '#1e1e1e',
      color: '#fff',
      textAlign: 'center',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    }}>
      <img 
        src={image} 
        alt={name} 
        style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }} 
      />
      <h3 style={{ fontSize: '1.2rem', margin: '12px 0 6px', color: '#f5f5f5' }}>{name}</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.9rem' }}>
        <span style={{
          height: '10px',
          width: '10px',
          backgroundColor: statusColor,
          borderRadius: '50%',
          display: 'inline-block'
        }}></span>
        <span>{status} - {species}</span>
      </div>
    </div>
  );
}