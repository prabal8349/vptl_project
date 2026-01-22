import { FaUserTie, FaTruck, FaHandsHelping } from 'react-icons/fa';

export const teamData = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Field Supervisor',
    description: 'Leading on-ground operations',
    icon: FaUserTie,
    gradient: 'from-green-600 to-primary-600'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Collection Driver',
    description: 'Ensuring timely waste collection',
    icon: FaTruck,
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 3,
    name: 'Amit Verma',
    role: 'Community Coordinator',
    description: 'Building community partnerships',
    icon: FaHandsHelping,
    gradient: 'from-amber-400 to-amber-600'
  }
];
