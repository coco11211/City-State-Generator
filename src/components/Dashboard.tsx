import { useStore } from '../store';
import type { City } from '../types';
import OverviewView from './views/OverviewView';
import GovernanceView from './views/GovernanceView';
import EconomyView from './views/EconomyView';
import CrimeView from './views/CrimeView';
import LawsView from './views/LawsView';
import DistrictsView from './views/DistrictsView';

interface DashboardProps {
  city: City;
}

export default function Dashboard({ city }: DashboardProps) {
  const { activeTab } = useStore();

  const renderView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView city={city} />;
      case 'governance':
        return <GovernanceView governance={city.governance} />;
      case 'economy':
        return <EconomyView economy={city.economy} population={city.population} />;
      case 'crime':
        return <CrimeView crime={city.crime} districts={city.districts} />;
      case 'laws':
        return <LawsView laws={city.laws} />;
      case 'districts':
        return <DistrictsView districts={city.districts} />;
      default:
        return <OverviewView city={city} />;
    }
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      overflow: 'auto',
      background: 'var(--bg-primary)',
    }}>
      {renderView()}
    </div>
  );
}
