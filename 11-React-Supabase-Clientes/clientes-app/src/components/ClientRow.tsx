import type { Client } from '../interfaces/Client';

// Componente hijo: recibe un cliente por props y avisa al padre cuando lo pulsan.
interface ClientRowProps {
  client: Client;
  isSelected: boolean;
  onSelect: (client: Client) => void;
}

const ClientRow: React.FC<ClientRowProps> = ({ client, isSelected, onSelect }) => (
  <tr className={isSelected ? 'table-primary' : ''}>
    <td>{client.id}</td>
    <td>{client.name}</td>
    <td>{client.email}</td>
    <td>{client.phone ?? '-'}</td>
    <td>{client.city ?? '-'}</td>
    <td>
      <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onSelect(client)}>
        Ver detalle
      </button>
    </td>
  </tr>
);

export default ClientRow;
